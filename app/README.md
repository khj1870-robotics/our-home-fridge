# 독립 실행 버전

| 주소 | 용도 |
| --- | --- |
| [예시 데이터 데모](https://khj1870-robotics.github.io/our-home-fridge/app/) | 기능을 살펴보고 테스트 |
| [개인용 빈 버전](https://khj1870-robotics.github.io/our-home-fridge/app/?mode=personal) | 직접 입력해 계속 사용 |

두 버전은 별도 IndexedDB에 저장됩니다. 데이터는 현재 브라우저에만 남으며 계정·클라우드 동기화는 없습니다. 구현된 기능과 알려진 제한은 [구현 현황](../docs/current-status.md)을, AI·사진 처리 방식은 [AI 사용 범위](../docs/ai.md)를 참고하세요.

## 실행

저장소를 내려받고 프로젝트 루트에서 정적 서버를 실행합니다.

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000/app/`을 엽니다. 개인용으로 열려면 `http://localhost:8000/app/?mode=personal`을 사용합니다.

## 데모 초기화

- 화면의 **데모 초기화** 버튼 또는 `/app/?reset`: 데모를 처음 상태로 다시 채움
- `/app/?empty`: 데모 저장소를 비움
- `/app/?mode=personal&reset`: 개인용 저장소를 비움

개인용 주소는 데모 데이터를 넣지 않습니다. 데모와 개인용은 별도 저장소이므로 초기화도 서로 영향을 주지 않습니다.

## 사진 분석

`config.js`에는 공개 가능한 Worker 주소만 설정합니다. Gemini API 키는 저장소에 넣지 말고 Cloudflare Worker secret으로 등록합니다. 현재 코드의 요청 경로는 `workers/receipt-ai.js`입니다. 연결·서버 오류가 발생하면 기기 내 OCR로 자동 재시도하며, 결과에 이를 표시합니다. 기기 내 OCR만 사용하려면 `config.js`의 `RECEIPT_AI_URL`을 빈 문자열로 설정하세요.

Worker를 배포할 때 `workers/wrangler.toml`의 Worker 설정과 허용 Origin을 확인하고, `workers/`에서 다음 명령을 사용합니다.

```bash
npx wrangler deploy
npx wrangler secret put GEMINI_API_KEY
```

Worker는 사진 최대 4장과 요청 크기 제한, IP별 edge rate limit을 적용합니다. 외부 Gemini 전송과 데이터 처리 범위는 [AI 사용 범위](../docs/ai.md)를 확인하세요.

## 파일

- `index.html`: 앱 화면과 주요 기능
- `standalone.js`: 브라우저 IndexedDB 저장 및 사진 분석 어댑터
- `demo-data.js`: 작은 가상 데모 데이터
- `receipt-ocr.js`: Worker 미설정 또는 연결·서버 오류 시 재시도하는 기기 내 OCR
- `config.js`: 공개 Worker 주소
- `v2/`: 현재 기능과 별개인 디자인 시안
