# 앱 코드 (독립 실행 버전)

- 공개 주소: https://khj1870-robotics.github.io/our-home-fridge/
- `index.html` : 본 앱의 최신 개발판(테스트 사본, 돈 계산 개편 포함) 화면 코드. 실제 이름은 '나'·'룸메'로 바꾸고, 영수증 사진이 분석 창에 안 들어가던 버그(함수 이름 겹침)를 고침
- `demo-data.js` : 처음 열 때 들어가는 예시 데이터 (오늘 날짜 기준). 앱의 영수증 반영·먹음 처리를 실제로 돌려 만든 것. `?reset` 으로 되돌리기, `?empty` 로 빈 냉장고
- `v2/` : 디자인 버전2 시안 (저장·계산 연결 전)
- `standalone.js` : Claude 밖에서 돌리기 위한 어댑터
  - `window.claude.use('db')` → 브라우저 IndexedDB 저장 (collection/doc/set/update/delete/get/onSnapshot)
  - `window.claude.use('sample')` → 설정된 Gemini 프록시 또는 `receipt-ocr.js`의 기기 내 OCR 사용
- `config.js` : 공개해도 되는 Gemini Worker 주소만 설정 (API 키 금지)
- `receipt-ocr.js` : Gemini Worker가 설정되지 않았을 때 쓰는 기기 내 Tesseract.js OCR + 규칙 기반 품목 추출
  - Claude 아티팩트 안에서는 아무것도 바꾸지 않음 (원래 기능을 그대로 씀)
- `../workers/receipt-ai.js` : Gemini API 키를 Worker secret으로 보관하는 AI OCR 프록시

## 시연 순서

1. 공개 주소를 휴대폰으로 연다.
2. 예시 데이터가 들어 있는 냉장고를 훑어본다 (신호등·❗·❄ 표시).
3. 노란 📷 버튼 → 아무 사진이나 고른다 → 분석 → 확정. 두부·달걀이 냉장고에, 9,000원이 가계부에 들어간다.
4. 식단표에서 오늘 저녁 칸을 눌러 '먹음'을 누른다. 냉장고에서 재료가 빠진다.
5. 새로고침해도 데이터가 남아 있는지 확인한다.

## Gemini AI 영수증 인식 설정

GitHub Pages는 비밀 API 키를 보관할 수 없으므로, Gemini 요청은 별도 Cloudflare Worker가 대신합니다. 설정 전에는 기존 기기 내 OCR이 동작합니다. Worker 주소를 설정한 뒤에는 사진을 Gemini로 보내며, AI 결과는 기존 확인 화면에서 수정한 후에만 저장됩니다.

1. Google AI Studio에서 Gemini API 키를 만들고 Cloudflare 계정에서 Worker를 배포합니다.
2. `workers/wrangler.toml`의 Worker 이름과 고유한 rate-limit `namespace_id`를 확인합니다. `APP_ORIGIN`은 `https://khj1870-robotics.github.io`로 둡니다.
3. Cloudflare Wrangler CLI를 준비한 뒤 `workers/`에서 `npx wrangler deploy`를 실행합니다.
4. 같은 디렉터리에서 `npx wrangler secret put GEMINI_API_KEY`로 키를 등록합니다. 키는 저장소나 `app/config.js`에 넣지 않습니다.
5. 배포된 `https://<worker>.<계정>.workers.dev/analyze` 주소를 `app/config.js`의 `RECEIPT_AI_URL`에 넣고 GitHub Pages를 다시 배포합니다.
6. 사진 분석 창에 Gemini 전송 안내가 나오는지 확인합니다. 화면의 `맞아요, 반영`을 누르기 전에는 재고나 가계부에 저장되지 않습니다.

Worker는 사진 최대 4장, 요청 크기 제한, IP별 edge rate limit을 적용합니다. Cloudflare의 단순 rate limit은 데이터센터별 제한이므로 전역 사용량 보장이나 과금 상한은 아닙니다. Google AI Studio에서 최신 요금과 사용량 한도를 확인하세요. 외부 AI를 사용하지 않으려면 `RECEIPT_AI_URL`을 빈 문자열로 두세요.

## 12월 6일 제출까지의 완료 기준

| 작업 기간 | 일정표 작업 | 확인할 결과 |
| --- | --- | --- |
| 11-23 ~ 11-24 | 범위 확정·저장소 만들기 | 제출 범위와 가상 시연 사례 확정. 테스트 사본에서 옮길 기능과 대상(본 앱 또는 독립판)은 사용자 확인 대기. |
| 11-25 ~ 11-28 | 독립 실행 버전 | 11/25~26 로그인 없이 샘플 재료 저장·복원. 11/27~28 장보기→요리 선택→먹음→남은 재고까지 연결. |
| 11-29 ~ 12-01 | 돈 계산 개편 6단계 | FIFO·할인 배분·원가 보존·중복 먹음 검산을 먼저 완료. 버린 돈 기록과 검산 표시의 추가 범위는 시연 후 결정. |
| 12-02 ~ 12-03 | 테스트·버그 수정 | 11/28 첫 사용자가 설명 없이 저녁을 정해 기록. 12/2~3 Android·iPhone에서 반복 입력·막힌 지점·새로고침 결과 확인. |
| 12-04 ~ 12-04 | README 작성 | 실행법·AI 실제/예시 구분·출처·샘플 화면·데모 링크 검토. |
| 12-05 ~ 12-05 | 실행 확인·제출 | GitHub Pages 주소로 다른 기기에서 시연. 저장소 URL 제출 후 e-Class 상태 확인 (ZIP 제출은 필요 없음으로 변경). |

첫 시연에서는 [예시 영수증](../data/sample/README.md)을 입력하고 임박한 재료를 골라 두 사람의 저녁을 기록합니다. 재고, 식비, 남은 재료를 확인한 다음 같은 끼니를 다시 열어봅니다. 시험 기기, 실제 결과, 막힌 단계는 개발 기록에 남깁니다. 과제 마감은 12월 6일 23:59이며 저장소 URL만 제출합니다.
