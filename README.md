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

[▶ 바로 써보기](https://khj1870-robotics.github.io/our-home-fridge/) · [사용 설명서](docs/usage.md) · [계산 규칙](docs/calculation.md) · [개발 기록](docs/devlog/)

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

<table>
<tr>
<td align="center" width="33%"><img src="docs/images/screens/01-fridge.png" alt="🥬 냉장고" width="200"><br><b>🥬 냉장고</b><br><sub>유통기한 신호등, 먼저 먹을 재료, 냉동 표시</sub></td>
<td align="center" width="33%"><img src="docs/images/screens/05-receipt-result.png" alt="📷 영수증 자동 입력" width="200"><br><b>📷 영수증 자동 입력</b><br><sub>찍으면 품목·가격 초안, 확정하면 재고·가계부에</sub></td>
<td align="center" width="33%"><img src="docs/images/screens/07-plan.png" alt="🍽️ 식단표" width="200"><br><b>🍽️ 식단표</b><br><sub>어제·오늘·내일 끼니, 먹음 체크로 재고 차감</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="docs/images/screens/13-ledger.png" alt="💸 숨쉬기 비용" width="200"><br><b>💸 숨쉬기 비용</b><br><sub>식재료·생활용품·교통비를 한 달 단위로</sub></td>
<td align="center" width="33%"><img src="docs/images/screens/12-history.png" alt="📅 지난 식단" width="200"><br><b>📅 지난 식단</b><br><sub>하루 식비, 자주 먹은 메뉴와 재료</sub></td>
<td align="center" width="33%"><img src="docs/images/screens/15-recipe-book.png" alt="📖 레시피북" width="200"><br><b>📖 레시피북</b><br><sub>해 먹던 요리 저장, 지금 재료로 가능한지 표시</sub></td>
</tr>
</table>

화면별 사용 순서는 [사용 설명서](docs/usage.md)에 번호 표시한 캡처와 끌어다 놓기 동작 GIF로 정리했습니다.

## 🚀 바로 써보기

**https://khj1870-robotics.github.io/our-home-fridge/** — 설치·로그인 없이 휴대폰 브라우저로 엽니다.

- 처음 열면 예시 데이터(재료 23개, 끼니 10개, 영수증 5장)가 들어 있습니다. 모두 가상 데이터입니다.
- 데이터는 그 기기의 브라우저(IndexedDB)에만 저장됩니다.
- 주소 끝에 `?reset`을 붙이면 처음 상태로, `?empty`를 붙이면 빈 냉장고로 시작합니다.
- 📷 영수증 인식은 실제 AI 대신 [예시 영수증](data/sample/README.md) 결과를 보여 줍니다.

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
| [독립 실행 버전](https://khj1870-robotics.github.io/our-home-fridge/app/) (`app/`) | 기능 시연 | 브라우저(IndexedDB) | 예시 결과 |
| [디자인 버전2](https://khj1870-robotics.github.io/our-home-fridge/app/v2/) (`app/v2/`) | 새 디자인 시안 | 글씨 크기만 | 없음 |
| 본 앱 (Claude 아티팩트) | 실제 사용 | Claude 저장소 | Claude AI |

독립 실행 버전은 본 앱 코드에 [`app/standalone.js`](app/standalone.js) 어댑터만 더한 것입니다. 디자인 버전2에 기능을 옮기는 것이 다음 작업입니다.
</details>

## 🛠 개발 과정

일정은 [구글 시트](https://docs.google.com/spreadsheets/d/1r8RBJvEdbfDC4w6hNwSiXqFveHQJivf6P9-myf62BhA)에서 관리하고, GitHub Actions가 매일 아래 진행률과 차트를 갱신합니다. 날짜별로 한 일과 결정은 [`docs/devlog/`](docs/devlog/)에 있습니다.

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
docs/             사용 설명서, 계산 규칙, AI 사용 범위, 개발 기록, 화면 캡처
scripts/          일정 동기화 스크립트 (Python)
.github/          GitHub Actions 설정
```
</details>

> 저장소는 2026-11-23에 만들었습니다. 그 전 작업은 개발 기록을 바탕으로 해당 날짜에 복원한 커밋이며, 메시지 앞에 `[기록 복원]`이 붙어 있습니다.

## 🤖 AI 사용

| 어디에 | 무엇을 |
| --- | --- |
| 앱 안 | 영수증 사진 읽기 (본 앱에서만). 재고·단가 계산은 AI 없이 앱이 함 |
| 개발 | Claude: 기획·코드·문서 / ChatGPT: 공식 문서 조사·일정 정리 / GitHub Copilot: PR 리뷰(예정) |

자세한 내용은 [AI 사용 범위](docs/ai.md)에 있습니다.

## 📚 참고 자료 · 라이선스

- [개발에 참고한 공식 문서 정리](docs/references/official-docs-gpt.md)
- 배너는 직접 만든 SVG이며, 글씨체 [Gaegu](https://fonts.google.com/specimen/Gaegu)·[Gamja Flower](https://fonts.google.com/specimen/Gamja+Flower)(SIL Open Font License)를 썼습니다.
- [MIT License](LICENSE) © 2026 khj1870-robotics
