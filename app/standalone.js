/*
 * 우리집 냉장고 - 독립 실행 어댑터
 *
 * 본 앱은 Claude 아티팩트 안에서 window.claude.use('db')(공유 저장소)와
 * window.claude.use('sample')(Claude 영수증 인식)를 씁니다.
 * 이 파일은 같은 모양의 객체를 브라우저 안에서 흉내 내서,
 * 로그인 없이 GitHub Pages나 로컬 파일로도 앱이 돌아가게 합니다.
 *
 *  - db     : 브라우저 IndexedDB에 저장 (기기·브라우저마다 따로 저장됨)
 *  - sample : 설정된 Gemini 프록시 또는 receipt-ocr.js(기기 내 OCR)로 영수증 읽기
 */
(function () {
  'use strict';
  if (window.claude && window.claude.use) return; // Claude 아티팩트 안에서는 원래 것을 씀

  var PERSONAL_MODE = new URLSearchParams(location.search).get('mode') === 'personal';
  var DB_NAME = PERSONAL_MODE ? 'our-home-fridge-personal' : 'our-home-fridge-demo-v4';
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

  function readAsDataURL(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(String(r.result)); };
      r.onerror = function () { reject(new Error('사진을 읽지 못했어요.')); };
      r.readAsDataURL(blob);
    });
  }
  function toAIImage(file) {
    var bitmap = window.createImageBitmap
      ? createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); })
      : Promise.reject(new Error('이 브라우저에서 사진을 변환할 수 없어요.'));
    return bitmap.then(function (img) {
      var scale = Math.min(1, 2000 / Math.max(img.width, img.height));
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        if (img.close) img.close();
        throw new Error('사진을 변환할 수 없어요.');
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      if (img.close) img.close();
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (!blob) { reject(new Error('사진을 변환할 수 없어요.')); return; }
          resolve(blob);
        }, 'image/jpeg', 0.86);
      });
    }).then(function (blob) {
      return readAsDataURL(blob).then(function (dataUrl) {
        return { mimeType: 'image/jpeg', data: dataUrl.slice(dataUrl.indexOf(',') + 1) };
      });
    }).catch(function (e) {
      if (!e.code) e.code = 'image_rejected';
      throw e;
    });
  }
  function readWithAI(files, prompt, signal) {
    var endpoint = String(window.RECEIPT_AI_URL || '').trim();
    var url;
    try { url = new URL(endpoint); } catch (e) {
      var configError = new Error('AI 주소 설정을 확인해 주세요.'); configError.code = 'upstream_error'; return Promise.reject(configError);
    }
    if (url.protocol !== 'https:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
      var protocolError = new Error('AI 주소는 HTTPS여야 해요.'); protocolError.code = 'upstream_error'; return Promise.reject(protocolError);
    }
    return Promise.all(files.map(toAIImage)).then(function (images) {
      return fetch(url.href, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: String(prompt || '').slice(0, 12000), images: images }),
        signal: signal
      });
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (body) {
        if (!response.ok) {
          var err = new Error('AI 영수증 분석 요청에 실패했어요.');
          err.code = body && body.error && body.error.code || (response.status === 429 ? 'rate_limited' : 'upstream_error');
          throw err;
        }
        return body;
      });
    }).catch(function (e) {
      if (e && e.name === 'AbortError') throw e;
      if (!e.code) e.code = 'upstream_error';
      throw e;
    });
  }

  /* 영수증 사진 읽기: 설정된 Gemini 프록시를 쓰고, 미설정 시 기기 내 OCR 사용 */
  var sample = {
    limits: function () { return Promise.resolve({ images: { maxCount: 4 } }); },
    json: function (prompt, opts) {
      if (window.__SAMPLE_OVERRIDE) return Promise.resolve(window.__SAMPLE_OVERRIDE); /* 예시 데이터 만들 때만 씀 */
      var files = (opts && opts.images) || [];
      if (window.RECEIPT_AI_URL) return readWithAI(files, prompt, opts && opts.signal).catch(function (aiError) {
        if (!window.ReceiptOCR || aiError.name === 'AbortError' || aiError.code !== 'upstream_error') throw aiError;
        console.warn('Gemini 연결에 실패해 기기 내 OCR로 다시 분석합니다.', aiError);
        return window.ReceiptOCR.read(files, { signal: opts && opts.signal }).then(function (result) {
          return Object.assign({}, result, {
            notes: ['Gemini 연결이 원활하지 않아 기기 내 OCR로 다시 분석했어요.', result.notes].filter(Boolean).join(' ')
          });
        }).catch(function (ocrError) {
          if (ocrError && ocrError.name === 'AbortError') throw ocrError;
          console.error(ocrError);
          var fallbackError = new Error('Gemini 연결과 기기 내 OCR 모두 실패했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.');
          fallbackError.code = 'ocr_fallback_failed';
          throw fallbackError;
        });
      });
      if (!window.ReceiptOCR) { var e0 = new Error('OCR 없음'); e0.code = 'upstream_error'; return Promise.reject(e0); }
      return window.ReceiptOCR.read(files, { signal: opts && opts.signal }).catch(function (e) {
        if (e && e.code === 'aborted') throw e;
        console.error(e);
        var e2 = new Error(e && e.message || '읽지 못했어요'); e2.code = 'upstream_error'; throw e2;
      });
    }
  };

  /* 데모는 처음 한 번 채우고, 개인용은 빈 채로 시작합니다. 초기화 플래그는 저장소별로 분리합니다. */
  var SEED_FLAG = PERSONAL_MODE ? 'our-home-fridge-seeded-personal' : 'our-home-fridge-seeded-demo-v5';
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
    var params = new URLSearchParams(location.search);
    var reset = params.has('reset'), empty = params.has('empty') || PERSONAL_MODE;
    seeded = Promise.resolve().then(function () {
      if (reset || (empty && params.has('empty'))) return clearAll().then(function () { lsSet(SEED_FLAG, empty ? 'empty' : ''); });
    }).then(function () {
      if (lsGet(SEED_FLAG)) return;
      /* 예전 버전 예시 데이터가 남아 있으면 새 예시 데이터로 바꿈 (데모 모드만) */
      var oldDemo = !PERSONAL_MODE && ['our-home-fridge-seeded', 'our-home-fridge-seeded-demo-v2', 'our-home-fridge-seeded-demo-v3', 'our-home-fridge-seeded-demo-v4'].some(function (k) { return lsGet(k) === '1'; });
      return (oldDemo ? clearAll() : Promise.resolve()).then(countAll).then(function (n) {
        if (n === 0 && !empty && window.FRIDGE_DEMO) return putAll(window.FRIDGE_DEMO.build());
      }).then(function () { lsSet(SEED_FLAG, empty ? 'empty' : '1'); });
    }).then(function () {
      if (reset || params.has('empty')) {
        params.delete('reset');
        params.delete('empty');
        var search = params.toString();
        try { history.replaceState(null, '', location.pathname + (search ? '?' + search : '') + location.hash); } catch (e) {}
      }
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
