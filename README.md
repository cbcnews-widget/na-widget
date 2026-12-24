# 오늘의 생활경제 위젯 (widget.js)

CBC뉴스 · 네티즌 어워즈 설문 페이지 하단에 「오늘의 생활경제」 다크 카드를 그리는 정적 스크립트입니다.

## 사용법 (1줄)

```html
<script src="https://<username>.github.io/na-widget/widget.js"></script>
```

- 넣는 자리: 투표 리스트(`#awards-container`) 뒤, `<footer id="awards-footer">` 앞.
- 카드는 이 `<script>` 태그 바로 다음에 들어갑니다. 스크립트 태그를 잡지 못하면 `#awards-footer` 앞 → `#awards-container` 뒤 순서로 들어갑니다.
- `id="cbc-salim-v1"` 카드가 이미 있으면 두 번 불러도 하나만 표시됩니다.
- 외부 CSS·폰트 요청 없음(인라인 스타일만), 예외는 조용히 무시합니다.
- PC에서는 `max-width: 860px; margin: 14px auto 0;`으로 중앙 정렬, 모바일에서는 `width: 100%`로 꽉 찹니다.

## 파일

- `widget.js` — 카드 스크립트 (매일 아침 새 기사 3건으로 갱신)
- `index.html` — 위젯 미리보기 페이지
