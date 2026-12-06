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

**게으르지만 집밥은 해먹고 싶은 2인 가구를 위한 냉장고 비서 (모바일 웹앱)**

[▶ 데모](https://khj1870-robotics.github.io/our-home-fridge/app/) · [▶ 개인용](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal) · [구현 현황](docs/current-status.md) · [AI 사용 범위](docs/ai.md) · [사용 방법](#-사용-방법)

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

## ✨ 주요 기능

| 기능 | 하는 일 |
| --- | --- |
| 🥬 [냉장고](#1-냉장고-보기) | 칸별 재고, 유통기한 표시, 먼저 먹을 재료, 냉동 표시 |
| 📷 [영수증 자동 입력](#2-장-보고-영수증-찍기) | 찍으면 품목·가격 초안, 확정하면 재고·가계부에 반영 |
| 🍽️ [식단표](#3-식단-짜기) | 재료·메뉴를 끌어다 끼니에 넣고, [먹음 체크](#4-먹고-체크하기)로 재고 차감·1인 단가 계산 |
| 💸 [숨쉬기 비용·지난 식단](#5-기록-보기) | 식재료·생활용품·교통비, 하루 식비, 자주 먹은 메뉴 |
| 📖 [요리·레시피북](#6-요리-만들기레시피북장바구니) | 재료를 솥에 담아 요리 만들기, 레시피 저장, 장바구니 |

## 🚀 바로 써보기

설치·로그인 없이 휴대폰 브라우저로 엽니다.

- **[데모](https://khj1870-robotics.github.io/our-home-fridge/app/)** 는 가상 재료 9개와 완성 요리 2개, 품목 9개가 담긴 영수증 1장, 최근 먹은 메뉴와 예정 끼니, 레시피 4개로 기능을 둘러볼 수 있습니다.
- **[개인용](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal)** 은 빈 상태로 열리며, 데모와 저장소가 분리되어 있습니다.
- 두 버전 모두 방문자끼리 데이터를 공유하지 않으며, 각 브라우저(IndexedDB)에만 저장됩니다. 기기 간 동기화·클라우드 백업은 없습니다.
- 데모는 화면의 **데모 초기화** 버튼 또는 `?reset`으로 샘플을 복원할 수 있습니다. 데모 비우기는 `?empty`, 개인용 비우기는 `?mode=personal&reset`을 주소에 붙입니다.
- 📷 현재 공개 설정은 영수증 사진을 Gemini Worker로 보내 분석합니다. 연결·서버 오류가 나면 기기 내 Tesseract.js OCR로 다시 분석하고 화면에 안내합니다. 사진 분석 결과는 사람이 확인·수정한 뒤에만 저장됩니다. ([AI 사용 범위](docs/ai.md))
- 영수증이 없으면 [테스트용 영수증 사진](data/sample/README.md#테스트용-영수증-사진)으로 해 보세요.

<details>
<summary>내 컴퓨터에서 실행하기</summary>

```bash
git clone https://github.com/khj1870-robotics/our-home-fridge.git
cd our-home-fridge
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/app/ 열기
```

필요한 것: 최신 브라우저, Python 3 (로컬 서버용). 설치할 패키지는 없습니다.
</details>

<details>
<summary>버전 구분</summary>

| 버전 | 용도 | 저장 | 영수증 인식 |
| --- | --- | --- | --- |
| [독립 실행 데모](https://khj1870-robotics.github.io/our-home-fridge/app/) (`app/`) | 예시 데이터로 기능 시연 | 브라우저(IndexedDB) | Gemini Worker 또는 브라우저 안 OCR |
| [개인용 독립 실행](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal) (`app/?mode=personal`) | 직접 사용 | 데모와 분리된 브라우저(IndexedDB) | Gemini Worker 또는 브라우저 안 OCR |
| [디자인 버전2](https://khj1870-robotics.github.io/our-home-fridge/app/v2/) (`app/v2/`) | 새 디자인 시안 | 기능 연결 전 | 없음 |
| 본 앱 (Claude 아티팩트) | 실제 사용 | Claude 저장소 | Claude AI |

현재 구현과 제한은 [구현 현황](docs/current-status.md)에 정리했습니다. 버전2는 기존 독립 실행 앱과 별개의 시안입니다.
</details>

## 📱 사용 방법

모든 화면은 [바로 써보기](https://khj1870-robotics.github.io/our-home-fridge/) 주소를 예시 데이터로 연 그대로입니다. **빨간 번호**가 설명 번호와 짝입니다. 🖐 표시는 꾹 눌러 끌어다 놓는(드래그 앤 드롭) 동작이고, 빨간 동그라미가 손가락 위치입니다.

순서: [1. 냉장고](#1-냉장고-보기) → [2. 영수증](#2-장-보고-영수증-찍기) → [3. 식단](#3-식단-짜기) → [4. 먹음](#4-먹고-체크하기) → [5. 기록](#5-기록-보기) → [6. 요리·레시피](#6-요리-만들기레시피북장바구니)

### 1. 냉장고 보기

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/01-fridge.png" alt="냉장고 탭" width="280"></td>
<td valign="top">
<p><b>냉장고 탭</b></p>
<ol><li><b>칸</b>: 빨리 먹어야 하는 순서(요리 → 채소 → 고기 → 두부·계란 …)로 쌓여 있어요. <b>+</b> 로 재료를 직접 넣어요.</li><li><b>❗ 처리 1순위</b>: 먼저 먹기로 표시한 재료는 칸 맨 앞에 와요. <code>D-1</code>은 유통기한까지 남은 날, <code>내일</code>은 식단에 잡힌 날이에요.</li><li><b>오늘이 기한</b>(<code>D-day</code>)인 재료. <code>오늘</code> 꼬리표는 오늘 식단에 쓰기로 한 표시예요.</li><li><b>❄ 냉동</b>: 냉동 재료는 하늘색으로 보여요.</li><li><b>아래 두 버튼</b>: 🍲 요리 만들기·레시피북·장바구니, 📷 영수증 찍기.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/02-item-bubble.png" alt="재료 말풍선" width="280"></td>
<td valign="top">
<p><b>재료를 눌렀을 때</b></p>
<ol><li>재료를 한 번 누르면 말풍선이 떠요.</li><li><b>먼저 먹기 · 유통기한 · 다 씀 · 버리기</b>. 버리면 '버린 돈'으로 따로 기록돼요.</li><li><b>연필</b>: 이름, 양, 칸, 가격 등 자세히 고치기.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/gifs/drag-fridge-move.gif" alt="재료 칸 옮기기" width="280"></td>
<td valign="top">
<p><b>🖐 재료를 다른 칸으로 옮기기</b></p>
<p></p>
<p>재료를 <b>꾹 누르면</b> 들어 올려지고, 옮길 칸이 초록 테두리로 표시돼요. 놓으면 그 칸으로 옮겨져요. (예: 그릭요거트를 간식 칸으로)</p>
</td>
</tr></table>

### 2. 장 보고 영수증 찍기

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/03-camera-menu.png" alt="카메라 버튼" width="280"></td>
<td valign="top">
<p><b>📷 버튼</b></p>
<ol><li><b>카메라로 찍기</b> 또는 <b>앨범에서 고르기</b>. 영수증·주문내역 캡처·주유 영수증을 여러 장 한 번에 넣을 수 있어요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/04-receipt-photo.png" alt="사진 분석 창" width="280"></td>
<td valign="top">
<p><b>사진 분석 창</b></p>
<ol><li>넣은 사진. ×로 뺄 수 있어요. 한 번에 4장까지.</li><li><b>분석하기</b>를 누르면 사진의 글자를 읽어 가게·날짜·품목·가격·할인·배송비를 뽑아요.</li></ol>
<blockquote>현재 공개 설정에서는 사진을 Gemini Worker로 보내 분석해요. Worker 주소를 비워 두면 브라우저 안에서 Tesseract.js로 읽어요. 어느 방식이든 결과는 초안이며, 사람이 고친 뒤 반영해요. 사진 처리에 관한 자세한 내용은 <a href="docs/ai.md">AI 사용 범위</a>를 확인하세요.</blockquote>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/05-receipt-result.png" alt="분석 결과" width="280"></td>
<td valign="top">
<p><b>분석 결과 확인</b></p>
<ol><li><b>날짜·가게·전체 할인</b>: 영수증의 할인 줄(행사할인·쿠폰)을 모아 여기 넣어요. 품목 가격에 비례해 나눠져요.</li><li><b>품목</b>: 읽은 초안이에요. 잘못 읽은 이름(예: <code>양파 1.5 8</code> → <code>양파</code>)·가격을 고치고, 체크를 빼면 그 품목은 빠져요. <code>…</code>로 칸·분류를 바꿔요. 아래에 품목 합계와 영수증 합계가 같은지 보여 줘요.</li><li><b>맞아요, 반영</b>: 가계부와 냉장고에 저장. (그 아래 '식재료는 냉장고 칸에도 넣기'를 켜 두면 식재료가 바로 냉장고에 들어가요.)</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/06-receipt-applied.png" alt="반영 완료" width="280"></td>
<td valign="top">
<p><b>반영된 결과</b></p>
<ol><li><b>삼겹살</b>은 고기 칸에, </li><li><b>두부</b>는 두부·계란 칸에 이름으로 칸을 추측해 들어갔어요. 아래 알림에 가계부 7개·냉장고 6개(수세미는 생활용품이라 가계부에만) 결과가 나와요. 같은 재료를 또 사면 <code>2묶음</code>처럼 산 날별로 따로 세고, 먼저 산 것부터 써요.</li></ol>
</td>
</tr></table>

### 3. 식단 짜기

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/07-plan.png" alt="식단표" width="280"></td>
<td valign="top">
<p><b>식단표 탭</b></p>
<ol><li><b>오늘 칸</b>(가운데 초록). 왼쪽은 어제, 오른쪽은 내일이에요. ‹ › 로 날을 넘겨요.</li><li><b>지난 끼니</b>: <code>✓ 먹음</code>과 1인 가격이 붙어 있어요.</li><li><b>냉장고 미리보기</b>: 먼저 먹을 재료가 앞에 와요. 여기서 재료를 끼니로 끌어다 넣어요(아래 🖐).</li><li><b>다시 땡기나요?</b>: 예전에 먹은 메뉴 추천. 버튼이나 끌어다 놓기로 식단에 넣어요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/gifs/drag-item-to-meal.gif" alt="재료를 끼니에" width="280"></td>
<td valign="top">
<p><b>🖐 냉장고 재료를 끼니에 넣기</b></p>
<p></p>
<p>아래 냉장고 카드(바나나)를 <b>꾹 눌러</b> 끼니 칸에 놓으면 그 끼니 재료가 돼요. 재고는 아직 줄지 않고 <code>오늘 간식</code> 꼬리표만 붙어요.</p>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/gifs/drag-recipe-to-meal.gif" alt="추천 메뉴를 끼니에" width="280"></td>
<td valign="top">
<p><b>🖐 추천 메뉴를 식단에 넣기</b></p>
<p></p>
<p><b>다시 땡기나요?</b> 카드를 꾹 눌러 원하는 끼니(내일 아침)에 놓아요.</p>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/gifs/drag-meal-copy.gif" alt="끼니 복제" width="280"></td>
<td valign="top">
<p><b>🖐 끼니를 다른 날로 복제</b></p>
<p></p>
<p>이미 짠 끼니를 <b>꾹 눌러</b> 다른 날 칸에 놓으면 그대로 복제돼요. 한 솥 요리를 여러 끼니에 나눠 먹을 때 편해요.</p>
</td>
</tr></table>

### 4. 먹고 체크하기

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/08-meal-menu.png" alt="끼니 메뉴" width="280"></td>
<td valign="top">
<p><b>끼니 칸을 눌렀을 때</b></p>
<ol><li>누른 끼니.</li><li><b>먹음 · 복제 · 편집 · 삭제</b>.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/09-meal-detail.png" alt="끼니 상세" width="280"></td>
<td valign="top">
<p><b>편집(상세창)</b></p>
<ol><li><b>먹음</b>: 이걸 눌러야 재고에서 빠져요. 건너뜀·재료 수정도 여기서.</li><li><b>메뉴별 1인 가격</b>: 쓴 재료값 ÷ 먹은 사람 수로 자동 계산돼요.</li><li><b>쓸 재료</b>: <code>재료 보기</code>를 누르면 이 끼니에 들어가는 재료가 보여요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/10-meal-eaten.png" alt="먹음 처리" width="280"></td>
<td valign="top">
<p><b>먹음을 누른 뒤</b></p>
<ol><li>버튼이 <b>먹음 해제</b>로 바뀌어요. 잘못 눌렀으면 다시 누르면 돼요.</li><li>알림: 냉장고에서 재료 3개를 뺐다고 알려 줘요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/11-fridge-after.png" alt="먹은 뒤 냉장고" width="280"></td>
<td valign="top">
<p><b>먹은 뒤 냉장고</b></p>
<ol><li><b>요리 칸</b>: 된장찌개를 다 먹어서 비었어요.</li><li><b>양파</b>: 2개 → 1개로 줄었어요.</li><li><b>고기 칸</b>: 제육볶음에 쓴 돼지 앞다리살이 빠졌어요.</li></ol>
</td>
</tr></table>

### 5. 기록 보기

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/12-history.png" alt="지난 식단" width="280"></td>
<td valign="top">
<p><b>지난 식단 탭</b></p>
<ol><li><b>달력</b>: 날마다 먹은 끼니(점)와 하루 식비. 날을 누르면 그날 식단이 아래에 나와요.</li><li><b>요약</b>: 끼니 수와 식료품 값.</li><li><b>순위</b>: 자주 먹은 메뉴, 많이 쓴 재료, 자주 산 재료.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/13-ledger.png" alt="가계부" width="280"></td>
<td valign="top">
<p><b>가계부 탭</b></p>
<ol><li><b>이번달 숨쉬기 비용</b>: 식재료 + 생활용품 + 교통비.</li><li><b>비율 그래프</b>: 식재료·생활용품을 분류별로. 아래 버튼으로 목록을 봐요.</li><li><b>교통비</b>: 주유 기록과 평균 리터당 가격. <b>사진으로 추가</b>·<b>직접 추가</b>는 위쪽 버튼.</li></ol>
</td>
</tr></table>

### 6. 요리 만들기·레시피북·장바구니

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/14-cook-menu.png" alt="요리 버튼" width="280"></td>
<td valign="top">
<p><b>🍲 버튼</b></p>
<ol><li><b>새 요리 만들기 · 레시피북 · 장바구니</b>.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/gifs/drag-to-pot.gif" alt="솥에 담기" width="280"></td>
<td valign="top">
<p><b>🖐 재료를 솥에 담아 요리 만들기</b></p>
<p></p>
<p><code>새 요리 만들기</code>를 누르면 솥이 나와요. 재료를 <b>끌어서 솥에 놓거나</b> 눌러서 담고, <b>요리하기</b>를 누르면 요리 칸에 새 요리가 생겨요. 요리는 여러 끼니에 나눠 먹을 수 있어요.</p>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/15-recipe-book.png" alt="레시피북" width="280"></td>
<td valign="top">
<p><b>레시피북</b></p>
<ol><li><b>정렬</b>: 최근 추가 · 이름순 · 바로 가능.</li><li><b>지금 냉장고로</b>: <code>바로 가능</code>, <code>하나 부족</code>, <code>재료 부족</code>으로 표시돼요. 누르면 필수·선택 재료와 사진이 펼쳐져요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="docs/images/guide/16-shopping-list.png" alt="장바구니" width="280"></td>
<td valign="top">
<p><b>장바구니</b></p>
<ol><li>살 것을 적고 <b>추가</b>.</li><li>다 사면 <b>영수증 추가</b>로 바로 ② 영수증 찍기로 이어져요.</li></ol>
</td>
</tr></table>

## 🛠 개발 과정

아래 진행률은 [구글 시트](https://docs.google.com/spreadsheets/d/1r8RBJvEdbfDC4w6hNwSiXqFveHQJivf6P9-myf62BhA)의 일정·제출 작업 상태이며, 코드 기능의 구현률과는 다를 수 있습니다. 실제로 실행되는 기능은 [구현 현황](docs/current-status.md)을 확인하세요. GitHub Actions가 매일 차트를 갱신하고, 날짜별 결정은 [`docs/devlog/`](docs/devlog/)에 기록합니다.

<details>
<summary>개발 일정 차트 보기</summary>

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

</details>

<details>
<summary>폴더 구조</summary>

```
app/              앱 코드 (독립 실행 버전, v2/ 디자인 시안)
data/sample/      예시 데이터 (실제 생활 데이터는 올리지 않음)
docs/             역할·예시 데이터 설명, 계산 규칙, AI 사용 범위, 개발 기록, 화면 캡처
scripts/          일정 동기화 스크립트 (Python)
.github/          GitHub Actions 설정
```
</details>

> 저장소는 2026-11-23에 만들었습니다. 그 전 작업은 개발 기록을 바탕으로 해당 날짜에 복원한 커밋이며, 메시지 앞에 `[기록 복원]`이 붙어 있습니다.

## 🤖 AI 사용

| 어디에 | 무엇을 |
| --- | --- |
| 앱 안 | 영수증·주유 사진 읽기: 공개 버전은 Gemini Worker(주소를 비우거나 연결·서버 오류가 나면 기기 내 OCR로 재시도), 본 앱은 Claude. 재고·단가 계산은 AI 없이 앱이 함 |
| 개발 | Claude: 기획·코드·문서 / ChatGPT: 공식 문서 조사·일정 정리 / GitHub Copilot: PR 리뷰(예정) |

자세한 내용은 [AI 사용 범위](docs/ai.md)에 있습니다.

## 📚 참고 자료 · 라이선스

- [개발에 참고한 공식 문서 정리](docs/references/official-docs-gpt.md)
- 영수증 글자 인식: [Tesseract.js](https://github.com/naptha/tesseract.js)와 한국어 학습 데이터(둘 다 Apache License 2.0), jsDelivr CDN에서 불러옴
- 배너는 직접 만든 SVG이며, 글씨체 [Gaegu](https://fonts.google.com/specimen/Gaegu)·[Gamja Flower](https://fonts.google.com/specimen/Gamja+Flower)(SIL Open Font License)를 썼습니다.
- [MIT License](LICENSE) © 2026 khj1870-robotics
