/*
 * 우리집 냉장고 - 독립 실행 어댑터
 *
 * 본 앱은 Claude 아티팩트 안에서 window.claude.use('db')(공유 저장소)와
 * window.claude.use('sample')(Claude 영수증 인식)를 씁니다.
 * 이 파일은 같은 모양의 객체를 브라우저 안에서 흉내 내서,
 * 로그인 없이 GitHub Pages나 로컬 파일로도 앱이 돌아가게 합니다.
 *
 *  - db     : 브라우저 IndexedDB에 저장 (기기·브라우저마다 따로 저장됨)
 *  - sample : 실제 AI 대신 data/sample 의 '예시 영수증' 결과를 돌려줌
 */
(function () {
  'use strict';
  if (window.claude && window.claude.use) return; // Claude 아티팩트 안에서는 원래 것을 씀

  var DB_NAME = 'our-home-fridge';
  var STORE = 'docs';
  var dbp = null;

  function openDB() {
    if (dbp) return dbp;
    dbp = new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error('IndexedDB 없음')); return; }
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        var s = req.result.createObjectStore(STORE, { keyPath: 'key' });
        s.createIndex('col', 'col');
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
    return dbp;
  }

  function tx(mode, fn) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(STORE, mode);
        var store = t.objectStore(STORE);
        var out;
        Promise.resolve(fn(store)).then(function (v) { out = v; });
        t.oncomplete = function () { resolve(out); };
        t.onerror = function () { reject(t.error); };
        t.onabort = function () {
          var e = t.error || new Error('aborted');
          if (e && e.name === 'QuotaExceededError') e.code = 'quota_exceeded';
          reject(e);
        };
      });
    });
  }

  function reqP(r) {
    return new Promise(function (resolve, reject) {
      r.onsuccess = function () { resolve(r.result); };
      r.onerror = function () { reject(r.error); };
    });
  }

  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  var listeners = {}; // col -> [cb]

  function readCol(col) {
    return tx('readonly', function (s) {
      return reqP(s.index('col').getAll(col));
    }).then(function (rows) { return rows || []; });
  }

  function emit(col) {
    var ls = listeners[col];
    if (!ls || !ls.length) return;
    readCol(col).then(function (rows) {
      var snap = {
        docs: rows.map(function (r) {
          return { id: r.id, exists: true, data: function () { return clone(r.data); } };
        })
      };
      snap.size = snap.docs.length;
      snap.empty = !snap.docs.length;
      ls.slice().forEach(function (l) { try { l.cb(snap); } catch (e) { console.error(e); } });
    }, function (err) {
      ls.slice().forEach(function (l) { if (l.err) l.err(err); });
    });
  }

  function keyOf(col, id) { return col + '/' + id; }

  function docRef(col, id) {
    id = String(id);
    var key = keyOf(col, id);
    return {
      id: id,
      get: function () {
        return tx('readonly', function (s) { return reqP(s.get(key)); }).then(function (r) {
          return { id: id, exists: !!r, data: function () { return r ? clone(r.data) : undefined; } };
        });
      },
      set: function (data) {
        return tx('readwrite', function (s) {
          return reqP(s.put({ key: key, col: col, id: id, data: clone(data) || {} }));
        }).then(function () { emit(col); });
      },
      delete: function () {
        return tx('readwrite', function (s) { return reqP(s.delete(key)); }).then(function () { emit(col); });
      }
    };
  }

  // update: 없는 문서면 invalid_argument 로 실패 (앱이 이걸 보고 set 으로 다시 씀)
  function safeUpdate(col, id, data) {
    var key = keyOf(col, String(id));
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(STORE, 'readwrite');
        var s = t.objectStore(STORE);
        var missing = false;
        var g = s.get(key);
        g.onsuccess = function () {
          var r = g.result;
          if (!r) { missing = true; return; }
          r.data = Object.assign({}, r.data, clone(data));
          s.put(r);
        };
        t.oncomplete = function () {
          if (missing) { var e = new Error('문서가 없어요'); e.code = 'invalid_argument'; reject(e); return; }
          emit(col); resolve();
        };
        t.onerror = function () { reject(t.error); };
      });
    });
  }

  function collection(col) {
    col = String(col);
    return {
      doc: function (id) {
        var ref = docRef(col, id);
        ref.update = function (data) { return safeUpdate(col, id, data); };
        return ref;
      },
      get: function () {
        return readCol(col).then(function (rows) {
          return { docs: rows.map(function (r) { return { id: r.id, exists: true, data: function () { return clone(r.data); } }; }) };
        });
      },
      onSnapshot: function (cb, err) {
        var l = { cb: cb, err: err };
        (listeners[col] = listeners[col] || []).push(l);
        emit(col);
        return function unsubscribe() {
          var a = listeners[col] || [];
          var i = a.indexOf(l);
          if (i >= 0) a.splice(i, 1);
        };
      }
    };
  }

  var db = { collection: collection };

  /* 영수증 인식 대신: 어떤 사진을 넣어도 data/sample 의 예시 영수증 결과를 돌려줍니다. */
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  var sample = {
    limits: function () { return Promise.resolve({ images: true }); },
    json: function (_prompt, opts) {
      return new Promise(function (resolve, reject) {
        var timer = setTimeout(function () {
          if (window.__SAMPLE_OVERRIDE) { resolve(window.__SAMPLE_OVERRIDE); return; }
          resolve({
            notes: '독립 실행 버전이라 실제 AI 대신 예시 영수증 결과를 보여 줘요. 틀린 칸은 고쳐서 확정하세요.',
            receipts: [{
              date: today(),
              store: '예시 마트',
              shipping: 0,
              total: 9000,
              items: [
                { name: '두부', qty: '1모', price: 4000, type: 'food', cat: '두부·계란·유제품', emoji: '🧈', section: 'dairy' },
                { name: '달걀', qty: '6개', price: 3000, type: 'food', cat: '두부·계란·유제품', emoji: '🥚', section: 'dairy' },
                { name: '수세미', qty: '1개', price: 2000, type: 'living', cat: '주방용품', emoji: '🧽' }
              ]
            }],
            fuel: []
          });
        }, 800);
        if (opts && opts.signal) {
          opts.signal.addEventListener('abort', function () {
            clearTimeout(timer);
            var e = new Error('aborted'); e.name = 'AbortError'; e.code = 'aborted'; reject(e);
          });
        }
      });
    }
  };

  /* 예시 데이터: 처음 열 때 한 번 넣음. ?reset 이면 지우고 다시 넣고, ?empty 면 비운 채로 시작 */
  var SEED_FLAG = 'our-home-fridge-seeded';
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function clearAll() { return tx('readwrite', function (s) { return reqP(s.clear()); }); }
  function countAll() { return tx('readonly', function (s) { return reqP(s.count()); }); }
  function putAll(data) {
    return tx('readwrite', function (s) {
      Object.keys(data).forEach(function (col) {
        var v = data[col];
        var rows = Array.isArray(v) ? v.map(function (d) { return [d.id, d]; }) : Object.keys(v).map(function (k) { return [k, v[k]]; });
        rows.forEach(function (r) {
          var id = String(r[0]), d = Object.assign({}, r[1]);
          delete d.id;
          s.put({ key: keyOf(col, id), col: col, id: id, data: d });
        });
      });
    });
  }
  var seeded = null;
  function seed() {
    if (seeded) return seeded;
    var q = location.search;
    var reset = /[?&]reset\b/.test(q), empty = /[?&]empty\b/.test(q);
    seeded = Promise.resolve().then(function () {
      if (reset || empty) return clearAll().then(function () { lsSet(SEED_FLAG, empty ? 'empty' : ''); });
    }).then(function () {
      if (lsGet(SEED_FLAG)) return;
      return countAll().then(function (n) {
        if (n === 0 && window.FRIDGE_DEMO) return putAll(window.FRIDGE_DEMO.build());
      }).then(function () { lsSet(SEED_FLAG, '1'); });
    }).then(function () {
      if (reset || empty) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
    }).catch(function (e) { console.error('예시 데이터를 넣지 못했어요', e); });
    return seeded;
  }

  window.claude = {
    standalone: true,
    use: function (name) {
      if (name === 'db') return openDB().then(seed).then(function () { return db; });
      if (name === 'sample') return Promise.resolve(sample);
      return Promise.reject(new Error('지원하지 않는 기능: ' + name));
    }
  };
})();
