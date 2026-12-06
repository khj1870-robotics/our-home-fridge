<div align="center">

<img src="docs/images/banner.svg" alt="게으르지만 집밥은 해먹고 싶어 - 우리집 냉장고" width="100%">

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/Built_with-Claude-D97757?logo=anthropic&logoColor=white" alt="Built with Claude">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow" alt="MIT License"></a>
</p>

**냉장고 재료를 한눈에 관리하고, 그 재료로 요리 계획을 세워 끼니를 해결하도록 돕는 2인 가구용 모바일 웹앱**

[주요 기능](#-주요-기능) · [실행 방법](#-실행-방법) · [사용 흐름](#-사용-흐름-화면으로-보기) · [계산 규칙](#-계산-규칙) · [개발 일정](#-개발-일정) · [개발 과정](#-개발-과정) · [참고 자료](#-참고-자료)

</div>

---

## 💡 왜 만들었나

가난하고 배고픈 대학생 둘이 동거하기 시작하면서 식비 절약을 위해 집밥을 해먹자고 다짐했습니다. 하지만 매번 메뉴를 정하고 재료를 준비하는 과정이 번거로워서 다짐을 지속하기가 어려워졌고, 둘 다 바쁜 시간이 반복되자 냉장고 현황을 자주 체크하지 못했습니다. 그러다보니 냉장고에선 새로운 생명이 탄생하고, 외식도 점점 늘어갔습니다.

여기서 AI에게 도움을 받을 수 있는 부분을 생각해보았습니다. 대충 입력해도 알잘딱깔센 알아듣는 AI를 이용해 냉장고를 게으르게 관리하고자 했습니다.

이 앱을 만든 취지는 집밥을 자주, 귀찮지 않게, 게으르게 할 수 있게 도와주는 냉장고 비서를 만드는 것이었습니다. 재료를 썩히지 않고 현명하게 소진하는 것부터 시작해서, 외식을 하지 않아서 아낀 비용을 보며 뿌듯함까지 챙기는 서비스입니다.

인간은 살기 위해 밥을 먹어야 하고, 밥을 먹으려면 돈이 있어야 합니다. 밥과 돈을 모두 관리해주면 인간의 생존 조건을 근본적으로 도와주는 것인 셈이죠. 즉, 삶의 질을 높이고 싶었습니다.

모든 1인 가구, 2인 가구들이 굶지 말고 잘 살았으면 좋겠습니다. 물론, 3인 이상 가구도요.

이 앱은 다음과 같은 과정을 하나로 이어줍니다.

<p align="center">
🛒 <b>장보기</b>
&nbsp;➡️&nbsp; 🥬 <b>영수증 자동 입력</b>
&nbsp;➡️&nbsp; 📝 <b>식단 계획</b>
&nbsp;➡️&nbsp; 🍽️ <b>식사</b>
&nbsp;➡️&nbsp; 💰 <b>재고·식비 반영</b>
&nbsp;➡️&nbsp; 🛒 <b>다음 장보기</b>
</p>

## 🙋 사람이 할 일, 🤖 비서가 할 일

사람이 할 일은 많지 않아요. 제일 중요한 건 맛있게 먹는 거고요.

| 🙋 사람 | 🤖 비서 |
| --- | --- |
| 🛒 마트에서 장을 보고, 📷 영수증을 찍는다 | 🤖 품목·수량·금액을 읽어 초안을 만들고, 사람은 틀린 것만 고친다. 확정하면 냉장고 재고와 가계부가 채워진다 |
| 🍳 남은 재료 보고 메뉴를 정한다 | ⚙️ 그 재료에 '먹을 예정' 표시를 붙인다 |
| 👩‍🍳 요리해서 맛있게 먹는다 | 😊 맛있게 드세요! |
| ✅ 먹었으면 체크한다 | ⚙️ 재고를 빼고, 1인 단가를 계산하고, 지난 식단에 남긴다 |
| 🔄 계획이 바뀌면 그냥 바꾼다 (메뉴 옮기기, 혼자 먹기, 남겨 두기) | ⚙️ 재고·단가·기록을 바뀐 대로 다시 맞춘다 |
| 📝 마음에 든 요리는 레시피로 남긴다 | ⚙️ 레시피북에 모아 두고, 다음에 바로 찾게 한다 |
| 🚌 교통비 내역을 찍는다 (주유 영수증·계기판, 대중교통) | 🤖 교통비로 읽어 숨쉬기 비용에 더하고, 주유는 연비까지 계산한다 (예정) |
| ✍️ 대강 적는다 | ⚙️ 다 먹고 나면 정확한 양과 단가로 맞춘다 |
| 😌 아낀 돈 보고 뿌듯해한다 | ⚙️ 해먹은 끼니를 외식 기준가와 비교한다 |

🤖 AI가 하는 일 · ⚙️ 앱이 자동으로 계산하는 일

## ✨ 주요 기능

중요한 순서대로 적었습니다.

### 1. 🥬 냉장고 자동 기록

영수증만 찍으면 재고가 채워집니다. 재료 종류별 재고, 유통기한 신호등, 먼저 먹을 재료, 냉동 표시.

### 2. 💸 숨쉬기 비용

장을 보고 영수증을 입력하면 '이번달 숨쉬기 비용'을 계산해줍니다. 장 본 식재료, 휴지 같은 생활용품, 교통비까지. 숨만 쉬어도 나가는 돈을 한눈에 보여줍니다.

영수증 한 장으로 가계부까지. 식재료·생활용품·교통비(주유·대중교통)를 나눠서. 주유는 연비도 함께.

### 3. 🍽️ 끼니 기록

집밥은 생각보다 훨씬 유동적입니다. 어제 계획했던 메뉴가 오늘 바뀌고, 둘이 먹으려던 걸 혼자 먹고, 갑자기 치킨이 땡기고, 못 다 먹은 찌개가 며칠째 처치곤란입니다. 이 앱은 쉽게 바꾸고, 쉽게 확인하고, 기록은 알아서 맞게 따라옵니다.

먹음 체크 한 번에 재고 차감과 1인 단가. 메뉴가 바뀌면 옮기고, 혼자 먹으면 혼자 먹은 대로, 한 솥 요리는 여러 끼니에 나눠서. 유동적인 집밥을 그대로 기록.

### 4. 📖 레시피북

원래 해 먹던 레시피, 실제로 만들어 본 요리를 저장. 다시 먹고 싶을 때 검색 안 해도 됨.

### 5. 📅 지난 식단

자주 먹은 메뉴, 식비, 아낀 돈, 영양, 술 기록.

### 6. 💡 메뉴 추천

지금 재고로 만들 수 있는 요리.

> 📸 화면별 사용 순서는 [사용 흐름](#-사용-흐름-화면으로-보기)에 캡처로 정리했습니다.

## 🚀 실행 방법

### 바로 열기 (설치·로그인 없음)

👉 **https://khj1870-robotics.github.io/our-home-fridge/**

휴대폰에서 열면 가장 잘 보입니다. 데이터는 그 기기의 브라우저 안(IndexedDB)에만 저장되고, 서버로 보내지 않습니다.

### 내 컴퓨터에서 열기

```bash
git clone https://github.com/khj1870-robotics/our-home-fridge.git
cd our-home-fridge
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/app/ 열기
```

`app/index.html` 파일을 브라우저로 바로 열어도 동작합니다.

### 버전 구분

| 버전 | 상태 | 저장 | 영수증 인식 |
| --- | --- | --- | --- |
| 본 앱 (Claude 아티팩트) | 사용 중 | Claude 아티팩트 저장소 | Claude 내장 AI (실제 인식) |
| 독립 실행 버전 (`app/`) | 공개 · 기능 시연용 | 브라우저 저장소(IndexedDB) | 예시 결과 (아래 참고) |
| 디자인 버전2 (`app/v2/`) | 디자인 시안 · 진행 중 | 글씨 크기 설정만 저장 | 없음 |

- 독립 실행 버전은 본 앱의 최신 개발판(돈 계산 개편: 영수증 연결, 할인·배송비 배분, 버린 돈)과 같은 화면 코드에 [`app/standalone.js`](app/standalone.js) 어댑터만 더한 것입니다. 어댑터가 Claude 저장소 대신 IndexedDB에 저장합니다.
- 독립 실행 버전의 📷 영수증 인식은 **실제 AI가 아닙니다.** 어떤 사진을 넣어도 [예시 영수증](data/sample/README.md)(두부·달걀·수세미, 9,000원) 결과를 돌려줍니다. 확정하면 냉장고와 가계부가 채워지는 흐름을 그대로 시연할 수 있습니다.
- 본 앱은 Claude 계정으로 로그인해야 저장된 데이터와 실제 영수증 인식을 쓸 수 있습니다.
- **기능 시연은 [독립 실행 버전](https://khj1870-robotics.github.io/our-home-fridge/app/)**, **새 디자인은 [디자인 버전2](https://khj1870-robotics.github.io/our-home-fridge/app/v2/)**에서 봅니다. 버전2는 아래 탭바·병아리 버튼·소진 미션 메모·설정 화면을 새로 그린 시안입니다. 아직 저장과 계산이 연결되지 않아서, 재료를 넣어도 새로고침하면 사라집니다. 기능을 버전2 화면으로 옮기는 것이 다음 작업입니다.
- 실제 영수증·식단·이름은 저장소에 올리지 않고, `data/sample/`의 예시 데이터로 시연합니다.

### 예시(테스트) 데이터

독립 실행 버전을 처음 열면 예시 데이터가 자동으로 들어 있습니다. 날짜는 **여는 날 기준**으로 계산되어, 언제 열어도 유통기한 신호등과 식단표가 살아 있습니다. 모든 품목·가격·메뉴는 가상 데이터입니다.

| 칸 | 들어 있는 것 |
| --- | --- |
| 🥬 냉장고 | 재료 23개. 오늘이 기한인 돼지 앞다리살, 기한이 지난 두부, 처리 1순위(❗) 청경채, 냉동 닭가슴살, 소분·상비 재료. 산 재료는 모두 영수증 품목과 연결되어 있어 남은 양만큼의 값이 자동으로 계산됨 |
| 📝 식단표 | 지난 3일 동안 먹은 끼니 6개(외식 치킨·도시락 포함, 실제로 먹음 처리해서 재고가 줄어 있음), 오늘 아침·저녁, 내일 점심, 모레 저녁 계획 |
| 💰 가계부 | 영수증 5장 15건(온라인 장보기의 배송비 3,000원·쿠폰 할인 1,000원을 품목별로 나눔), 주유 1건 |
| 📖 레시피북·🛒 장바구니 | 레시피 9개, 장 볼 것 3개 |

- 처음 상태로 되돌리기: 주소 끝에 `?reset`을 붙여 엽니다. → `…/our-home-fridge/app/?reset`
- 빈 냉장고로 시작하기: 주소 끝에 `?empty`를 붙여 엽니다. → `…/our-home-fridge/app/?empty`
- 예시 데이터 내용은 [`app/demo-data.js`](app/demo-data.js)에 있습니다.

독립판의 [제출 일정과 완료 기준](app/README.md), [가상 영수증과 예상 결과](data/sample/README.md)를 함께 확인할 수 있습니다.

## 📱 사용 흐름 (화면으로 보기)

아래 화면은 모두 [독립 실행 버전](https://khj1870-robotics.github.io/our-home-fridge/app/)을 예시 데이터로 연 그대로입니다(휴대폰 390×844 크기). 순서대로 따라 하면 **장보기 → 냉장고 → 식단 → 먹음 → 기록**이 한 바퀴 돕니다.

### ① 냉장고 한눈에 보기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/01-fridge.png" alt="냉장고 탭" width="230"><br><sub><b>냉장고 탭</b><br>요리 → 채소 → 고기 → 두부·계란 순.<br>빨리 먹어야 하는 칸이 위에 있어요</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/02-item-bubble.png" alt="재료 말풍선" width="230"><br><sub><b>재료를 누르면</b><br>먼저 먹기·유통기한·다 씀·버리기.<br>연필을 누르면 상세 편집</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/11-fridge-after.png" alt="먹은 뒤 냉장고" width="230"><br><sub><b>먹고 나면 자동으로 빠짐</b><br>④에서 먹음 처리 후: 앞다리살·된장찌개가<br>빠지고 양파는 2개 → 1개</sub></td>
</tr>
</table>

- 재료 옆 **D-숫자**는 유통기한까지 남은 날입니다. 기한이 지나면 흐리게(D+1) 보입니다.
- **❗** 는 처리 1순위(먼저 먹기), **❄** 는 냉동, **오늘·내일** 꼬리표는 식단표에 '먹을 예정'으로 잡힌 재료입니다.
- 양을 세기 애매한 재료(우유·김치·소스)는 '양 안 셈'으로 두고, 다 먹었을 때만 끝 표시합니다.

### ② 장 보고 영수증 찍기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/03-camera-menu.png" alt="카메라 버튼" width="230"><br><sub><b>📷 버튼</b><br>카메라로 찍기 또는 앨범에서 고르기</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/05-receipt-result.png" alt="분석 결과" width="230"><br><sub><b>분석하기 → 결과 확인</b><br>품목·가격·전체 할인을 고치거나<br>체크를 빼고, 식재료는 냉장고에도 넣기</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/06-receipt-applied.png" alt="반영 완료" width="230"><br><sub><b>맞아요, 반영</b><br>가계부에 3개, 냉장고에 두부·달걀 2개가<br>들어가고 장바구니의 같은 품목은 정리</sub></td>
</tr>
</table>

> 독립 실행 버전은 실제 AI 대신 예시 영수증 결과(두부 4,000 · 달걀 3,000 · 수세미 2,000원)를 돌려줍니다. 본 앱(Claude 아티팩트)에서는 Claude가 사진을 실제로 읽습니다.

### ③ 식단 짜기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/07-plan.png" alt="식단표" width="230"><br><sub><b>식단표 탭</b><br>어제·오늘·내일을 한 화면에.<br>아래에는 먼저 먹을 재료와 메뉴 추천</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/08-meal-menu.png" alt="끼니 메뉴" width="230"><br><sub><b>끼니 칸을 누르면</b><br>먹음 · 복제 · 편집 · 삭제</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/09-meal-detail.png" alt="끼니 상세" width="230"><br><sub><b>편집(상세창)</b><br>메뉴별 인분과 1인 가격,<br>쓸 재료, 건너뜀·재료 수정</sub></td>
</tr>
</table>

- 빈 끼니 칸의 **+** 를 누르면 냉장고 재료를 골라 넣을 수 있습니다. 넣는 순간에는 재고가 줄지 않고 '먹을 예정' 표시만 붙습니다.
- 아래 **다시 땡기나요?** 카드는 예전에 먹은 메뉴를 다시 제안하고, 버튼 한 번으로 오늘 점심·내일 아침에 넣습니다.

### ④ 먹고 체크하기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/10-meal-eaten.png" alt="먹음 처리" width="230"><br><sub><b>먹음</b><br>"먹은 걸로 기록했어요 · 냉장고에서<br>3개 뺐어요"</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/12-history.png" alt="지난 식단" width="230"><br><sub><b>지난 식단 탭</b><br>달력에 하루 식비, 자주 먹은 메뉴·<br>쓴 재료·산 재료 순위</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/13-ledger.png" alt="가계부" width="230"><br><sub><b>가계부 탭</b><br>이번달 숨쉬기 비용, 식재료·생활용품<br>비율, 교통비(주유)</sub></td>
</tr>
</table>

- 먹음을 눌러야 재고에서 빠지고, 지난 식단과 1인 단가가 갱신됩니다. 잘못 눌렀으면 **먹음 해제**로 되돌립니다.
- 여러 끼니에 나눠 먹는 요리는 마지막 끼니까지 먹었을 때 실제 먹은 인분으로 단가를 다시 나눕니다.

### ⑤ 요리 만들기 · 레시피북 · 장바구니

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/14-cook-menu.png" alt="요리 버튼" width="230"><br><sub><b>🍲 버튼</b><br>새 요리 만들기 · 레시피북 · 장바구니</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/17-cook-pot.png" alt="요리 솥" width="230"><br><sub><b>새 요리 만들기</b><br>냉장고 재료를 눌러 솥에 담고<br>요리하기 → 요리 칸에 새 요리</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/15-recipe-book.png" alt="레시피북" width="230"><br><sub><b>레시피북</b><br>필수·선택 재료로 저장.<br>지금 냉장고로 바로 가능한지 표시</sub></td>
</tr>
</table>

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/16-shopping-list.png" alt="장바구니" width="230"><br><sub><b>장바구니</b><br>살 것을 적고, 다 사면 영수증 추가로<br>바로 ②번 흐름으로</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/04-receipt-photo.png" alt="사진 분석 창" width="230"><br><sub><b>사진 분석 창</b><br>사진은 여러 장 넣을 수 있어요</sub></td>
<td align="center" valign="top" width="33%"><img src="docs/images/screens/18-design-v2.png" alt="디자인 버전2" width="230"><br><sub><b>디자인 버전2 (시안)</b><br>아래 탭바·병아리 버튼·소진 미션 메모.<br>기능 연결 전</sub></td>
</tr>
</table>

## 🧮 계산 규칙

| 항목 | 규칙 |
| --- | --- |
| 금액 단위 | 저장과 계산 모두 1원 단위. 나누고 남는 원은 마지막 항목에 붙여 합계를 맞춤 |
| 원본 금액 | 금액은 영수증 항목 한 곳에만 두고, 재고·끼니 금액은 모두 거기서 계산 |
| 배송비 | 같이 산 상품 개수로 똑같이 나눔 (같은 상품 3개면 3개로 셈) |
| 할인 | 영수증에 찍힌 행사 할인·쿠폰만, 가격에 비례해 나눔 (카드 할인·적립금 제외) |
| 재고 | 같은 재료를 또 사면 산 날·가격별 묶음으로 두고, 먼저 산 것부터 씀 |
| 1인 단가 | 그 끼니에 쓴 재료 금액 ÷ 먹은 사람 수. 여러 끼니에 나눠 먹는 요리는 다 먹은 시점에 실제 먹은 인분으로 나눔 |
| 외식 비교 | 외식 1끼 기준가 기본값 10,000원과 1인 단가를 비교 |
| 오토바이 연비 | 가득 주유 사이 주행거리(km) ÷ 그 사이 넣은 연료량(L) |

전체 규칙과 결정 기록은 기획서에 정리했습니다.

## 📅 개발 일정

일정은 [구글 시트](https://docs.google.com/spreadsheets/d/1r8RBJvEdbfDC4w6hNwSiXqFveHQJivf6P9-myf62BhA)에서 관리하고, 매일 GitHub Actions가 아래 배지와 차트를 자동으로 갱신합니다 ([`scripts/sync_schedule.py`](scripts/sync_schedule.py)).

<!-- schedule:start -->
![진행률](https://img.shields.io/badge/progress-48%25-blue) ![완료](https://img.shields.io/badge/done-14-4CAF7D) ![진행 중](https://img.shields.io/badge/doing-5-3B7DDD) ![예정](https://img.shields.io/badge/todo-14-B7CDEB)

전체 진행률 **48%** · 완료 14 · 진행 중 5 · 예정 14 (작업 33개) · 자세한 일정: [구글 시트](https://docs.google.com/spreadsheets/d/1r8RBJvEdbfDC4w6hNwSiXqFveHQJivf6P9-myf62BhA)

제출 진행률 **31%** · 필수 작업 6개 중 완료 0개

```mermaid
gantt
    dateFormat YYYY-MM-DD
    axisFormat %m/%d
    todayMarker stroke-width:3px,stroke:#D93025
    section 기획
    가계 분석·요구사항 정리 :done, 2026-10-09, 2d
    엑셀 가계부 :done, 2026-10-11, 1d
    기획서 작성 :done, 2026-10-23, 3d
    section 디자인
    식단표 화면 개선 :done, 2026-10-12, 2d
    화면 시안 :done, 2026-10-22, 1d
    재디자인 ver2 :done, 2026-10-24, 3d
    README 배너 :done, 2026-11-24, 2d
    새 디자인으로 다시 만들기 :2026-12-07, 25d
    section 개발
    첫 웹앱 :done, 2026-10-11, 2d
    레시피·솥 요리 :done, 2026-10-15, 3d
    등분·정산 :done, 2026-10-19, 4d
    식단표 기능 :done, 2026-10-23, 1d
    돈 계산 개편 0~5단계 :done, 2026-10-26, 2d
    독립 실행 버전 :active, 2026-11-24, 4d
    돈 계산 개편 6단계 :active, 2026-11-28, 2d
    돈 계산 개편 7단계 :2026-12-07, 14d
    웹앱을 앱으로 포장 :2027-01-01, 31d
    로그인·클라우드 저장 :2027-01-01, 31d
    영수증 인식 비용 줄이기 :2027-01-10, 22d
    section 테스트
    카메라 첨부 버그 수정 :done, 2026-10-25, 1d
    실사용· 연비 기록 :done, 2026-10-31, 1d
    테스트·버그 수정 :active, 2026-11-29, 5d
    두 사람 실사용 점검 :2026-12-21, 11d
    section 제출
    범위 확정·저장소 만들기 :active, 2026-11-23, 2d
    README 작성 :active, 2026-11-23, 12d
    실행 확인·제출 :2026-12-04, 2d
    과제 마감 :2026-12-06, 1d
    section 출시
    테스터 모집 :2027-01-15, 17d
    Google Play 비공개 테스트 :2027-02-01, 20d
    iOS TestFlight 테스트 :2027-02-01, 28d
    스토어 등록 정보 :2027-02-15, 14d
    프로덕션 검토·심사 :2027-03-01, 15d
    스토어 출시 :2027-03-31, 1d
    section 마감
    과제 제출 마감 :milestone, crit, 2026-12-06, 0d
```
<!-- schedule:end -->

## 🛠 개발 과정

날짜별로 한 일과 그때 부딪힌 문제·결정은 [`docs/devlog/`](docs/devlog/)에 있습니다.

> 저장소는 2026-11-23에 만들었습니다. 그 전(2026-10-09 ~ 10-31) 작업은 개발 기록을 바탕으로 해당 날짜에 복원한 커밋이며, 커밋 메시지 앞에 `[기록 복원]`이 붙어 있습니다. 그 뒤로는 실제 작업한 날짜로 커밋합니다.

<details>
<summary><b>폴더 구조</b></summary>

```
app/              앱 코드 (독립 실행 버전)
data/sample/      예시 데이터 (실제 생활 데이터는 올리지 않음)
docs/devlog/      날짜별 개발 기록
docs/images/      배너·스크린샷·데모 GIF
docs/references/  개발에 참고한 공식 문서 정리
scripts/          일정 동기화 스크립트 (Python)
.github/          GitHub Actions 설정
```

</details>

## 📚 참고 자료

- [개발에 필요한 공식 문서 정리](docs/references/official-docs-gpt.md): Claude 아티팩트 저장·공유, MDN(날짜·파일 입력·IndexedDB), 식약처 소비기한·영양 DB, W3C 접근성, GitHub 문서
- 외부 코드·이미지·폰트를 쓰면 출처와 라이선스를 이곳에 적습니다. 배너 이미지는 직접 만든 SVG이며, 글씨체는 [Gaegu](https://fonts.google.com/specimen/Gaegu)와 [Gamja Flower](https://fonts.google.com/specimen/Gamja+Flower)(둘 다 SIL Open Font License)를 쓰는 글자만 골라 넣었습니다.

## 🤖 AI 사용 범위

### 앱에서 사용하는 AI

현재 본 앱은 Claude 아티팩트에서 영수증 사진을 읽습니다. Claude는 프로토타입의 임시 선택입니다. 독립판의 제출 기준은 로그인이나 AI 호출 없이 직접 입력하거나 ‘예시 영수증’을 선택해 한 끼를 기록할 수 있는 것입니다.

출시판의 AI 제공자와 적용 기능은 미정입니다. 첫 비교 대상은 기기 내 문자 인식(OCR)과 규칙 기반 품목 추출, 서버에서 사진을 읽는 멀티모달 모델입니다. 같은 가상 한글 영수증으로 품목·금액 오류, 수정 시간, 처리 시간, 장당 비용, 사진 전송·보관 범위를 비교합니다. 결과는 수정 가능한 초안으로 보여주고 사용자가 확정합니다. 재고 차감, 1인 단가, 외식 대비 차액은 확정값으로 앱이 계산합니다.

### 개발에 사용한 AI

| 도구 | 쓴 곳 |
| --- | --- |
| Claude (Anthropic) | 기획, 계산 규칙 설계, 코드 작성, 문서 작성. 해당 커밋에 `Co-Authored-By: Claude` 표시 |
| ChatGPT (OpenAI) | 공식 문서 조사, 제출 일정 정리, 진행률 동기화 코드와 시연 검산 사례 작성 |
| GitHub Copilot | PR 코드 리뷰 (예정) |

## 📄 라이선스

[MIT License](LICENSE) © 2026 khj1870-robotics
