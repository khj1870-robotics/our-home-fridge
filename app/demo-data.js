/*
 * 우리집 냉장고 - 예시(테스트) 데이터
 *
 * 독립 실행 버전을 처음 열면 이 데이터가 브라우저 저장소에 한 번 들어갑니다.
 * 날짜는 '오늘' 기준으로 계산되므로 언제 열어도 유통기한 신호등과 식단표가 살아 있게 보입니다.
 * 모든 품목·가격·메뉴는 시연용 가상 데이터입니다. (실제 생활 데이터 아님)
 *
 * 처음 상태로 되돌리기: 주소 끝에 ?reset 을 붙여 엽니다.  예) .../app/?reset
 * 빈 냉장고로 시작하기: 주소 끝에 ?empty 를 붙여 엽니다.
 */
(function () {
  'use strict';

  function day(offset) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function md(offset) { var s = day(offset).split('-'); return Number(s[1]) + '/' + Number(s[2]); }

  function build() {
    var o = 0;
    function item(id, section, name, icon, amount, cost, extra) {
      return Object.assign({
        id: id, section: section, order: ++o, name: name, icon: icon, kind: 'text',
        amount: amount, ratio: 0.5, color: '#B4B2A9', first: false, frozen: false, nc: false,
        expiry: '', memo: '', cost: cost
      }, extra || {});
    }

    var items = [
      // 요리 (이미 만든 음식)
      item('d_doenjang', 'cooked', '된장찌개', 'dish', '2인분', 4200, { portions: 2, expiry: day(2), memo: md(-1) + ' 저녁에 끓여서 반 남음' }),
      // 채소·과일
      item('d_bokchoy', 'veg', '청경채', 'leaf', '3송이', 1800, { expiry: day(1), first: true, memo: md(-4) + ' 구매 · 빨리 먹기' }),
      item('d_cabbage', 'veg', '알배기', 'leaf', '반통', 1750, { expiry: day(4), memo: md(-4) + ' 구매' }),
      item('d_onion', 'veg', '양파', 'root', '2개', 1000, { memo: md(-4) + ' 구매' }),
      item('d_apple', 'veg', '사과', 'fruit', '3개', 4500, { expiry: day(6), memo: md(-4) + ' 구매' }),
      item('d_kimchi', 'veg', '김치', 'leaf', '반통', 6000, { nc: true, memo: '집에서 받아 온 것' }),
      // 고기
      item('d_pork', 'meat', '돼지 앞다리살', 'meat', '300g', 4800, { expiry: day(0), memo: md(-4) + ' 구매 · 오늘 제육' }),
      item('d_chicken', 'meat', '닭가슴살', 'meat', '3개', 4500, { frozen: true, memo: '냉동 · 하나씩 꺼내 쓰기' }),
      // 두부·계란·유제품
      item('d_tofu', 'dairy', '두부', 'egg', '1모', 2000, { expiry: day(-1), memo: md(-6) + ' 구매 · 기한 지남' }),
      item('d_egg', 'dairy', '달걀', 'egg', '8개', 4000, { expiry: day(12), memo: md(-4) + ' 구매' }),
      item('d_milk', 'dairy', '우유', 'drink', '-', 2900, { nc: true, expiry: day(3), memo: md(-4) + ' 구매 · 다 마시면 끝 표시' }),
      item('d_yogurt', 'dairy', '그릭요거트', 'drink', '반통', 3200, { expiry: day(5), memo: '아침에 조금씩' }),
      // 소스·가루
      item('d_gochujang', 'sauce', '고추장', 'pack', '-', 0, { nc: true }),
      item('d_soy', 'sauce', '간장', 'pack', '-', 0, { nc: true }),
      // 간식·빵
      item('d_bread', 'snack', '통밀빵', 'bread', '반개', 2500, { expiry: day(2), memo: md(-2) + ' 구매' }),
      item('d_banana', 'snack', '바나나', 'fruit', '4개', 2400, { expiry: day(2) }),
      // 식료품
      item('d_tuna', 'pantry', '참치캔', 'pack', '2캔', 3600, { memo: '오이참치김밥용' }),
      item('d_pasta', 'pantry', '스파게티면', 'grain', '-', 2500, { nc: true }),
      item('d_gim', 'pantry', '김밥김', 'grain', '6장', 1800),
      // 소분 재료 (접힌 칸)
      item('d_garlic', 'portion', '다진마늘', 'root', '1팩', 3000, { frozen: true, nc: true }),
      item('d_scallion', 'portion', '대파', 'leaf', '1통', 2000, { frozen: true, nc: true }),
      // 상비 재료 (접힌 칸)
      item('d_salt', 'staple', '소금', 'pack', '-', 0, { nc: true }),
      item('d_sesame', 'staple', '참기름', 'pack', '-', 0, { nc: true })
    ];

    function buy(id, date, store, name, type, cat, qty, price, ship) {
      return { id: id, date: date, store: store, name: name, type: type, cat: cat, qty: qty, ship: ship || 0, price: price };
    }
    var purchases = [
      // 6일 전 동네 마트
      buy('p1', day(-6), '예시 마트', '두부', 'food', '두부·계란·유제품', '1모', 2000),
      buy('p2', day(-6), '예시 마트', '수세미', 'living', '주방용품', '2개', 3000),
      // 4일 전 온라인 장보기 (배송비 3,000원을 5개 품목에 나눔)
      buy('p3', day(-4), '예시 온라인몰', '청경채', 'food', '채소·과일', '3송이', 1200, 600),
      buy('p4', day(-4), '예시 온라인몰', '알배기', 'food', '채소·과일', '1통', 2900, 600),
      buy('p5', day(-4), '예시 온라인몰', '돼지 앞다리살', 'food', '고기·해산물', '600g', 9000, 600),
      buy('p6', day(-4), '예시 온라인몰', '달걀', 'food', '두부·계란·유제품', '10개', 4400, 600),
      buy('p7', day(-4), '예시 온라인몰', '우유', 'food', '두부·계란·유제품', '900ml', 2300, 600),
      buy('p8', day(-4), '예시 마트', '양파', 'food', '채소·과일', '3개', 1500),
      buy('p9', day(-4), '예시 마트', '사과', 'food', '채소·과일', '3개', 4500),
      // 2일 전 빵집·편의점
      buy('p10', day(-2), '예시 빵집', '통밀빵', 'food', '빵·곡류', '1개', 5000),
      buy('p11', day(-2), '예시 편의점', '휴지', 'living', '위생·미용', '1팩', 6900)
    ];

    function meal(date, slot, title, extra) {
      return Object.assign({
        date: date, slot: slot, title: title, bento: false, ings: [], extras: [], note: '',
        eaten: false, skipped: false, costs: []
      }, extra || {});
    }
    // c = 1인 가격, t = 둘이 먹은 전체 가격
    var meals = {};
    function put(m) { meals[m.date + '_' + m.slot] = m; }
    put(meal(day(-3), 'dinner', '돼지고기김치찜', { eaten: true, costs: [{ m: '돼지고기김치찜', c: 3600, t: 7200 }] }));
    put(meal(day(-2), 'breakfast', '그릭요거트', { eaten: true, costs: [{ m: '그릭요거트', c: 800, t: 1600 }] }));
    put(meal(day(-2), 'lunch', '두부계란덮밥', { eaten: true, costs: [{ m: '두부계란덮밥', c: 1500, t: 3000 }] }));
    put(meal(day(-2), 'dinner', '치킨', { eaten: true, out: ['치킨'], costs: [{ m: '치킨', c: 11000, t: 22000 }], note: '배달' }));
    put(meal(day(-1), 'lunch', '알배기 야채찜', { eaten: true, bento: true, costs: [{ m: '알배기 야채찜', c: 2100, t: 4200 }], note: '도시락' }));
    put(meal(day(-1), 'dinner', '된장찌개', { eaten: true, costs: [{ m: '된장찌개', c: 2100, t: 4200 }] }));
    // 오늘·내일 계획 (아직 안 먹음 → 냉장고에 '먹을 예정' 표시가 붙음)
    put(meal(day(0), 'breakfast', '통밀빵, 사과', {
      ings: [{ id: 'd_bread', name: '통밀빵', emoji: '', qty: '반개', d: '통밀빵' }, { id: 'd_apple', name: '사과', emoji: '', qty: '1개', d: '사과' }]
    }));
    put(meal(day(0), 'dinner', '제육볶음, 된장찌개', {
      ings: [
        { id: 'd_pork', name: '돼지 앞다리살', emoji: '', qty: '300g', d: '제육볶음' },
        { id: 'd_onion', name: '양파', emoji: '', qty: '1개', d: '제육볶음' },
        { id: 'd_doenjang', name: '된장찌개', emoji: '', qty: '2인분', d: '된장찌개' }
      ]
    }));
    put(meal(day(1), 'lunch', '청경채두부덮밥', {
      ings: [
        { id: 'd_bokchoy', name: '청경채', emoji: '', qty: '3송이', d: '청경채두부덮밥' },
        { id: 'd_tofu', name: '두부', emoji: '', qty: '1모', d: '청경채두부덮밥' },
        { id: 'd_egg', name: '달걀', emoji: '', qty: '2개', d: '청경채두부덮밥' }
      ]
    }));
    put(meal(day(2), 'dinner', '오이참치김밥', {
      ings: [
        { id: 'd_tuna', name: '참치캔', emoji: '', qty: '1캔', d: '오이참치김밥' },
        { id: 'd_gim', name: '김밥김', emoji: '', qty: '4장', d: '오이참치김밥' }
      ]
    }));

    var recipes = [
      { id: 'r_ocha', name: '오차즈케', req: '명란/연어/고등어', opt: '녹차, 김, 후리가케, 쯔유', stp: '밥', order: 1 },
      { id: 'r_tofu', name: '두부계란덮밥', req: '두부, 계란', opt: '양파, 파', stp: '밥, 간장', order: 2 },
      { id: 'r_mala', name: '마라샹궈', req: '소고기/양고기/돼지고기, 마라장', opt: '두부면/푸주, 흰목이버섯, 숙주, 청경채, 고수', stp: '', order: 3 },
      { id: 'r_oi', name: '오이김밥', req: '오이, 참치, 김', opt: '', stp: '밥, 마요네즈', order: 4 },
      { id: 'r_stir', name: '제육볶음', req: '돼지고기, 고추장', opt: '양파, 파, 마늘', stp: '간장, 설탕', order: 5 },
      { id: 'r_steam', name: '야채찜', req: '알배기/배추/청경채/양배추', opt: '미나리, 팽이버섯, 소고기/삼겹', stp: '', order: 6 },
      { id: 'r_grill', name: '구운 고기', req: '삼겹살/소고기', opt: '쌈채소, 마늘, 오이', stp: '소금, 후추', order: 7 },
      { id: 'r_shabu', name: '샤브샤브', req: '소고기/돼지고기, 배추/알배기/청경채/숙주/미나리', opt: '버섯, 두부, 칼국수', stp: '육수', order: 8 },
      { id: 'r_pasta', name: '스파게티', req: '스파게티', opt: '소고기/돼지고기/새우, 양파, 마늘, 버섯, 치즈', stp: '올리브유, 소금', order: 9 }
    ].map(function (r) { r.added = day(-30); return r; });

    var shop = [
      { id: 's1', name: '오이', qty: '2개', note: '김밥용', done: false, order: 1 },
      { id: 's2', name: '대파', qty: '1단', note: '', done: false, order: 2 },
      { id: 's3', name: '키친타월', qty: '1팩', note: '', done: true, order: 3 }
    ];

    var fuel = [
      { id: 'f1', date: day(-5), station: '예시 주유소', kind: '보통휘발유', liters: 4.2, unit: 1650, amount: 6930, odo: 12480, full: 'Y' }
    ];

    return { items: items, purchases: purchases, meals: meals, recipes: recipes, shop: shop, fuel: fuel };
  }

  window.FRIDGE_DEMO = { build: build };
})();
