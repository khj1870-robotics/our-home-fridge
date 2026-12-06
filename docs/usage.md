# 📱 사용 설명서

[← README로 돌아가기](../README.md)

- [사람이 할 일, 비서가 할 일](#-사람이-할-일--비서가-할-일)
- [예시 데이터](#예시테스트-데이터)
- [화면으로 보는 사용 흐름](#화면으로-보는-사용-흐름)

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

## 예시(테스트) 데이터

독립 실행 버전을 처음 열면 예시 데이터가 자동으로 들어 있습니다. 날짜는 **여는 날 기준**으로 계산되어, 언제 열어도 유통기한 신호등과 식단표가 살아 있습니다. 모든 품목·가격·메뉴는 가상 데이터입니다.

| 칸 | 들어 있는 것 |
| --- | --- |
| 🥬 냉장고 | 재료 23개. 오늘이 기한인 돼지 앞다리살, 기한이 지난 두부, 처리 1순위(❗) 청경채, 냉동 닭가슴살, 소분·상비 재료. 산 재료는 모두 영수증 품목과 연결되어 있어 남은 양만큼의 값이 자동으로 계산됨 |
| 📝 식단표 | 지난 3일 동안 먹은 끼니 6개(외식 치킨·도시락 포함, 실제로 먹음 처리해서 재고가 줄어 있음), 오늘 아침·저녁, 내일 점심, 모레 저녁 계획 |
| 💰 가계부 | 영수증 5장 15건(온라인 장보기의 배송비 3,000원·쿠폰 할인 1,000원을 품목별로 나눔), 주유 1건 |
| 📖 레시피북·🛒 장바구니 | 레시피 9개, 장 볼 것 3개 |

- 처음 상태로 되돌리기: 주소 끝에 `?reset`을 붙여 엽니다. → `…/our-home-fridge/app/?reset`
- 빈 냉장고로 시작하기: 주소 끝에 `?empty`를 붙여 엽니다. → `…/our-home-fridge/app/?empty`
- 예시 데이터 내용은 [`app/demo-data.js`](../app/demo-data.js)에 있습니다.


## 화면으로 보는 사용 흐름

모든 화면은 [독립 실행 버전](https://khj1870-robotics.github.io/our-home-fridge/app/)을 예시 데이터로 연 그대로입니다. **빨간 번호**가 설명 번호와 짝입니다. 🖐 표시는 꾹 눌러 끌어다 놓는(드래그 앤 드롭) 동작이고, 빨간 동그라미가 손가락 위치입니다.

순서: [1. 냉장고](#1-냉장고-보기) → [2. 영수증](#2-장-보고-영수증-찍기) → [3. 식단](#3-식단-짜기) → [4. 먹음](#4-먹고-체크하기) → [5. 기록](#5-기록-보기) → [6. 요리·레시피](#6-요리레시피북장바구니)

### 1. 냉장고 보기

<table><tr>
<td width="300" valign="top"><img src="images/guide/01-fridge.png" alt="냉장고 탭" width="280"></td>
<td valign="top">
<p><b>냉장고 탭</b></p>
<ol><li><b>칸</b>: 빨리 먹어야 하는 순서(요리 → 채소 → 고기 → 두부·계란 …)로 쌓여 있어요. <b>+</b> 로 재료를 직접 넣어요.</li><li><b>❗ 처리 1순위</b>: 먼저 먹기로 표시한 재료는 칸 맨 앞에 와요. <code>D-1</code>은 유통기한까지 남은 날, <code>내일</code>은 식단에 잡힌 날이에요.</li><li><b>오늘이 기한</b>(<code>D-day</code>)인 재료. <code>오늘</code> 꼬리표는 오늘 식단에 쓰기로 한 표시예요.</li><li><b>❄ 냉동</b>: 냉동 재료는 하늘색으로 보여요.</li><li><b>아래 두 버튼</b>: 🍲 요리 만들기·레시피북·장바구니, 📷 영수증 찍기.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/02-item-bubble.png" alt="재료 말풍선" width="280"></td>
<td valign="top">
<p><b>재료를 눌렀을 때</b></p>
<ol><li>재료를 한 번 누르면 말풍선이 떠요.</li><li><b>먼저 먹기 · 유통기한 · 다 씀 · 버리기</b>. 버리면 '버린 돈'으로 따로 기록돼요.</li><li><b>연필</b>: 이름, 양, 칸, 가격 등 자세히 고치기.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/gifs/drag-fridge-move.gif" alt="재료 칸 옮기기" width="280"></td>
<td valign="top">
<p><b>🖐 재료를 다른 칸으로 옮기기</b></p>
<p></p>
<p>재료를 <b>꾹 누르면</b> 들어 올려지고, 옮길 칸이 초록 테두리로 표시돼요. 놓으면 그 칸으로 옮겨져요. (예: 그릭요거트를 간식 칸으로)</p>
</td>
</tr></table>

### 2. 장 보고 영수증 찍기

<table><tr>
<td width="300" valign="top"><img src="images/guide/03-camera-menu.png" alt="카메라 버튼" width="280"></td>
<td valign="top">
<p><b>📷 버튼</b></p>
<ol><li><b>카메라로 찍기</b> 또는 <b>앨범에서 고르기</b>. 영수증·주문내역 캡처·주유 영수증을 여러 장 한 번에 넣을 수 있어요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/04-receipt-photo.png" alt="사진 분석 창" width="280"></td>
<td valign="top">
<p><b>사진 분석 창</b></p>
<ol><li>넣은 사진. ×로 뺄 수 있어요.</li><li><b>분석하기</b>를 누르면 품목·가격 초안이 나와요.</li></ol>
<blockquote>독립 실행 버전은 실제 AI 대신 예시 영수증(두부·달걀·수세미, 9,000원) 결과를 보여 줘요.</blockquote>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/05-receipt-result.png" alt="분석 결과" width="280"></td>
<td valign="top">
<p><b>분석 결과 확인</b></p>
<ol><li><b>날짜·가게·전체 할인</b>: 쿠폰 할인은 여기 적으면 품목 가격에 비례해 나눠져요.</li><li><b>품목</b>: 이름·가격을 고치고, 체크를 빼면 그 품목은 빠져요. <code>…</code>로 칸·분류를 바꿔요.</li><li><b>식재료는 냉장고 칸에도 넣기</b>: 켜 두면 식재료가 바로 냉장고에 들어가요.</li><li><b>맞아요, 반영</b>: 가계부와 냉장고에 저장.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/06-receipt-applied.png" alt="반영 완료" width="280"></td>
<td valign="top">
<p><b>반영된 결과</b></p>
<ol><li><b>두부</b>가 새로 들어왔어요. 같은 재료를 또 사면 <code>2묶음</code>처럼 산 날별로 따로 세고, 먼저 산 것부터 써요.</li><li><b>달걀</b>도 <code>2묶음</code>. 아래 알림에 가계부 3개·냉장고 2개·장바구니 정리 결과가 나와요.</li></ol>
</td>
</tr></table>

### 3. 식단 짜기

<table><tr>
<td width="300" valign="top"><img src="images/guide/07-plan.png" alt="식단표" width="280"></td>
<td valign="top">
<p><b>식단표 탭</b></p>
<ol><li><b>오늘 칸</b>(가운데 초록). 왼쪽은 어제, 오른쪽은 내일이에요. ‹ › 로 날을 넘겨요.</li><li><b>지난 끼니</b>: <code>✓ 먹음</code>과 1인 가격이 붙어 있어요.</li><li><b>냉장고 미리보기</b>: 먼저 먹을 재료가 앞에 와요. 여기서 재료를 끼니로 끌어다 넣어요(아래 🖐).</li><li><b>다시 땡기나요?</b>: 예전에 먹은 메뉴 추천. 버튼이나 끌어다 놓기로 식단에 넣어요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/gifs/drag-item-to-meal.gif" alt="재료를 끼니에" width="280"></td>
<td valign="top">
<p><b>🖐 냉장고 재료를 끼니에 넣기</b></p>
<p></p>
<p>아래 냉장고 카드(바나나)를 <b>꾹 눌러</b> 끼니 칸에 놓으면 그 끼니 재료가 돼요. 재고는 아직 줄지 않고 <code>오늘 간식</code> 꼬리표만 붙어요.</p>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/gifs/drag-recipe-to-meal.gif" alt="추천 메뉴를 끼니에" width="280"></td>
<td valign="top">
<p><b>🖐 추천 메뉴를 식단에 넣기</b></p>
<p></p>
<p><b>다시 땡기나요?</b> 카드를 꾹 눌러 원하는 끼니(내일 아침)에 놓아요.</p>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/gifs/drag-meal-copy.gif" alt="끼니 복제" width="280"></td>
<td valign="top">
<p><b>🖐 끼니를 다른 날로 복제</b></p>
<p></p>
<p>이미 짠 끼니를 <b>꾹 눌러</b> 다른 날 칸에 놓으면 그대로 복제돼요. 한 솥 요리를 여러 끼니에 나눠 먹을 때 편해요.</p>
</td>
</tr></table>

### 4. 먹고 체크하기

<table><tr>
<td width="300" valign="top"><img src="images/guide/08-meal-menu.png" alt="끼니 메뉴" width="280"></td>
<td valign="top">
<p><b>끼니 칸을 눌렀을 때</b></p>
<ol><li>누른 끼니.</li><li><b>먹음 · 복제 · 편집 · 삭제</b>.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/09-meal-detail.png" alt="끼니 상세" width="280"></td>
<td valign="top">
<p><b>편집(상세창)</b></p>
<ol><li><b>먹음</b>: 이걸 눌러야 재고에서 빠져요. 건너뜀·재료 수정도 여기서.</li><li><b>메뉴별 1인 가격</b>: 쓴 재료값 ÷ 먹은 사람 수로 자동 계산돼요.</li><li><b>쓸 재료</b>: <code>재료 보기</code>를 누르면 이 끼니에 들어가는 재료가 보여요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/10-meal-eaten.png" alt="먹음 처리" width="280"></td>
<td valign="top">
<p><b>먹음을 누른 뒤</b></p>
<ol><li>버튼이 <b>먹음 해제</b>로 바뀌어요. 잘못 눌렀으면 다시 누르면 돼요.</li><li>알림: 냉장고에서 재료 3개를 뺐다고 알려 줘요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/11-fridge-after.png" alt="먹은 뒤 냉장고" width="280"></td>
<td valign="top">
<p><b>먹은 뒤 냉장고</b></p>
<ol><li><b>요리 칸</b>: 된장찌개를 다 먹어서 비었어요.</li><li><b>양파</b>: 2개 → 1개로 줄었어요.</li><li><b>고기 칸</b>: 제육볶음에 쓴 돼지 앞다리살이 빠졌어요.</li></ol>
</td>
</tr></table>

### 5. 기록 보기

<table><tr>
<td width="300" valign="top"><img src="images/guide/12-history.png" alt="지난 식단" width="280"></td>
<td valign="top">
<p><b>지난 식단 탭</b></p>
<ol><li><b>달력</b>: 날마다 먹은 끼니(점)와 하루 식비. 날을 누르면 그날 식단이 아래에 나와요.</li><li><b>요약</b>: 끼니 수와 식료품 값.</li><li><b>순위</b>: 자주 먹은 메뉴, 많이 쓴 재료, 자주 산 재료.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/13-ledger.png" alt="가계부" width="280"></td>
<td valign="top">
<p><b>가계부 탭</b></p>
<ol><li><b>이번달 숨쉬기 비용</b>: 식재료 + 생활용품 + 교통비.</li><li><b>비율 그래프</b>: 식재료·생활용품을 분류별로. 아래 버튼으로 목록을 봐요.</li><li><b>교통비</b>: 주유 기록과 평균 리터당 가격. <b>사진으로 추가</b>·<b>직접 추가</b>는 위쪽 버튼.</li></ol>
</td>
</tr></table>

### ⑥ 요리 만들기·레시피북·장바구니

<table><tr>
<td width="300" valign="top"><img src="images/guide/14-cook-menu.png" alt="요리 버튼" width="280"></td>
<td valign="top">
<p><b>🍲 버튼</b></p>
<ol><li><b>새 요리 만들기 · 레시피북 · 장바구니</b>.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/gifs/drag-to-pot.gif" alt="솥에 담기" width="280"></td>
<td valign="top">
<p><b>🖐 재료를 솥에 담아 요리 만들기</b></p>
<p></p>
<p><code>새 요리 만들기</code>를 누르면 솥이 나와요. 재료를 <b>끌어서 솥에 놓거나</b> 눌러서 담고, <b>요리하기</b>를 누르면 요리 칸에 새 요리가 생겨요. 요리는 여러 끼니에 나눠 먹을 수 있어요.</p>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/15-recipe-book.png" alt="레시피북" width="280"></td>
<td valign="top">
<p><b>레시피북</b></p>
<ol><li><b>정렬</b>: 최근 추가 · 이름순 · 바로 가능.</li><li><b>지금 냉장고로</b>: <code>바로 가능</code>, <code>하나 부족</code>, <code>재료 부족</code>으로 표시돼요. 누르면 필수·선택 재료와 사진이 펼쳐져요.</li></ol>
</td>
</tr></table>

<table><tr>
<td width="300" valign="top"><img src="images/guide/16-shopping-list.png" alt="장바구니" width="280"></td>
<td valign="top">
<p><b>장바구니</b></p>
<ol><li>살 것을 적고 <b>추가</b>.</li><li>다 사면 <b>영수증 추가</b>로 바로 ② 영수증 찍기로 이어져요.</li></ol>
</td>
</tr></table>

