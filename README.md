# 똑심마인드 키즈

아동·청소년 온라인 학습습관 검사와 해석 서비스 소개 사이트 (https://talksimmind.web.app/kids/)

- 원본은 `site/`에 있습니다. 맨 위의 html은 옛 주소(5344-lang.github.io/kids)용 이동 페이지이니 고치지 마세요.
- 고친 뒤 새 주소에 올리는 방법은 page 저장소 README에 있습니다.

## 페이지
- `index.html` 메인: 패키지, 학년별 검사, 추가 검사·진로 옵션, 가격 계산, 단체 구매, FAQ
- `tests.html` 검사 목록 (학년 필터)
- `test.html?t=검사코드` 검사 상세 (대상·소요·보는 것·샘플 결과지)
- `quiz.html` 1분 맞춤 추천 (학년 → 신청자 → 예/아니오 6문항)

## 수정하는 곳
- 가격, 패키지, 검사 정보, 샘플 링크: `site/js/config.js` 하나만 고치면 됩니다.
- 신청하기가 여는 크몽 상품: `contactUrl`(학습 습관 검사), `analysisUrl`(결과지 분석)
- 학년별 패키지 검사: `gradeTest`
- 단체 할인: `group`
- JTCI 샘플 PDF: `site/samples/`

방문 검사는 하지 않습니다(온라인 전용).
