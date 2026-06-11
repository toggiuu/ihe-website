# IHE 홈페이지

㈜아이에이치이(IHE) 공식 홈페이지입니다. 반도체 공정용 고순도 전구체(Precursor) 정제설비 및 수전해(Water Electrolysis) 설비 제조기업.

## 구성

정적 HTML / CSS / JavaScript 사이트입니다. 별도 빌드나 서버 없이 `index.html`을 브라우저로 열면 됩니다.

| 페이지 | 파일 |
|--------|------|
| 홈 | `index.html` |
| 회사소개 | `about.html` |
| 제품소개 | `products.html` |
| 연구개발 | `rnd.html` |
| 고객문의 | `contact.html` |

## 다국어 (i18n)

국문(ko) 우선 제작, 영문(en)·중문(zh) 확장 가능한 구조입니다.

- 번역 대상 요소에 `data-i18n="키"` 부여 (한국어는 HTML 원문이 기본값)
- 영문/중문 추가: `assets/js/i18n.js`의 `I18N.en` / `I18N.zh`에 `"키": "번역문"` 추가
- 누락된 키는 자동으로 한국어로 표시

## 로컬에서 보기

```bash
# 그냥 index.html 더블클릭, 또는 로컬 서버:
python -m http.server
# → http://localhost:8000
```

## 메모

- 디자인 톤: 화이트 + 블루
- 로고: `images/IHE_logo.png`
- 연락처 정보(주소·전화·사업자번호)는 플레이스홀더이며 확정 정보로 교체 필요
- 문의 폼은 현재 데모 동작(프론트엔드만). 실제 전송은 백엔드/이메일 API 연동 필요 (`assets/js/main.js` 참고)

자세한 개발 가이드는 [CLAUDE.md](CLAUDE.md) 참고.
