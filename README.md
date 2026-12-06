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

데모 화면은 현재 [`app/demo-data.js`](app/demo-data.js)의 가상 데이터로 새로 캡처했습니다. 날짜는 캡처 당시 예시이며, 앱 안의 데이터 날짜는 데모를 여는 날을 기준으로 바뀝니다. 처음부터 둘러보려면 [데모 열기](https://khj1870-robotics.github.io/our-home-fridge/app/)를 누르고, 저장된 변경은 화면의 **데모 초기화** 버튼으로 샘플 상태로 되돌릴 수 있습니다.

사용 흐름: 영수증 촬영 → 분석 결과 확인·저장 → 냉장고 재고 확인 → 식단 계획 → 먹음 처리 → 지난 식단·가계부 확인

### 1. 영수증 사진 찍기

<p align="center"><img src="docs/images/demo/01-receipt-start.png" alt="데모의 영수증 사진 입력 메뉴" width="320"></p>

냉장고 화면의 카메라 버튼을 누르고 **카메라로 찍기** 또는 **앨범에서 고르기**를 선택합니다. 한 번에 최대 4장까지 추가할 수 있어요. 사진 분석 시험에는 저장소의 [가상 영수증 예시 1](data/sample/receipt-photo-1.jpg)이나 [예시 2](data/sample/receipt-photo-2.jpg)를 사용할 수 있습니다. 이 사진들은 아래 데모 재고와 별도의 OCR 테스트용입니다.

### 2. 분석 결과 확인하고 저장하기

분석 결과는 저장 전 초안으로 표시됩니다. 날짜·가게·품목명·수량·가격·할인 등을 직접 확인하고 잘못 읽힌 값을 고친 뒤 **맞아요, 반영**을 누르세요. 확정한 구매 내역은 가계부에 기록되고, 식재료는 선택한 설정에 따라 냉장고 재고에 추가됩니다. 사진 전송과 기기 내 OCR 범위는 [AI 사용 범위](docs/ai.md)를 참고하세요.

데모에는 기능 확인용 가상 영수증 1장과 품목 9개가 이미 등록되어 있습니다. 저장된 구매 내역은 가계부에서 확인할 수 있습니다.

<p align="center"><img src="docs/images/demo/02-ledger.png" alt="데모 영수증의 구매 내역과 가계부" width="320"></p>

### 3. 냉장고 재고 확인하기

<p align="center"><img src="docs/images/demo/03-fridge.png" alt="현재 데모 재료와 완성 요리" width="320"></p>

데모에는 두부·달걀·대파·양파·애호박·버섯·김치·닭가슴살·쌀과 완성 요리 2개가 들어 있습니다. 버섯두부찌개와 닭가슴살애호박볶음은 각각 2인분이며, 식단에 넣는 것만으로는 원재료가 줄지 않습니다. 재료를 눌러 양이나 보관 정보를 확인·수정할 수도 있어요.

### 4. 식단 계획하기

<p align="center"><img src="docs/images/demo/04-plan.png" alt="데모 재고와 내일 예정 메뉴가 보이는 식단표" width="320"></p>

**식단표** 탭에서 끼니 칸을 눌러 메뉴를 추가하거나 냉장고 재료·완성 요리를 끌어다 놓으세요. 데모에는 내일 저녁 두부계란덮밥이 예정되어 있고, 완성 요리도 식단에 넣어 볼 수 있습니다. 계획을 수정해도 먹음 처리 전에는 재고가 차감되지 않습니다.

### 5. 먹음 처리하기

식사를 마친 뒤 해당 끼니를 열어 **먹음**을 누릅니다. 연결된 재료의 지정량과 요리 재료가 이때 반영되며, 잘못 체크했다면 **먹음 해제**로 취소할 수 있습니다. 취소하면 차감도 복구됩니다.

### 6. 지난 식단과 지출 확인하기

<p align="center"><img src="docs/images/demo/05-history.png" alt="최근 먹은 세 끼와 지난 식단 기록" width="320"></p>

**지난 식단** 탭에서는 날짜별 메뉴와 자주 먹은 메뉴를 확인하고, **가계부** 탭에서는 영수증 지출과 분류별 합계를 볼 수 있습니다. 데모에는 3일 전부터 어제까지의 저녁 메뉴 3개가 가상 기록으로 저장되어 있습니다.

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
- 배너는 직접 만든 SVG이며, 글씨체 [Gaegu](https://fonts.google.com/specimen/Gaegu)·[Gamja Flower](https://fonts.google.com/specimen/Gamja+Flower)·[Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR)을 쓴 글자만 담아 넣었습니다. 앱 글씨체는 [Jua](https://fonts.google.com/specimen/Jua)·Noto Sans KR입니다. (모두 SIL Open Font License)
- [MIT License](LICENSE) © 2026 khj1870-robotics
