/*
 * Small, fictional demo dataset for the standalone app.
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
      }
    },
    purchases: {
      'p-tofu': {
        date: '@D-2@', store: '예시 마트', name: '두부', type: 'food',
        cat: '두부·계란·유제품', qty: '1모', ship: 0, disc: 0, rid: 'demo-receipt', price: 2000
      },
      'p-egg': {
        date: '@D-2@', store: '예시 마트', name: '달걀', type: 'food',
        cat: '두부·계란·유제품', qty: '6개', ship: 0, disc: 0, rid: 'demo-receipt', price: 3000
      }
    },
    meals: {
      '@D+1@_dinner': {
        date: '@D+1@', slot: 'dinner', title: '두부계란덮밥', eaten: false,
        skipped: false, bento: false, note: '', extras: [], costs: [],
        ings: [
          { id: 'tofu', name: '두부', qty: '반모', d: '두부계란덮밥' },
          { id: 'egg', name: '달걀', qty: '2개', d: '두부계란덮밥' }
        ]
      }
    },
    recipes: {
      'demo-recipe': {
        name: '두부계란덮밥', req: '두부, 달걀', opt: '',
        stp: '밥, 간장', order: 1, added: '@D-2@'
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
})();
