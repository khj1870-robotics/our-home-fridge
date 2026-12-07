/*
 * Fictional demo dataset for the standalone app.
 * Dates are relative to the day the app is opened.
 */
(function () {
  'use strict';
  var DATA = {
    items: {
      tofu: {
        section: 'dairy', order: 1, name: '두부', icon: 'tofu', kind: 'text',
        amount: '1모', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+2@', memo: '', pid: 'p-tofu', cost: 2000
      },
      egg: {
        section: 'dairy', order: 2, name: '달걀', icon: 'egg', kind: 'text',
        amount: '6개', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+10@', memo: '', pid: 'p-egg', cost: 3000
      },
      greenOnion: {
        section: 'veg', order: 1, name: '대파', icon: 'leaf', kind: 'text',
        amount: '1단', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+5@', memo: '', pid: 'p-green-onion', cost: 1500
      },
      onion: {
        section: 'veg', order: 2, name: '양파', icon: 'onion', kind: 'text',
        amount: '2개', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+14@', memo: '', pid: 'p-onion', cost: 2000
      },
      zucchini: {
        section: 'veg', order: 3, name: '애호박', icon: 'root', kind: 'text',
        amount: '1개', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+5@', memo: '', pid: 'p-zucchini', cost: 1500
      },
      mushroom: {
        section: 'veg', order: 4, name: '버섯', icon: 'mushroom', kind: 'text',
        amount: '1팩', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+4@', memo: '', pid: 'p-mushroom', cost: 2500
      },
      kimchi: {
        section: 'veg', order: 5, name: '김치', icon: 'dish', kind: 'text',
        amount: '300g', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+20@', memo: '', pid: 'p-kimchi', cost: 2400
      },
      chicken: {
        section: 'meat', order: 1, name: '닭가슴살', icon: 'meat', kind: 'text',
        amount: '300g', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '@D+3@', memo: '', pid: 'p-chicken', cost: 4500
      },
      rice: {
        section: 'pantry', order: 1, name: '쌀', icon: 'grain', kind: 'text',
        amount: '1kg', ratio: 0.5, color: '#B4B2A9', first: false, frozen: false,
        expiry: '', memo: '', pid: 'p-rice', cost: 4000
      },
      cookedStew: {
        section: 'cooked', order: 1, name: '버섯두부찌개', icon: 'dish', emoji: '🍲', kind: 'text',
        amount: '2인분', portions: 2, ratio: 0.5, color: '#B4B2A9', first: true, frozen: false,
        expiry: '@D+2@', memo: '오늘 조리 2인분 · 약 2,250원', cost: 2250, sh: true, rem: 1,
        pend: [{ id: 'tofu', f: 0.5 }, { id: 'mushroom', f: 0.5 }]
      },
      cookedChicken: {
        section: 'cooked', order: 2, name: '닭가슴살애호박볶음', icon: 'dish', emoji: '🍲', kind: 'text',
        amount: '2인분', portions: 2, ratio: 0.5, color: '#B4B2A9', first: true, frozen: false,
        expiry: '@D+2@', memo: '오늘 조리 2인분 · 약 3,000원', cost: 3000, sh: true, rem: 1,
        pend: [{ id: 'chicken', f: 0.5 }, { id: 'zucchini', f: 0.5 }]
      }
    },
    purchases: {
      'p-tofu': {
        date: '@D-5@', store: '예시 마트', name: '두부', type: 'food',
        cat: '두부·계란·유제품', qty: '1모', ship: 0, disc: 0, rid: 'demo-receipt', price: 2000
      },
      'p-egg': {
        date: '@D-5@', store: '예시 마트', name: '달걀', type: 'food',
        cat: '두부·계란·유제품', qty: '6개', ship: 0, disc: 0, rid: 'demo-receipt', price: 3000
      },
      'p-green-onion': {
        date: '@D-5@', store: '예시 마트', name: '대파', type: 'food',
        cat: '채소·과일', qty: '1단', ship: 0, disc: 0, rid: 'demo-receipt', price: 1500
      },
      'p-onion': {
        date: '@D-5@', store: '예시 마트', name: '양파', type: 'food',
        cat: '채소·과일', qty: '2개', ship: 0, disc: 0, rid: 'demo-receipt', price: 2000
      },
      'p-zucchini': {
        date: '@D-5@', store: '예시 마트', name: '애호박', type: 'food',
        cat: '채소·과일', qty: '1개', ship: 0, disc: 0, rid: 'demo-receipt', price: 1500
      },
      'p-mushroom': {
        date: '@D-5@', store: '예시 마트', name: '버섯', type: 'food',
        cat: '채소·과일', qty: '1팩', ship: 0, disc: 0, rid: 'demo-receipt', price: 2500
      },
      'p-kimchi': {
        date: '@D-5@', store: '예시 마트', name: '김치', type: 'food',
        cat: '채소·과일', qty: '300g', ship: 0, disc: 0, rid: 'demo-receipt', price: 2400
      },
      'p-chicken': {
        date: '@D-5@', store: '예시 마트', name: '닭가슴살', type: 'food',
        cat: '고기·해산물', qty: '300g', ship: 0, disc: 0, rid: 'demo-receipt', price: 4500
      },
      'p-rice': {
        date: '@D-5@', store: '예시 마트', name: '쌀', type: 'food',
        cat: '빵·곡류', qty: '1kg', ship: 0, disc: 0, rid: 'demo-receipt', price: 4000
      },
      'p-detergent': {
        date: '@D-5@', store: '예시 마트', name: '주방세제', type: 'living',
        cat: '세제·청소', qty: '1개', ship: 0, disc: 0, rid: 'demo-receipt', price: 3500
      },
      'p-sponge': {
        date: '@D-5@', store: '예시 마트', name: '수세미', type: 'living',
        cat: '주방용품', qty: '2개', ship: 0, disc: 0, rid: 'demo-receipt', price: 2000
      },
      'p-tissue': {
        date: '@D-3@', store: '예시 생활용품점', name: '두루마리 휴지', type: 'living',
        cat: '위생·미용', qty: '30롤', ship: 0, disc: 0, rid: 'demo-receipt-2', price: 9900
      },
      'p-zipbag': {
        date: '@D-3@', store: '예시 생활용품점', name: '지퍼백', type: 'living',
        cat: '주방용품', qty: '1팩', ship: 0, disc: 0, rid: 'demo-receipt-2', price: 2800
      }
    },
    meals: {
      '@D-3@_dinner': {
        date: '@D-3@', slot: 'dinner', title: '닭가슴살애호박볶음', eaten: true,
        skipped: false, bento: false, note: '', extras: [], costs: [], ings: []
      },
      '@D-2@_dinner': {
        date: '@D-2@', slot: 'dinner', title: '버섯두부찌개', eaten: true,
        skipped: false, bento: false, note: '', extras: [], costs: [], ings: []
      },
      '@D-1@_dinner': {
        date: '@D-1@', slot: 'dinner', title: '김치볶음밥', eaten: true,
        skipped: false, bento: false, note: '', extras: [], costs: [], ings: []
      },
      '@D+1@_dinner': {
        date: '@D+1@', slot: 'dinner', title: '두부계란덮밥', eaten: false,
        skipped: false, bento: false, note: '', extras: [], costs: [],
        ings: [
          { id: 'tofu', name: '두부', qty: '반모', d: '두부계란덮밥' },
          { id: 'egg', name: '달걀', qty: '2개', d: '두부계란덮밥' },
          { id: 'greenOnion', name: '대파', qty: '조금', d: '두부계란덮밥' }
        ]
      }
    },
    recipes: {
      'recipe-tofu-egg': {
        name: '두부계란덮밥', req: '두부, 달걀', opt: '대파',
        stp: '밥, 간장', order: 1, added: '@D-5@'
      },
      'recipe-chicken-zucchini': {
        name: '닭가슴살애호박볶음', req: '닭가슴살, 애호박', opt: '양파, 대파',
        stp: '식용유, 소금', order: 2, added: '@D-5@'
      },
      'recipe-mushroom-tofu': {
        name: '버섯두부찌개', req: '두부, 버섯', opt: '양파, 대파',
        stp: '고춧가루, 국간장', order: 3, added: '@D-5@'
      },
      'recipe-kimchi-rice': {
        name: '김치볶음밥', req: '김치, 달걀', opt: '대파',
        stp: '밥, 식용유', order: 4, added: '@D-5@'
      }
    },
    shop: {
      'demo-shop-1': { name: '대파', qty: '1단', note: '', done: false, order: 1 }
    }
  };

  function day(offset) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
  }
  function iso(offset) {
    var d = day(offset);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function md(offset) {
    var d = day(offset);
    return (d.getMonth() + 1) + '/' + d.getDate();
  }
  function fill(value) {
    if (typeof value === 'string') {
      return value.replace(/@D([+-]\d+)@/g, function (_, n) { return iso(Number(n)); })
        .replace(/@M([+-]\d+)@/g, function (_, n) { return md(Number(n)); });
    }
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === 'object') {
      var result = {};
      Object.keys(value).forEach(function (key) { result[fill(key)] = fill(value[key]); });
      return result;
    }
    return value;
  }

  window.FRIDGE_DEMO = { build: function () { return fill(DATA); } };

  /* 예시 영수증 사진: 카드번호·승인번호·회원번호·대표자 이름 등은 가려 두었습니다 (data/sample/receipts) */
  var RC = '../data/sample/receipts/';
  window.FRIDGE_SAMPLE_RECEIPTS = [
    ['04', '롯데슈퍼', '10월 16일', 65810, '식재료 15가지 · 할인'],
    ['08', '세계로마트', '10월 24일', 66450, '식재료 14가지 · 고기 무게'],
    ['09', '세계로마트', '11월 30일', 67640, '치즈·버터 등 9가지'],
    ['07', '롯데슈퍼', '10월 23일', 22080, '할인쿠폰 붙은 4가지'],
    ['05', '세계로마트', '10월 21일', 5790, '손에 들고 찍은 2가지'],
    ['03', '다이소', '10월 16일', 48500, '생활용품 16가지'],
    ['06', '다이소', '10월 23일', 8000, '생활용품 4가지'],
    ['10', '싱앤베이크', '10월 24일', 17800, '빵 3가지'],
    ['02', '카페 마비노스', '10월 9일', 9400, '음료 · 스탬프 할인'],
    ['01', '왕짜장', '9월 28일', 31000, '품목 없는 카드 전표']
  ].map(function (r) {
    return { id: r[0], store: r[1], date: r[2], total: r[3], note: r[4],
      src: RC + 'receipt-' + r[0] + '.jpg', thumb: RC + 'thumbs/receipt-' + r[0] + '.jpg' };
  });
})();
