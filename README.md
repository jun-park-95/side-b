# Side B — 앨범 리뷰 아카이브

좋아하는 힙합·R&B 앨범을 한 장씩 처음부터 끝까지 듣고 첫인상, 추천 트랙, 한 줄 평으로 정리하는 리뷰 아카이브입니다.

## 페이지 구성 (사이트맵)

- **홈 / 아카이브** (`index.html`): 소개, 검색, 장르·지역 필터, 발매 연도 정렬, 앨범 카드 목록
- **리뷰 상세** (`review.html#앨범id`): 앨범 정보, 첫인상, 추천 트랙, 한 줄 평, 이전·다음 앨범
- **소개** (`about.html`): 사이트 목적, 사이트맵, 사용 기술

## 구조

```
index.html       메인 + 아카이브
review.html      리뷰 상세
about.html       소개
css/style.css    공통 스타일, 반응형 (860px, 520px 기준)
js/data.js       앨범 데이터 배열, 공통 함수
js/main.js       검색·필터·정렬
js/review.js     상세 페이지 렌더링
```

## 앨범 추가하는 법

`js/data.js`의 `ALBUMS` 배열에 객체 하나를 추가하면 목록, 필터, 상세 페이지에 자동으로 반영됩니다.
리뷰를 쓰면 `review` 안의 값을 채우고 `status`를 `"done"`으로 바꿉니다.

## 사용 기술

HTML, CSS(Grid, Flexbox, 미디어 쿼리), JavaScript, GitHub Pages
