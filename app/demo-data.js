/*
 * 우리집 냉장고 - 예시(테스트) 데이터
 *
 * 독립 실행 버전을 처음 열면 이 데이터가 브라우저 저장소에 한 번 들어갑니다.
 * 앱의 영수증 반영·먹음 처리를 실제로 돌려서 만든 데이터라, 재료마다 영수증이 연결되어 있고
 * 할인·배송비 배분과 먹은 끼니의 재료값이 앱 계산 그대로 들어 있습니다.
 * 날짜는 '@D-3@'(3일 전)·'@M-3@'(3일 전, 월/일) 꼴로 적어 두고, 여는 날을 기준으로 바꿔 넣습니다.
 * 모든 품목·가격·메뉴는 시연용 가상 데이터입니다. (실제 생활 데이터 아님)
 *
 * 처음 상태로 되돌리기: 주소 끝에 ?reset   빈 냉장고로 시작하기: 주소 끝에 ?empty
 */
(function () {
  'use strict';
  var DATA = {
 "items": {
  "imxbjsurnp6ls": {
   "split": false,
   "section": "dairy",
   "order": 1,
   "name": "두부",
   "icon": "tofu",
   "kind": "text",
   "amount": "1모",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D-1@",
   "memo": "@M-6@ 구매",
   "pid": "imxbjsurm295f",
   "cost": 2000
  },
  "imxbjsuruewsf": {
   "split": false,
   "section": "veg",
   "order": 1,
   "name": "청경채",
   "icon": "leaf",
   "kind": "text",
   "amount": "3송이",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": true,
   "frozen": false,
   "expiry": "@D+1@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsurssnjq",
   "cost": 1701
  },
  "imxbjsus0y9hv": {
   "split": true,
   "section": "veg",
   "order": 2,
   "name": "알배기",
   "icon": "leaf",
   "kind": "text",
   "amount": "0.5통",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+4@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsurzqgib",
   "cost": 1471,
   "rem": 1
  },
  "imxbjsus30bpm": {
   "split": true,
   "section": "meat",
   "order": 1,
   "name": "돼지 앞다리살",
   "icon": "meat",
   "kind": "text",
   "amount": "300g",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+0@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsus3g1nl",
   "cost": 4367,
   "rem": 1
  },
  "imxbjsus9bvew": {
   "split": false,
   "section": "dairy",
   "order": 2,
   "name": "달걀",
   "icon": "egg",
   "kind": "text",
   "amount": "6개",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+12@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsus8haqu",
   "cost": 3629,
   "rem": 1
  },
  "imxbjsusdmjhu": {
   "split": true,
   "section": "dairy",
   "order": 3,
   "name": "우유",
   "icon": "drink",
   "kind": "text",
   "amount": "900ml",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+3@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsusc4i9b",
   "cost": 2377,
   "nc": true
  },
  "imxbjsush1imw": {
   "split": false,
   "section": "veg",
   "order": 3,
   "name": "양파",
   "icon": "onion",
   "kind": "text",
   "amount": "2개",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsusgjehc",
   "cost": 1000,
   "rem": 1
  },
  "imxbjsusl9lvc": {
   "split": false,
   "section": "veg",
   "order": 4,
   "name": "사과",
   "icon": "fruit",
   "kind": "text",
   "amount": "3개",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+8@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsusj05xh",
   "cost": 4500
  },
  "imxbjsusp1e2i": {
   "split": false,
   "section": "meat",
   "order": 2,
   "name": "닭가슴살",
   "icon": "meat",
   "kind": "text",
   "amount": "4개",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": true,
   "expiry": "",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsusohu6d",
   "cost": 6000
  },
  "imxbjsuta78ah": {
   "split": true,
   "section": "dairy",
   "order": 4,
   "name": "그릭요거트",
   "icon": "drink",
   "kind": "text",
   "amount": "300g",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+5@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsut9ksh3",
   "cost": 4125,
   "rem": 1
  },
  "imxbjsutfdyyx": {
   "split": false,
   "section": "snack",
   "order": 1,
   "name": "바나나",
   "icon": "fruit",
   "kind": "text",
   "amount": "4개",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+2@",
   "memo": "@M-4@ 구매",
   "pid": "imxbjsute0bb2",
   "cost": 1600,
   "rem": 1
  },
  "imxbjsutjtool": {
   "split": false,
   "section": "snack",
   "order": 2,
   "name": "통밀빵",
   "icon": "bread",
   "kind": "text",
   "amount": "1개",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+2@",
   "memo": "@M-2@ 구매",
   "pid": "imxbjsutipceu",
   "cost": 5000
  },
  "imxbjsutqnjv7": {
   "split": false,
   "section": "pantry",
   "order": 1,
   "name": "참치캔",
   "icon": "jar",
   "kind": "text",
   "amount": "2캔",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "@M-2@ 구매",
   "pid": "imxbjsutpl4ug",
   "cost": 3600
  },
  "n_50": {
   "split": false,
   "order": 51,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "@D+2@",
   "memo": "어제 저녁에 끓여서 반 남음",
   "pid": "none",
   "name": "된장찌개",
   "section": "cooked",
   "icon": "dish",
   "amount": "2인분",
   "portions": 2,
   "cost": 4200
  },
  "n_51": {
   "split": false,
   "order": 52,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "집에서 받아 온 것",
   "pid": "none",
   "name": "김치",
   "section": "veg",
   "icon": "leaf",
   "amount": "반통",
   "nc": true
  },
  "n_52": {
   "split": false,
   "order": 53,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "고추장",
   "section": "sauce",
   "icon": "pack",
   "amount": "-",
   "nc": true
  },
  "n_53": {
   "split": false,
   "order": 54,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "간장",
   "section": "sauce",
   "icon": "pack",
   "amount": "-",
   "nc": true
  },
  "n_54": {
   "split": false,
   "order": 55,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "스파게티면",
   "section": "pantry",
   "icon": "grain",
   "amount": "-",
   "nc": true
  },
  "n_55": {
   "split": false,
   "order": 56,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "김밥김",
   "section": "pantry",
   "icon": "grain",
   "amount": "6장"
  },
  "n_56": {
   "split": false,
   "order": 57,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": true,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "다진마늘",
   "section": "portion",
   "icon": "root",
   "amount": "1팩",
   "nc": true
  },
  "n_57": {
   "split": false,
   "order": 58,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": true,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "대파",
   "section": "portion",
   "icon": "leaf",
   "amount": "1통",
   "nc": true
  },
  "n_58": {
   "split": false,
   "order": 59,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "소금",
   "section": "staple",
   "icon": "pack",
   "amount": "-",
   "nc": true
  },
  "n_59": {
   "split": false,
   "order": 60,
   "kind": "text",
   "ratio": 0.5,
   "color": "#B4B2A9",
   "first": false,
   "frozen": false,
   "expiry": "",
   "memo": "",
   "pid": "none",
   "name": "참기름",
   "section": "staple",
   "icon": "pack",
   "amount": "-",
   "nc": true
  }
 },
 "purchases": {
  "imxbjsurm295f": {
   "date": "@D-6@",
   "store": "예시 마트",
   "name": "두부",
   "type": "food",
   "cat": "두부·계란·유제품",
   "qty": "1모",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsurmfy5t",
   "price": 2000
  },
  "imxbjsurssnjq": {
   "date": "@D-4@",
   "store": "예시 온라인몰",
   "name": "청경채",
   "type": "food",
   "cat": "채소·과일",
   "qty": "3송이",
   "ship": 561,
   "disc": 60,
   "rid": "rimxbjsursjlb8",
   "price": 1200
  },
  "imxbjsursukyj": {
   "date": "@D-6@",
   "store": "예시 마트",
   "name": "수세미",
   "type": "living",
   "cat": "주방용품",
   "qty": "2개",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsurmfy5t",
   "price": 3000
  },
  "imxbjsurzqgib": {
   "date": "@D-4@",
   "store": "예시 온라인몰",
   "name": "알배기",
   "type": "food",
   "cat": "채소·과일",
   "qty": "1통",
   "ship": 187,
   "disc": 146,
   "rid": "rimxbjsursjlb8",
   "price": 2900
  },
  "imxbjsus3g1nl": {
   "date": "@D-4@",
   "store": "예시 온라인몰",
   "name": "돼지 앞다리살",
   "type": "food",
   "cat": "고기·해산물",
   "qty": "600g",
   "ship": 187,
   "disc": 454,
   "rid": "rimxbjsursjlb8",
   "price": 9000
  },
  "imxbjsus8haqu": {
   "date": "@D-4@",
   "store": "예시 온라인몰",
   "name": "달걀",
   "type": "food",
   "cat": "두부·계란·유제품",
   "qty": "10개",
   "ship": 1870,
   "disc": 222,
   "rid": "rimxbjsursjlb8",
   "price": 4400
  },
  "imxbjsusc4i9b": {
   "date": "@D-4@",
   "store": "예시 온라인몰",
   "name": "우유",
   "type": "food",
   "cat": "두부·계란·유제품",
   "qty": "900ml",
   "ship": 195,
   "disc": 118,
   "rid": "rimxbjsursjlb8",
   "price": 2300
  },
  "imxbjsusgjehc": {
   "date": "@D-4@",
   "store": "예시 마트",
   "name": "양파",
   "type": "food",
   "cat": "채소·과일",
   "qty": "3개",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsusg6q0y",
   "price": 1500
  },
  "imxbjsusj05xh": {
   "date": "@D-4@",
   "store": "예시 마트",
   "name": "사과",
   "type": "food",
   "cat": "채소·과일",
   "qty": "3개",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsusg6q0y",
   "price": 4500
  },
  "imxbjsusohu6d": {
   "date": "@D-4@",
   "store": "예시 마트",
   "name": "닭가슴살",
   "type": "food",
   "cat": "고기·해산물",
   "qty": "4개",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsusg6q0y",
   "price": 6000
  },
  "imxbjsut9ksh3": {
   "date": "@D-4@",
   "store": "예시 마트",
   "name": "그릭요거트",
   "type": "food",
   "cat": "두부·계란·유제품",
   "qty": "400g",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsusg6q0y",
   "price": 5500
  },
  "imxbjsute0bb2": {
   "date": "@D-4@",
   "store": "예시 마트",
   "name": "바나나",
   "type": "food",
   "cat": "채소·과일",
   "qty": "5개",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsusg6q0y",
   "price": 2000
  },
  "imxbjsutipceu": {
   "date": "@D-2@",
   "store": "예시 빵집",
   "name": "통밀빵",
   "type": "food",
   "cat": "빵·곡류",
   "qty": "1개",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsutias5i",
   "price": 5000
  },
  "imxbjsutopydh": {
   "date": "@D-2@",
   "store": "예시 편의점",
   "name": "휴지",
   "type": "living",
   "cat": "위생·미용",
   "qty": "1팩",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsutorx8r",
   "price": 6900
  },
  "imxbjsutpl4ug": {
   "date": "@D-2@",
   "store": "예시 편의점",
   "name": "참치캔",
   "type": "food",
   "cat": "가공·소스",
   "qty": "2캔",
   "ship": 0,
   "disc": 0,
   "rid": "rimxbjsutorx8r",
   "price": 3600
  }
 },
 "meals": {
  "@D-3@_dinner": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": true,
   "skipped": false,
   "costs": [],
   "date": "@D-3@",
   "slot": "dinner",
   "title": "돼지고기김치찜",
   "ings": [
    {
     "id": "imxbjsus30bpm",
     "name": "돼지 앞다리살",
     "emoji": "",
     "qty": "300g",
     "d": "돼지고기김치찜",
     "f": 0.5,
     "pc": 4367,
     "pa": "600g",
     "pr": 1
    },
    {
     "id": "imxbjsush1imw",
     "name": "양파",
     "emoji": "",
     "qty": "1개",
     "d": "돼지고기김치찜",
     "f": 0.3333333333333333,
     "pc": 500,
     "pa": "3개",
     "pr": 1
    }
   ]
  },
  "@D-2@_breakfast": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": true,
   "skipped": false,
   "costs": [],
   "date": "@D-2@",
   "slot": "breakfast",
   "title": "그릭요거트, 바나나",
   "ings": [
    {
     "id": "imxbjsuta78ah",
     "name": "그릭요거트",
     "emoji": "",
     "qty": "100g",
     "d": "그릭요거트",
     "f": 0.25,
     "pc": 1375,
     "pa": "400g",
     "pr": 1
    },
    {
     "id": "imxbjsutfdyyx",
     "name": "바나나",
     "emoji": "",
     "qty": "1개",
     "d": "바나나",
     "f": 0.2,
     "pc": 400,
     "pa": "5개",
     "pr": 1
    }
   ]
  },
  "@D-2@_dinner": {
   "bento": false,
   "extras": [],
   "note": "배달",
   "eaten": true,
   "skipped": false,
   "costs": [
    {
     "m": "치킨",
     "c": 11000,
     "a": 0,
     "t": 22000
    }
   ],
   "date": "@D-2@",
   "slot": "dinner",
   "title": "치킨",
   "out": [
    "치킨"
   ],
   "ings": []
  },
  "@D-2@_lunch": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": true,
   "skipped": false,
   "costs": [],
   "date": "@D-2@",
   "slot": "lunch",
   "title": "두부계란덮밥",
   "ings": [
    {
     "id": "imxbjsus9bvew",
     "name": "달걀",
     "emoji": "",
     "qty": "2개",
     "d": "두부계란덮밥",
     "f": 0.2,
     "pc": 1210,
     "pa": "10개",
     "pr": 1
    }
   ]
  },
  "@D-1@_dinner": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": true,
   "skipped": false,
   "costs": [
    {
     "m": "된장찌개",
     "c": 2100,
     "a": 0,
     "t": 4200
    }
   ],
   "date": "@D-1@",
   "slot": "dinner",
   "title": "된장찌개",
   "ings": []
  },
  "@D-1@_lunch": {
   "bento": true,
   "extras": [],
   "note": "",
   "eaten": true,
   "skipped": false,
   "costs": [],
   "date": "@D-1@",
   "slot": "lunch",
   "title": "알배기 야채찜",
   "ings": [
    {
     "id": "imxbjsus0y9hv",
     "name": "알배기",
     "emoji": "",
     "qty": "0.5통",
     "d": "알배기 야채찜",
     "f": 0.5,
     "pc": 1471,
     "pa": "1통",
     "pr": 1
    },
    {
     "id": "imxbjsus9bvew",
     "name": "달걀",
     "emoji": "",
     "qty": "2개",
     "d": "알배기 야채찜",
     "f": 0.25,
     "pc": 1210,
     "pa": "8개",
     "pr": 1
    }
   ]
  },
  "@D+0@_breakfast": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": false,
   "skipped": false,
   "costs": [],
   "date": "@D+0@",
   "slot": "breakfast",
   "title": "통밀빵, 사과",
   "ings": [
    {
     "id": "imxbjsutjtool",
     "name": "통밀빵",
     "emoji": "",
     "qty": "반개",
     "d": "통밀빵"
    },
    {
     "id": "imxbjsusl9lvc",
     "name": "사과",
     "emoji": "",
     "qty": "1개",
     "d": "사과"
    }
   ]
  },
  "@D+0@_dinner": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": false,
   "skipped": false,
   "costs": [],
   "date": "@D+0@",
   "slot": "dinner",
   "title": "제육볶음, 된장찌개",
   "ings": [
    {
     "id": "imxbjsus30bpm",
     "name": "돼지 앞다리살",
     "emoji": "",
     "qty": "300g",
     "d": "제육볶음"
    },
    {
     "id": "imxbjsush1imw",
     "name": "양파",
     "emoji": "",
     "qty": "1개",
     "d": "제육볶음"
    },
    {
     "id": "n_50",
     "name": "된장찌개",
     "emoji": "",
     "qty": "2인분",
     "d": "된장찌개"
    }
   ]
  },
  "@D+1@_lunch": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": false,
   "skipped": false,
   "costs": [],
   "date": "@D+1@",
   "slot": "lunch",
   "title": "청경채두부덮밥",
   "ings": [
    {
     "id": "imxbjsuruewsf",
     "name": "청경채",
     "emoji": "",
     "qty": "3송이",
     "d": "청경채두부덮밥"
    },
    {
     "id": "imxbjsurnp6ls",
     "name": "두부",
     "emoji": "",
     "qty": "1모",
     "d": "청경채두부덮밥"
    },
    {
     "id": "imxbjsus9bvew",
     "name": "달걀",
     "emoji": "",
     "qty": "2개",
     "d": "청경채두부덮밥"
    }
   ]
  },
  "@D+2@_dinner": {
   "bento": false,
   "extras": [],
   "note": "",
   "eaten": false,
   "skipped": false,
   "costs": [],
   "date": "@D+2@",
   "slot": "dinner",
   "title": "오이참치김밥",
   "ings": [
    {
     "id": "imxbjsutqnjv7",
     "name": "참치캔",
     "emoji": "",
     "qty": "1캔",
     "d": "오이참치김밥"
    },
    {
     "id": "n_55",
     "name": "김밥김",
     "emoji": "",
     "qty": "4장",
     "d": "오이참치김밥"
    }
   ]
  }
 },
 "recipes": {
  "r_ocha": {
   "name": "오차즈케",
   "req": "명란/연어/고등어",
   "opt": "녹차, 김, 후리가케, 쯔유",
   "stp": "밥",
   "order": 1,
   "added": "@D-30@"
  },
  "r_tofu": {
   "name": "두부계란덮밥",
   "req": "두부, 계란",
   "opt": "양파, 파",
   "stp": "밥, 간장",
   "order": 2,
   "added": "@D-30@"
  },
  "r_mala": {
   "name": "마라샹궈",
   "req": "소고기/양고기/돼지고기, 마라장",
   "opt": "두부면/푸주, 흰목이버섯, 숙주, 청경채, 고수",
   "stp": "",
   "order": 3,
   "added": "@D-30@"
  },
  "r_oi": {
   "name": "오이참치김밥",
   "req": "오이, 참치, 김",
   "opt": "",
   "stp": "밥, 마요네즈",
   "order": 4,
   "added": "@D-30@"
  },
  "r_stir": {
   "name": "제육볶음",
   "req": "돼지고기, 고추장",
   "opt": "양파, 파, 마늘",
   "stp": "간장, 설탕",
   "order": 5,
   "added": "@D-30@"
  },
  "r_steam": {
   "name": "야채찜",
   "req": "알배기/배추/청경채/양배추",
   "opt": "미나리, 팽이버섯, 소고기/삼겹",
   "stp": "",
   "order": 6,
   "added": "@D-30@"
  },
  "r_kimchi": {
   "name": "돼지고기김치찜",
   "req": "돼지고기, 김치",
   "opt": "양파, 대파",
   "stp": "",
   "order": 7,
   "added": "@D-30@"
  },
  "r_shabu": {
   "name": "샤브샤브",
   "req": "소고기/돼지고기, 배추/알배기/청경채/숙주/미나리",
   "opt": "버섯, 두부, 칼국수",
   "stp": "육수",
   "order": 8,
   "added": "@D-30@"
  },
  "r_pasta": {
   "name": "스파게티",
   "req": "스파게티",
   "opt": "소고기/돼지고기/새우, 양파, 마늘, 버섯, 치즈",
   "stp": "올리브유, 소금",
   "order": 9,
   "added": "@D-30@"
  }
 },
 "shop": {
  "s1": {
   "name": "오이",
   "qty": "2개",
   "note": "김밥용",
   "done": false,
   "order": 1
  },
  "s2": {
   "name": "대파",
   "qty": "1단",
   "note": "",
   "done": false,
   "order": 2
  },
  "s3": {
   "name": "키친타월",
   "qty": "1팩",
   "note": "",
   "done": true,
   "order": 3
  }
 },
 "fuel": {
  "f1": {
   "date": "@D-5@",
   "station": "예시 주유소",
   "kind": "보통휘발유",
   "liters": 4.2,
   "unit": 1650,
   "amount": 6930,
   "odo": 12480,
   "full": "Y"
  }
 }
};

  function day(offset) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
  }
  function iso(o) { var d = day(o); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function md(o) { var d = day(o); return (d.getMonth() + 1) + '/' + d.getDate(); }
  function fill(v) {
    if (typeof v === 'string') {
      return v.replace(/@D([+-]\d+)@/g, function (_, n) { return iso(Number(n)); })
              .replace(/@M([+-]\d+)@/g, function (_, n) { return md(Number(n)); });
    }
    if (Array.isArray(v)) return v.map(fill);
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[fill(k)] = fill(v[k]); }); return o; }
    return v;
  }
  function build() { return fill(DATA); }

  window.FRIDGE_DEMO = { build: build };
})();
