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

[▶ 데모](https://khj1870-robotics.github.io/our-home-fridge/app/) · [▶ 개인용](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal) · [🎨 디자인 v2](https://khj1870-robotics.github.io/our-home-fridge/app/v2/) · [데모 5분 체험](#-데모-5분-체험) · [기능별 사용법](#-기능별-사용법) · [구현 현황](docs/current-status.md) · [AI 사용 범위](docs/ai.md)

</div>

> [!NOTE]
> **제출 기한(2026-12-06) 이후 변경 안내**
> - 개인정보를 가린 실제 영수증 10장을 데모에서 시험할 수 있게 했습니다.
> - 영수증 인식 Worker의 Gemini 응답 스키마를 수정하고, 실패 원인·Cloudflare 처리 위치를 확인하는 비민감 진단 로그를 추가했습니다. Worker 배치에는 `gcp:asia-east1` 힌트를 설정했습니다. 실제 처리 위치와 Gemini 지역 판정은 요청별로 달라질 수 있습니다.
> - README 사용 안내를 갱신하고 디자인 v2 시안을 추가로 소개합니다.
>
> 냉장고·식단·가계부의 계산 규칙은 바꾸지 않았습니다. AI 사진 분석은 Gemini 응답이 연결·서버 오류 등으로 실패할 때 기기 내 OCR로 대체될 수 있으며, 분석 성공이나 배포 상태를 보장하지는 않습니다.
>
> 기한까지의 마지막 상태는 커밋 [`554f51f`](https://github.com/khj1870-robotics/our-home-fridge/tree/554f51f), 이후 바뀐 내용 전체는 [비교 화면](https://github.com/khj1870-robotics/our-home-fridge/compare/554f51f...main)에서 볼 수 있습니다.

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
| 📷 [영수증 자동 입력](#-기능별-사용법) | 사진을 찍으면 품목·가격 초안, 확정하면 재고·가계부에 반영 |
| 🥬 [냉장고](#-기능별-사용법) | 칸별 재고, 유통기한, 먼저 먹을 재료, 냉동 표시 |
| 🍲 [요리 만들기](#-기능별-사용법) | 재료를 솥에 담아 요리로 만들고 여러 끼니에 나눠 먹기 |
| 🍽️ [식단·먹음 체크](#-기능별-사용법) | 끌어다 놓아 식단을 짜고, 먹음 체크로 재고 차감·1인 단가 계산 |
| 💸 [지난 식단·가계부](#-기능별-사용법) | 하루 식비, 외식 대비 아낀 돈, 식재료·생활용품·교통비 |
| 📖 레시피북·장바구니 | 요리를 레시피로 저장하고 필요한 재료를 장보기 목록으로 관리 |
| ⚙️ 설정 | 식구·끼니 종류·글씨 크기와 선택 기능을 조정 |

---

## 🚀 데모 5분 체험

설치·로그인 없이 바로 됩니다. **휴대폰 브라우저를 권장**하고, PC 브라우저에서도 열립니다. 데이터는 그 브라우저에만 저장되고 다른 사람에게 보이지 않습니다.

**예시 영수증으로 분석해 보기**

<p align="center"><img src="docs/images/gifs/receipt.gif" alt="데모에서 예시 영수증을 고르고 분석해 냉장고에 반영하는 장면" width="280"></p>

**1. 데모 열기**
- [데모 주소](https://khj1870-robotics.github.io/our-home-fridge/app/)를 엽니다.
- 가상의 재료·요리·영수증이 미리 들어 있습니다. 위쪽 탭은 **냉장고 · 식단표 · 지난 식단 · 가계부** 네 개입니다.

**2. 영수증 넣기 (AI 분석)**
1. **냉장고** 탭 오른쪽 아래의 노란 📷 버튼을 누릅니다.
2. 메뉴 세 개가 나옵니다: **직접 촬영하기 · 앨범에서 고르기 · 예시 영수증 써 보기**
3. 영수증이 없다면 **예시 영수증 써 보기**를 누르고 하나를 고릅니다. (처음이라면 맨 앞의 **롯데슈퍼**를 추천합니다)
4. 사진 분석 창이 열리면 **분석하기**를 누르고 잠시 기다립니다.
5. 가게·날짜·품목·가격 초안이 나옵니다. 틀린 칸이 있으면 눌러서 고칩니다.
6. **맞아요, 반영**을 누릅니다. 이 버튼을 누르기 전에는 아무것도 저장되지 않습니다.

**3. 결과 확인**
- **냉장고** 탭: 방금 산 식재료가 칸별로 들어와 있습니다. 재료를 누르면 먼저 먹기·유통기한·다 씀·버리기를 고를 수 있습니다.
- **가계부** 탭: 이번 달 지출에 영수증 금액이 더해져 있습니다.

**4. 요리하고 먹기**
1. **냉장고** 탭 오른쪽 아래의 🍲 버튼 → **새 요리 만들기**를 누릅니다.
2. 재료를 눌러 솥에 담고 **요리하기** → 이름과 인분을 정해 저장합니다.
3. **식단표** 탭에서 아래 요리 카드를 원하는 끼니 칸으로 끌어 넣습니다.
4. 그 끼니를 눌러 **먹음**을 고르면 재고가 줄고 1인 단가가 계산됩니다. 결과는 **지난 식단** 탭에서 봅니다.

**5. 처음 상태로 되돌리기**
- 냉장고 탭 위쪽의 **데모 초기화**를 누르면 처음 예시 데이터로 돌아갑니다.

> 분석이 안 될 때: "잠시 뒤에 다시 해 주세요"가 뜨면 1분쯤 기다렸다가 다시 누릅니다([사용 제한](#사용-제한) 참고). 연결·서버·지역 오류는 기기 내 글자 인식(OCR)으로 자동 전환될 수 있고, 이때 정확도가 떨어질 수 있습니다. 앱의 1분 자동 타임아웃으로 OCR에 넘어가는 동작은 없습니다.

<details>
<summary>개인용 버전 · 주소 옵션 · 내 컴퓨터에서 실행 · 버전 구분</summary>

**개인용**: [개인용 주소](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal)는 빈 냉장고로 시작하고, 데모와 저장소가 따로입니다. 예시 영수증 버튼은 데모에만 있습니다.

**주소 옵션**: 데모 되돌리기 `?reset`, 데모 비우기 `?empty`, 개인용 비우기 `?mode=personal&reset`

**내 컴퓨터에서 실행** (최신 브라우저, Python 3)

```bash
git clone https://github.com/khj1870-robotics/our-home-fridge.git
cd our-home-fridge
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/app/ 열기
```

**버전 구분**

| 버전 | 용도 | 저장 | 영수증 인식 |
| --- | --- | --- | --- |
| [데모](https://khj1870-robotics.github.io/our-home-fridge/app/) · [개인용](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal) (`app/`) | 시연 · 직접 사용 | 브라우저(IndexedDB) | Gemini Worker, 실패하면 기기 안 OCR |
| [디자인 버전2](https://khj1870-robotics.github.io/our-home-fridge/app/v2/) (`app/v2/`) | 화면 미리보기용 프로토타입 | 메모리만 사용, 새로고침하면 초기화 | 실제 AI 연결 없음 |
| 본 앱 (Claude 아티팩트) | 실제 사용 | Claude 저장소 | Claude |
</details>

## 🎨 디자인 버전 2 미리보기

[디자인 v2 열기](https://khj1870-robotics.github.io/our-home-fridge/app/v2/) · [디자인 변경 기록](docs/devlog/2026-10-24-redesign-v2.md)

병아리 메뉴와 하단 탭을 중심으로 냉장고·식단표·지난 식단·가계부 화면을 다시 구성한 모바일 우선 시안입니다. 설정에서 샘플 데이터를 켜 화면을 둘러볼 수 있습니다.

<p align="center"><a href="https://khj1870-robotics.github.io/our-home-fridge/app/v2/"><img src="docs/images/design-v2.png" alt="디자인 버전 2의 병아리 테마 냉장고 화면 미리보기" width="280"></a></p>

> **시안 안내:** v2는 화면 디자인을 살펴보는 프로토타입입니다. 데이터 저장, Gemini 영수증 분석, 현재 앱의 실제 동작은 연결되어 있지 않습니다. 입력한 내용은 새로고침하면 사라집니다. 실제로 사용할 수 있는 버전은 [데모](https://khj1870-robotics.github.io/our-home-fridge/app/)와 [개인용](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal)입니다.


## 📱 기능별 사용법

개인용 버전은 빈 냉장고에서 시작하며, 각 칸의 <b>＋</b>로 재료를 직접 넣을 수 있습니다. 영수증 사진도 추가할 수 있지만, **예시 영수증 써 보기**는 데모에서만 쓸 수 있습니다. 아래 GIF는 기능 동작을 보여 주는 데모 화면입니다.

<table>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/receipt.gif" alt="영수증 사진을 골라 분석하고 고친 뒤 반영하는 장면" width="280"></td>
<td valign="top">
<h3>1. 영수증 찍기</h3>
<p>📷 버튼으로 사진을 찍거나 고르고(데모에서는 <b>예시 영수증 써 보기</b>도 있어요) <b>분석하기</b>를 누르면 가게·날짜·품목·가격·할인을 읽어 초안을 채워요.</p><p>잘못 읽은 칸을 고치고 <b>맞아요, 반영</b>을 누르면 가계부와 냉장고에 들어가요.</p>
</td>
</tr>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/fridge.gif" alt="재료를 눌러 먼저 먹기로 표시하고 다른 칸으로 옮기는 장면" width="280"></td>
<td valign="top">
<h3>2. 냉장고 보기</h3>
<p>재료를 누르면 <b>먼저 먹기 · 유통기한 · 다 씀 · 버리기</b>가 떠요.</p><p>꾹 눌러 끌면 다른 칸으로 옮길 수 있어요.</p>
</td>
</tr>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/cook.gif" alt="재료를 솥에 담고 뚜껑을 닫아 새 요리를 저장하는 장면" width="280"></td>
<td valign="top">
<h3>3. 요리 만들기</h3>
<p>🍲 버튼 → <b>새 요리 만들기</b>. 재료를 눌러 담거나 솥으로 끌어 넣고 <b>요리하기</b>를 누르면 뚜껑이 닫혀요.</p><p>이름과 인분을 정해 저장하면 요리 칸에 새 요리가 생겨요.</p>
</td>
</tr>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/plan.gif" alt="요리 카드를 오늘 저녁 칸으로 끌어 넣는 장면" width="280"></td>
<td valign="top">
<h3>4. 식단 짜기</h3>
<p>식단표 아래의 요리·재료 카드를 끼니 칸으로 끌어 넣어요.</p><p>넣기만 해서는 재고가 줄지 않고 <code>먹을 예정</code> 표시만 붙어요.</p>
</td>
</tr>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/eat.gif" alt="끼니를 먹음 처리하고 냉장고에서 재료가 빠진 것을 보는 장면" width="280"></td>
<td valign="top">
<h3>5. 먹고 체크하기</h3>
<p>먹은 끼니를 눌러 <b>먹음</b>. 이때 재고가 줄고 1인 단가가 계산돼요.</p><p>잘못 눌렀으면 <b>먹음 해제</b>로 되돌려요.</p>
</td>
</tr>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/history.gif" alt="지난 식단 달력과 자주 먹은 메뉴를 보는 장면" width="280"></td>
<td valign="top">
<h3>6. 지난 식단</h3>
<p>날마다 먹은 끼니와 식비, 외식 대비 아낀 돈을 보여 줘요.</p><p>자주 먹은 메뉴 · 쓴 재료 · 산 재료 순위도 볼 수 있어요.</p>
</td>
</tr>
<tr>
<td width="300" align="center"><img src="docs/images/gifs/ledger.gif" alt="가계부에서 식재료와 생활용품 지출을 나눠 보는 장면" width="280"></td>
<td valign="top">
<h3>7. 가계부</h3>
<p>이번 달 숨쉬기 비용을 <b>식재료 · 생활용품 · 교통비</b>로 나눠 보여 줘요.</p><p>그래프를 눌러 분류별 금액을 확인해요.</p>
</td>
</tr>
</table>

<details>
<summary>데모 냉장고 전체 화면 보기</summary>
<p align="center"><img src="docs/images/demo/03-fridge.png" alt="데모 냉장고 전체 화면" width="320"></p>
</details>

## 🤖 AI 사용

### 앱 안에서 쓰는 AI: 영수증 사진 읽기

AI는 **영수증·주유 사진에서 가게·날짜·품목·가격을 읽어 초안을 만드는 데만** 씁니다. 재고 차감, 요리 원가, 1인 단가, 가계부 계산은 AI 없이 앱의 규칙으로 계산합니다.

| 항목 | 내용 |
| --- | --- |
| 모델 | Google Gemini **`gemini-3.5-flash-lite`** ([`workers/wrangler.toml`](workers/wrangler.toml)의 설정값) |
| 연결 방식 | 브라우저 → Cloudflare Worker([`workers/receipt-ai.js`](workers/receipt-ai.js)) → Gemini API. Worker는 `gcp:asia-east1` 배치 힌트를 쓰며 실제 `colo`는 요청별로 달라질 수 있음. API 키는 Worker 비밀값에만 있고 저장소·앱에는 없음 |
| 실패하면 | 연결·서버·지역 오류일 때 휴대폰 안 OCR([Tesseract.js](https://github.com/naptha/tesseract.js))로 자동 재시도. 요청 제한(429)이나 잘못된 사진은 오류로 안내 |
| 본 앱(Claude 아티팩트) | Gemini 대신 Claude가 사진을 읽음 |

Gemini 분석 시간은 네트워크와 이미지에 따라 달라집니다. 앱에 1분 자동 타임아웃은 없으며, “길면 1분쯤 걸려요”는 안내 문구입니다. Worker가 Gemini에서 위치 제한 등의 오류를 받으면 OCR 대체 결과가 표시될 수 있습니다. 실패 로그는 Cloudflare 위치(`colo`), 요청 국가, HTTP 상태, 오류 단계와 처리 시간을 기록하지만 영수증 사진·프롬프트·사용자 IP·API 키는 기록하지 않습니다. 재현 중인 요청의 운영 로그는 `workers/`에서 `npx wrangler tail --format pretty`로 확인할 수 있습니다.

### 사용 제한

**① Gemini API 한도 (모든 사용자 합계)**: 2026-12-07 Google AI Studio에서 확인한 `gemini-3.5-flash-lite` 값입니다.

| 제한 | 값 | 넘으면 |
| --- | --- | --- |
| 1분 요청 수 (RPM) | **15회** | "잠시 뒤에 다시 해 주세요" 안내. 1분쯤 뒤 다시 시도 |
| 1분 토큰 수 (TPM) | **25만 토큰** | 위와 같음. 영수증 1장 분석에 약 3천 토큰 |
| 하루 요청 수 (RPD) | **500회** | 그날은 AI 분석이 안 됨. **매일 한국 시간 오후 5시에 초기화** (태평양 시간 자정 기준. 미국 서머타임 기간인 3~11월에는 오후 4시) |

이 한도는 API 키 하나를 데모 사용자 모두가 함께 씁니다. 여러 사람이 동시에 쓰면 더 빨리 닿을 수 있습니다. ([Gemini API 사용량 한도 안내](https://ai.google.dev/gemini-api/docs/rate-limits))

**② 앱·서버(Worker)가 거는 제한**

| 제한 | 값 | 넘으면 |
| --- | --- | --- |
| 분석 요청 횟수 | **같은 IP에서 1분에 6번** | "잠시 뒤에 다시 해 주세요" 안내. 1분쯤 뒤 다시 시도 |
| 한 번에 보낼 사진 | **최대 4장** | 4장까지만 담김 |
| 사진 크기 | 긴 변 2,000px JPEG로 자동 축소해 전송. 한 장 최대 약 8MB, 요청 전체 최대 24MB | "읽을 수 없는 사진" 안내 |
| AI 답변 길이 | 최대 8,192토큰 | 품목이 아주 많으면 일부가 빠질 수 있음 |

- 1분 6번 제한은 Cloudflare의 IP별 제한이라 대략적인 값입니다. 전체 사용량이나 비용 상한을 보장하지는 않습니다.
- 사진은 분석을 위해 Google로 전송됩니다. Worker는 사진을 따로 저장하지 않습니다.

### 개발에 쓴 AI

Claude: 기획·코드·문서 / ChatGPT: 공식 문서 조사·일정 정리 / GitHub Copilot: 데모·영수증 기능 보완, README 사용법·화면 캡처 정리. 앱 실행 중에는 이 서비스들을 부르지 않습니다.

자세한 내용은 [AI 사용 범위](docs/ai.md)에 있습니다.

## 🛠 개발 과정

일정은 [구글 시트](https://docs.google.com/spreadsheets/d/1r8RBJvEdbfDC4w6hNwSiXqFveHQJivf6P9-myf62BhA)에서 관리하고, GitHub Actions가 매일 아래 차트를 갱신합니다. 차트는 일정 진행률이라 기능 구현률과 다를 수 있어요. 실제로 되는 기능은 [구현 현황](docs/current-status.md), 날짜별 결정은 [`docs/devlog/`](docs/devlog/)에 있습니다.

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
app/              앱 코드 (데모·개인용, v2/ 디자인 시안)
data/sample/      예시 데이터와 테스트용 영수증 사진 (실제 생활 데이터는 올리지 않음)
docs/             구현 현황, 계산 규칙, AI 사용 범위, 개발 기록, README 이미지
scripts/          일정 동기화 스크립트 (Python)
.github/          GitHub Actions 설정
```

저장소는 2026-11-23에 만들었습니다. 그 전 작업은 개발 기록을 바탕으로 복원한 커밋이며, 메시지 앞에 `[기록 복원]`이 붙어 있습니다.
</details>

## 📚 참고 자료 · 라이선스

- [개발에 참고한 공식 문서 정리](docs/references/official-docs-gpt.md)
- 영수증 글자 인식: [Tesseract.js](https://github.com/naptha/tesseract.js)와 한국어 학습 데이터(둘 다 Apache License 2.0), jsDelivr CDN에서 불러옴
- 배너는 직접 만든 SVG이며, 글씨체 [Gaegu](https://fonts.google.com/specimen/Gaegu)·[Gamja Flower](https://fonts.google.com/specimen/Gamja+Flower)·[Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR)을 쓴 글자만 담아 넣었습니다. 앱 글씨체는 [Jua](https://fonts.google.com/specimen/Jua)·Noto Sans KR입니다. (모두 SIL Open Font License)
- [MIT License](LICENSE) © 2026 khj1870-robotics
