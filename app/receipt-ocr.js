/*
 * 우리집 냉장고 - 영수증 사진 읽기 (독립 실행 버전)
 *
 * AI 프록시가 설정되지 않은 독립 실행 버전에서 기기 안 OCR 대안으로 동작합니다.
 *   1) Tesseract.js(오픈소스 OCR, Apache-2.0)로 사진의 글자를 읽고
 *   2) 아래 규칙으로 가게·날짜·품목·가격·할인·배송비·합계를 뽑아
 *   3) 앱이 원래 쓰던 영수증 결과 모양(JSON)으로 돌려줍니다.
 * 결과는 초안입니다. 앱 화면에서 사람이 고친 뒤 '맞아요, 반영'을 눌러야 저장됩니다.
 *
 * 처음 한 번은 글자 인식 엔진과 한글 데이터(약 5MB)를 내려받아서 30초쯤 걸릴 수 있습니다.
 * 그 뒤로는 브라우저에 저장된 것을 씁니다.
 */
(function () {
  'use strict';

  var TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@7/dist/tesseract.min.js';
  var LANG = 'kor';

  /* ---------- 엔진 불러오기 ---------- */
  var libP = null, workerP = null;
  function loadLib() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (libP) return libP;
    libP = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = TESS_URL; s.async = true;
      s.onload = function () { window.Tesseract ? resolve(window.Tesseract) : reject(new Error('엔진을 불러오지 못했어요')); };
      s.onerror = function () { libP = null; reject(new Error('엔진을 내려받지 못했어요. 인터넷 연결을 확인해 주세요.')); };
      document.head.appendChild(s);
    });
    return libP;
  }
  function getWorker() {
    if (workerP) return workerP;
    workerP = loadLib().then(function (T) {
      return T.createWorker(LANG, 1, {});
    }).then(function (w) {
      return w.setParameters({ tessedit_pageseg_mode: '6', preserve_interword_spaces: '1' }).then(function () { return w; });
    }).catch(function (e) { workerP = null; throw e; });
    return workerP;
  }

  /* ---------- 사진 손질: 방향 바로잡기, 크기 맞추기, 흑백, 대비 ---------- */
  function prepare(file) {
    var load = window.createImageBitmap
      ? createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); })
      : new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = URL.createObjectURL(file); });
    return load.then(function (img) {
      var w = img.width, h = img.height;
      var target = Math.max(1000, Math.min(2000, w));
      var k = target / w;
      if (w * k * h * k > 12e6) k = Math.sqrt(12e6 / (w * h));
      var c = document.createElement('canvas');
      c.width = Math.round(w * k); c.height = Math.round(h * k);
      var g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, 0, 0, c.width, c.height);
      var d = g.getImageData(0, 0, c.width, c.height), p = d.data;
      var hist = new Uint32Array(256), n = p.length / 4;
      for (var i = 0; i < p.length; i += 4) {
        var y = (p[i] * 299 + p[i + 1] * 587 + p[i + 2] * 114) / 1000 | 0;
        p[i] = y; hist[y]++;
      }
      /* 아래위 1%를 잘라 대비를 늘림 (그늘진 사진 대비) */
      var lo = 0, hi = 255, acc = 0;
      for (lo = 0; lo < 255; lo++) { acc += hist[lo]; if (acc > n * 0.01) break; }
      acc = 0;
      for (hi = 255; hi > 0; hi--) { acc += hist[hi]; if (acc > n * 0.01) break; }
      var span = Math.max(1, hi - lo);
      for (var j = 0; j < p.length; j += 4) {
        var v = Math.max(0, Math.min(255, (p[j] - lo) * 255 / span));
        p[j] = p[j + 1] = p[j + 2] = v;
      }
      g.putImageData(d, 0, 0);
      return c;
    });
  }

  /* ---------- 글자에서 영수증 뽑기 ---------- */
  var NUM = /^[-−]?\(?\d{1,3}(?:[,.]\d{3})+\)?$|^[-−]?\d+$/;
  function toNum(t) {
    var neg = /^[-−(]/.test(t);
    var v = Number(String(t).replace(/[^\d]/g, ''));
    return isFinite(v) ? (neg ? -v : v) : null;
  }
  /* 숫자 사이에 끼어든 잘못 읽은 글자 바로잡기 (O→0, l→1 등) */
  function fixDigits(s) {
    return s.replace(/(\d)[oOㅇ](?=\d|,)/g, '$10').replace(/(\d),(\d)[oOㅇ]/g, '$1,$20')
      .replace(/(\d[,.]?)[lI|](?=\d)/g, function (_, a) { return a + '1'; }).replace(/(\d)\s*,\s+(\d{3})/g, '$1,$2').replace(/(\d)\s+,\s*(\d{3})/g, '$1,$2').replace(/(\d)\s*\.\s*(\d{3})(?!\d)/g, '$1,$2');
  }
  var SKIP = /(합\s*계|총\s*액|총\s*계|소\s*계|부\s*가|과\s*세|면\s*세|공급\s*가|세\s*액|카\s*드|결\s*제|승\s*인|거스|받\s*은|받\s*을|현\s*금|포인트|적립|잔\s*액|사업자|대\s*표|전\s*화|TEL|Tel|tel|주\s*소|영수증|POS|pos|일\s*시|번\s*호|매\s*출|봉사료|상품명|품\s*명|단\s*가|수\s*량|금\s*액\s*$|가맹|할부|회원|계산|교환|환불|감사|www|http|No\.|NO\.|\d{2,4}-\d{3,4}-\d{4})/;
  var TOTAL = /(합\s*계|총\s*액|결제\s*금액|받을\s*금액|총\s*구매|판매\s*금액|청구\s*금액|결제\s*요청)/;
  var DISC = /(할\s*인|쿠\s*폰|D\/?C|에누리)/i;
  var SHIP = /(배\s*송\s*비|배달\s*비|택\s*배\s*비)/;

  var LIVING = /(휴지|화장지|키친\s*타월|물티슈|세제|섬유|유연제|샴푸|린스|컨디셔너|바디|비누|치약|칫솔|면도|수세미|고무장갑|랩|호일|지퍼백|위생|봉투|종량제|건전지|전구|마스크|생리대|면봉|화장솜|로션|스킨|선크림|탈취|방향제|락스|청소|걸레|행주|스펀지|빨대|종이컵|나무젓가락)/;
  var CATS = [
    ['고기·해산물', 'meat', /(소고기|돼지|삼겹|목살|앞다리|뒷다리|등심|안심|갈비|불고기|닭|오리|베이컨|햄|소시지|육회|다짐육|차돌|우삼겹|고기|새우|오징어|문어|낙지|연어|고등어|명란|조개|홍합|굴|참치회|생선|대구|갈치|멸치|게|어묵)/],
    ['두부·계란·유제품', 'dairy', /(두부|계란|달걀|유정란|메추리|우유|요거트|요구르트|치즈|버터|생크림|두유|순두부|연두부)/],
    ['채소·과일', 'veg', /(양파|대파|쪽파|파(?![가-힣])|마늘|생강|감자|고구마|당근|무(?![가-힣])|배추|알배기|양배추|상추|깻잎|시금치|청경채|미나리|숙주|콩나물|버섯|팽이|새송이|느타리|표고|애호박|호박|가지|오이|고추|피망|파프리카|브로콜리|토마토|양상추|샐러드|고수|부추|사과|배(?![가-힣])|바나나|딸기|귤|오렌지|포도|레몬|키위|블루베리|수박|참외|복숭아|자두|망고|아보카도|김치)/],
    ['빵·곡류', 'snack', /(빵|식빵|베이글|깜빠뉴|치아바타|모닝|크루아상|쌀|현미|잡곡|오트|귀리|면(?![가-힣])|국수|라면|파스타|스파게티|떡)/],
    ['가공·소스', 'sauce', /(간장|고추장|된장|쌈장|소스|케찹|케첩|마요|식초|설탕|소금|후추|참기름|들기름|올리브유|식용유|맛술|굴소스|카레|육수|다시다|조미료|참치|스팸|통조림|캔)/],
    ['간식·음료', 'snack', /(과자|초코|사탕|젤리|아이스크림|쿠키|커피|차(?![가-힣])|주스|콜라|사이다|탄산|맥주|소주|막걸리|와인|음료|물(?![가-힣])|생수|에너지바|견과)/]
  ];
  var SEC_BY_CAT = { '빵·곡류': 'snack', '간식·음료': 'snack' };
  function guess(name) {
    if (LIVING.test(name)) return { type: 'living', cat: '기타', emoji: '🧴' };
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i][2].test(name)) {
        var sec = CATS[i][1];
        if (CATS[i][0] === '빵·곡류' && /(쌀|현미|잡곡|오트|귀리|면|국수|라면|파스타|스파게티)/.test(name)) sec = 'pantry';
        if (CATS[i][0] === '가공·소스' && /(참치|스팸|통조림|캔)/.test(name)) sec = 'pantry';
        return { type: 'food', cat: CATS[i][0], section: sec, emoji: '' };
      }
    }
    return { type: 'food', cat: '기타', section: 'pantry', emoji: '' };
  }
  function cleanName(t) {
    return t.replace(/^[\d\s.*#\-]{1,4}(?=[^\d\s])/, '')       /* 앞의 순번 */
      .replace(/(^|\s)\d{8,14}(?=\s|$)/g, ' ')                 /* 바코드 */
      .replace(/[*#@$%^&_=+|\\<>~`'"]/g, ' ')
      .replace(/\s{2,}/g, ' ').trim();
  }
  /* 단위 글자를 숫자로 잘못 읽은 것 바로잡기: 3008 → 300g, 1.518 → 1.5kg, 1ㄴ → 1L */
  function fixUnits(name) {
    return name.split(' ').map(function (t) {
      return t.replace(/^(\d+)[,.](\d)[1lI]8$/, '$1.$2kg').replace(/^(\d+(?:\.\d)?)[1lI]8$/, '$1kg').replace(/^(\d*0)8$/, '$1g').replace(/^(\d+(?:\.\d+)?)ㄴ$/, '$1L');
    }).join(' ');
  }
  function qtyFromName(name) {
    var m = name.match(/(\d+(?:\.\d+)?)\s*(kg|g|ml|mL|ML|L|l|개입|입|구|봉|팩|캔|병|개|송이|단|모|장)(?![가-힣])/);
    return m ? m[1] + m[2].replace(/^ML$|^mL$/, 'ml').replace(/^l$/, 'L') : '';
  }
  function hangul(s) { return (s.match(/[가-힣]/g) || []).length; }

  function parse(text) {
    var lines = text.split(/\n+/).map(function (l) { return fixDigits(l.replace(/\s+/g, ' ').trim()); }).filter(Boolean);
    var out = { date: '', store: '', shipping: 0, discount: 0, total: null, items: [] };
    /* 날짜 */
    for (var i = 0; i < lines.length && !out.date; i++) {
      var m = lines[i].match(/(20\d{2})\s*[.\-\/년]\s*(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/);
      if (m) {
        var mo = +m[2], da = +m[3];
        if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) out.date = m[1] + '-' + String(mo).padStart(2, '0') + '-' + String(da).padStart(2, '0');
      }
    }
    /* 가게: 위쪽 줄 중 한글이 있고 숫자가 적은 첫 줄 */
    for (var s = 0; s < Math.min(6, lines.length); s++) {
      var L = lines[s];
      if (hangul(L) >= 2 && !SKIP.test(L) && (L.match(/\d/g) || []).length <= 2 && !/(20\d{2})/.test(L)) {
        out.store = L.replace(/\(주\)|주식회사|㈜/g, '').replace(/[^가-힣A-Za-z0-9 ]/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, 20);
        break;
      }
    }
    var totals = [];
    /* 품목은 표 머리(상품명·단가·수량·금액) 아래부터 합계 줄 전까지만 봄. 머리가 없으면 전체 */
    var head = -1, end = lines.length;
    for (var h = 0; h < lines.length; h++) {
      if (/(상품\s*명|품\s*명|품\s*목|메\s*뉴)/.test(lines[h]) || ((/단\s*가/.test(lines[h]) ? 1 : 0) + (/수\s*량/.test(lines[h]) ? 1 : 0) + (/금\s*액/.test(lines[h]) ? 1 : 0)) >= 2) { head = h; break; }
    }
    /* 이름 줄 + 숫자 줄(바코드·단가·수량·금액)로 나뉜 영수증은 한 줄로 합침 */
    var merged = [];
    for (var k = 0; k < lines.length; k++) {
      var cur = lines[k], nx = lines[k + 1];
      var nxNums = nx ? (nx.match(/\d[\d,.]*/g) || []).length : 0;
      if (k > head && head >= 0 && nx && hangul(cur) >= 1 && hangul(nx) === 0 && nxNums >= 2 && !TOTAL.test(cur) && !DISC.test(cur) && !SKIP.test(cur)) {
        merged.push(cur + ' ' + nx); k++;
      } else merged.push(cur);
    }
    lines = merged;
    lines.forEach(function (line, li) {
      if (TOTAL.test(line)) { end = Math.min(end, li); }
    });
    lines.forEach(function (line, li) {
      var inItems = li > head && li <= end;
      var toks = line.split(' ').map(function (t) {
        var c = t.replace(/원$/, '').replace(/^[_\]\[|'"`.:;~ㆍ·•,]+|[_\]\[|'"`.:;~ㆍ·•]+$/g, '');
        return /\d/.test(c) && /^[-−(]?[\d,.]+\)?$/.test(c) ? c : t;
      }).filter(function (t) { return t && !/^[_\]\[|'"`.:;~ㆍ·•,\-]+$/.test(t); });
      var nums = [];
      while (toks.length && NUM.test(toks[toks.length - 1]) && nums.length < 3) nums.unshift(toks.pop());
      if (!nums.length) return;
      var vals = nums.map(toNum);
      var amount = vals[vals.length - 1];
      var rest = toks.join(' ');
      if (TOTAL.test(line)) { totals.push(Math.abs(amount)); return; }
      if (SHIP.test(line)) { out.shipping += Math.abs(amount); return; }
      if (DISC.test(line) || amount < 0) {
        if (!/카\s*드|포인트|적립|멤버십/.test(line)) out.discount += Math.abs(amount);
        return;
      }
      if (SKIP.test(line) || !inItems) return;
      var name = fixUnits(cleanName(rest));
      if (hangul(name) < 1 || name.length > 40) return;
      if (!(amount >= 100 && amount <= 2000000)) return;
      var qtyN = 1, unit = null;
      if (vals.length === 3) { unit = vals[0]; qtyN = vals[1]; }
      else if (vals.length === 2) { if (vals[0] > 0 && vals[0] < 100) qtyN = vals[0]; else unit = vals[0]; }
      if (unit && !(qtyN > 1) && unit > 0 && amount % unit === 0 && amount / unit < 100) qtyN = amount / unit;
      if (!(qtyN >= 1 && qtyN < 100)) qtyN = 1;
      var g = guess(name);
      var q = qtyFromName(name);
      var qty = qtyN > 1 ? (q ? q + ' ×' + qtyN : qtyN + '개') : (q || '1개');
      var it = { name: name.slice(0, 40), qty: qty, price: amount, type: g.type, cat: g.cat, emoji: g.emoji };
      if (g.type === 'food') { it.section = g.section; if (/냉동/.test(name)) it.frozen = true; }
      out.items.push(it);
    });
    if (totals.length) {
      var sum0 = out.items.reduce(function (a, b) { return a + b.price; }, 0), paid = sum0 - out.discount + out.shipping;
      out.total = totals.indexOf(paid) >= 0 ? paid : (totals.indexOf(sum0) >= 0 && out.discount ? paid : Math.min.apply(null, totals.filter(function (v) { return v > 0; }).concat([Math.max.apply(null, totals)])));
    }
    return out;
  }

  function won(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------- 바깥에서 쓰는 함수: 사진들 → 앱의 영수증 결과 ---------- */
  function readReceipts(files, opts) {
    opts = opts || {};
    var signal = opts.signal;
    var aborted = false;
    if (signal) signal.addEventListener('abort', function () { aborted = true; });
    var texts = [];
    return getWorker().then(function (w) {
      var chain = Promise.resolve();
      (files || []).forEach(function (f) {
        chain = chain.then(function () {
          if (aborted) throw abortErr();
          return prepare(f).then(function (canvas) { return w.recognize(canvas); }).then(function (r) { texts.push(r.data.text || ''); });
        });
      });
      return chain;
    }).then(function () {
      if (aborted) throw abortErr();
      var receipts = [], notes = [];
      texts.forEach(function (t, i) {
        var r = parse(t);
        if (!r.items.length) { notes.push((texts.length > 1 ? (i + 1) + '번째 사진: ' : '') + '품목을 찾지 못했어요'); return; }
        var sum = r.items.reduce(function (a, b) { return a + b.price; }, 0) - r.discount + r.shipping;
        if (r.total != null && Math.abs(sum - r.total) > 10) notes.push((texts.length > 1 ? (i + 1) + '번째 영수증: ' : '') + '읽은 품목 합계 ' + won(sum) + '원이 영수증 합계 ' + won(r.total) + '원과 달라요. 빠지거나 잘못 읽은 품목을 확인해 주세요.');
        receipts.push({ date: r.date || null, store: r.store, shipping: r.shipping, discount: r.discount, total: r.total, items: r.items });
      });
      if (window.__OCR_DEBUG) window.__OCR_DEBUG(texts);
      var note = notes.join(' ');
      if (receipts.length && !note) note = '사진에서 읽은 초안이에요. 이름·가격이 맞는지 확인하고 고쳐 주세요.';
      return { notes: note, receipts: receipts, fuel: [] };
    });
  }
  function abortErr() { var e = new Error('aborted'); e.name = 'AbortError'; e.code = 'aborted'; return e; }

  /* 사진을 고르는 순간 엔진을 미리 내려받기 시작 (분석 버튼을 누를 때 덜 기다리게) */
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t && (t.id === 'in-cam' || t.id === 'in-pick') && t.files && t.files.length) getWorker().catch(function () {});
  }, true);

  window.ReceiptOCR = { read: readReceipts, parse: parse, warmUp: function () { return getWorker().then(function () { return true; }); } };
})();
