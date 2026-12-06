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

아래 화면은 모두 [독립 실행 버전](https://khj1870-robotics.github.io/our-home-fridge/app/)을 예시 데이터로 연 그대로입니다(휴대폰 390×844 크기). 순서대로 따라 하면 **장보기 → 냉장고 → 식단 → 먹음 → 기록**이 한 바퀴 돕니다.

### ① 냉장고 한눈에 보기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="images/screens/01-fridge.png" alt="냉장고 탭" width="230"><br><sub><b>냉장고 탭</b><br>요리 → 채소 → 고기 → 두부·계란 순.<br>빨리 먹어야 하는 칸이 위에 있어요</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/02-item-bubble.png" alt="재료 말풍선" width="230"><br><sub><b>재료를 누르면</b><br>먼저 먹기·유통기한·다 씀·버리기.<br>연필을 누르면 상세 편집</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/11-fridge-after.png" alt="먹은 뒤 냉장고" width="230"><br><sub><b>먹고 나면 자동으로 빠짐</b><br>④에서 먹음 처리 후: 앞다리살·된장찌개가<br>빠지고 양파는 2개 → 1개</sub></td>
</tr>
</table>

- 재료 옆 **D-숫자**는 유통기한까지 남은 날입니다. 기한이 지나면 흐리게(D+1) 보입니다.
- **❗** 는 처리 1순위(먼저 먹기), **❄** 는 냉동, **오늘·내일** 꼬리표는 식단표에 '먹을 예정'으로 잡힌 재료입니다.
- 양을 세기 애매한 재료(우유·김치·소스)는 '양 안 셈'으로 두고, 다 먹었을 때만 끝 표시합니다.

### ② 장 보고 영수증 찍기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="images/screens/03-camera-menu.png" alt="카메라 버튼" width="230"><br><sub><b>📷 버튼</b><br>카메라로 찍기 또는 앨범에서 고르기</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/05-receipt-result.png" alt="분석 결과" width="230"><br><sub><b>분석하기 → 결과 확인</b><br>품목·가격·전체 할인을 고치거나<br>체크를 빼고, 식재료는 냉장고에도 넣기</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/06-receipt-applied.png" alt="반영 완료" width="230"><br><sub><b>맞아요, 반영</b><br>가계부에 3개, 냉장고에 두부·달걀 2개가<br>들어가고 장바구니의 같은 품목은 정리</sub></td>
</tr>
</table>

> 독립 실행 버전은 실제 AI 대신 예시 영수증 결과(두부 4,000 · 달걀 3,000 · 수세미 2,000원)를 돌려줍니다. 본 앱(Claude 아티팩트)에서는 Claude가 사진을 실제로 읽습니다.

### ③ 식단 짜기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="images/screens/07-plan.png" alt="식단표" width="230"><br><sub><b>식단표 탭</b><br>어제·오늘·내일을 한 화면에.<br>아래에는 먼저 먹을 재료와 메뉴 추천</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/08-meal-menu.png" alt="끼니 메뉴" width="230"><br><sub><b>끼니 칸을 누르면</b><br>먹음 · 복제 · 편집 · 삭제</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/09-meal-detail.png" alt="끼니 상세" width="230"><br><sub><b>편집(상세창)</b><br>메뉴별 인분과 1인 가격,<br>쓸 재료, 건너뜀·재료 수정</sub></td>
</tr>
</table>

- 빈 끼니 칸의 **+** 를 누르면 냉장고 재료를 골라 넣을 수 있습니다. 넣는 순간에는 재고가 줄지 않고 '먹을 예정' 표시만 붙습니다.
- 아래 **다시 땡기나요?** 카드는 예전에 먹은 메뉴를 다시 제안하고, 버튼 한 번으로 오늘 점심·내일 아침에 넣습니다.

### ④ 먹고 체크하기

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="images/screens/10-meal-eaten.png" alt="먹음 처리" width="230"><br><sub><b>먹음</b><br>"먹은 걸로 기록했어요 · 냉장고에서<br>3개 뺐어요"</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/12-history.png" alt="지난 식단" width="230"><br><sub><b>지난 식단 탭</b><br>달력에 하루 식비, 자주 먹은 메뉴·<br>쓴 재료·산 재료 순위</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/13-ledger.png" alt="가계부" width="230"><br><sub><b>가계부 탭</b><br>이번달 숨쉬기 비용, 식재료·생활용품<br>비율, 교통비(주유)</sub></td>
</tr>
</table>

- 먹음을 눌러야 재고에서 빠지고, 지난 식단과 1인 단가가 갱신됩니다. 잘못 눌렀으면 **먹음 해제**로 되돌립니다.
- 여러 끼니에 나눠 먹는 요리는 마지막 끼니까지 먹었을 때 실제 먹은 인분으로 단가를 다시 나눕니다.

### ⑤ 요리 만들기 · 레시피북 · 장바구니

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="images/screens/14-cook-menu.png" alt="요리 버튼" width="230"><br><sub><b>🍲 버튼</b><br>새 요리 만들기 · 레시피북 · 장바구니</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/17-cook-pot.png" alt="요리 솥" width="230"><br><sub><b>새 요리 만들기</b><br>냉장고 재료를 눌러 솥에 담고<br>요리하기 → 요리 칸에 새 요리</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/15-recipe-book.png" alt="레시피북" width="230"><br><sub><b>레시피북</b><br>필수·선택 재료로 저장.<br>지금 냉장고로 바로 가능한지 표시</sub></td>
</tr>
</table>

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="images/screens/16-shopping-list.png" alt="장바구니" width="230"><br><sub><b>장바구니</b><br>살 것을 적고, 다 사면 영수증 추가로<br>바로 ②번 흐름으로</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/04-receipt-photo.png" alt="사진 분석 창" width="230"><br><sub><b>사진 분석 창</b><br>사진은 여러 장 넣을 수 있어요</sub></td>
<td align="center" valign="top" width="33%"><img src="images/screens/18-design-v2.png" alt="디자인 버전2" width="230"><br><sub><b>디자인 버전2 (시안)</b><br>아래 탭바·병아리 버튼·소진 미션 메모.<br>기능 연결 전</sub></td>
</tr>
</table>
