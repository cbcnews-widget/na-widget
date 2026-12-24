# 네티즌 어워즈 3단 통합 위젯 (widget.js)

CBC뉴스 · 네티즌 어워즈 설문 페이지(`/survey/`) 하단에 3단 통합 위젯을 그리는 정적 스크립트입니다.

## 사용법 (1줄)

```html
<script src="https://cbcnews-widget.github.io/na-widget/widget.js"></script>
```

- 넣는 자리: 투표 리스트(`#awards-container`) 뒤, `<footer id="awards-footer">` 앞.
- 위젯은 이 `<script>` 태그 바로 다음에 들어갑니다. 스크립트 태그를 잡지 못하면 `#awards-footer` 앞 → `#awards-container` 뒤 순서로 들어갑니다.
- `id="na-3tier-v1"` 위젯이 이미 있으면 두 번 불러도 하나만 표시됩니다.
- 외부 CSS·폰트 요청 없음(스타일은 `#na-3tier-v1` 로 격리된 scoped `<style>` 1개). 썸네일 이미지만 이 저장소에서 받습니다.
- PC에서는 `max-width: 860px` 중앙 정렬, 모바일에서는 좌우 여백 안에서 꽉 찹니다.
- 전체 `try/catch` 샌드박스 — 실패해도 페이지 본체에는 영향이 없습니다.

## 3단 구성

| 단 | 내용 | 링크 |
|---|---|---|
| 1단 `오늘의 생활경제` | 매일 아침 8시 선정 기사 3건 | `utm_source=cbci_survey&utm_medium=transfer&utm_campaign=highrpm&utm_content=pos1~3` |
| 2단 `CBC TV` | 화제 영상(유튜브 쇼츠) 1개 + 유튜브 3채널 | `utm_source=cbci_survey&utm_medium=widget_3tier&utm_campaign=tv_sns&utm_content=…` |
| 3단 `CBC뉴스 공식 채널` | 5대 SNS 채널 | 위와 동일 |

- 클릭 추적: 페이지에 `window.gtag` 함수가 있으면 클릭 시 `window.gtag('event','na_widget_click',{tier,target,label,link_url})` 를 호출합니다(없으면 무동작). 모든 링크에 `data-track="tier|target|label"` 속성이 붙습니다.
- 개인정보 수집 0 · 외부 서버 전송 0.

## 파일

- `widget.js` — 3단 통합 위젯 스크립트 (1단 기사 3건은 매일 아침 갱신)
- `thumb_top10_1224.jpg` — 2단 화제 영상 썸네일 (1280×720)
- `index.html` — 위젯 미리보기 페이지
- `README.md` — 이 문서
