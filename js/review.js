// 리뷰 상세 페이지: 주소 끝의 #앨범id 를 읽어 해당 앨범을 보여준다 (예: review.html#blonde)
{
  const box = document.getElementById("detail");

  // 비어 있는 리뷰 항목은 "작성 예정" 문구로 대신 보여준다
  function block(title, value, placeholder) {
    const has = Array.isArray(value) ? value.length > 0 : Boolean(value);
    const body = Array.isArray(value) ? value.map(esc).join(", ") : esc(value);
    return `<section class="review-block ${has ? "" : "todo"}">
      <h2>${title}</h2>
      <p>${has ? body : placeholder}</p>
    </section>`;
  }

  function render() {
    const id = location.hash.slice(1);
    const i = ALBUMS.findIndex(a => a.id === id);

    if (i < 0) {
      box.innerHTML = `<div class="empty" style="grid-column:1/-1">앨범을 찾을 수 없어요. <a href="index.html#archive">아카이브로 돌아가기</a></div>`;
      document.title = "앨범을 찾을 수 없음 | Side B";
      return;
    }

    const a = ALBUMS[i];
    const prev = ALBUMS[(i - 1 + ALBUMS.length) % ALBUMS.length];
    const next = ALBUMS[(i + 1) % ALBUMS.length];
    const r = a.review;
    document.title = `${a.title} 리뷰 | Side B`;

    box.innerHTML = `
      ${sleeveHTML(a)}
      <article>
        <span class="tag ${r.status === "done" ? "" : "todo"}">${r.status === "done" ? "리뷰 완료" : "리뷰 작성 예정"}</span>
        <h1>${esc(a.title)}</h1>
        <p class="artist">${esc(a.artist)}</p>

        <table class="info">
          <tr><th scope="row">발매 연도</th><td>${a.year}</td></tr>
          <tr><th scope="row">장르</th><td>${esc(a.genre)}</td></tr>
          <tr><th scope="row">지역</th><td>${esc(a.region)}</td></tr>
          ${a.tracks ? `<tr><th scope="row">트랙 수</th><td>${a.tracks}곡</td></tr>` : ""}
        </table>

        ${block("첫인상", r.firstImpression, "처음 들었을 때의 느낌을 정리하고 있어요.")}
        ${block("추천 트랙", r.picks, "다시 들으며 추천할 곡을 고르는 중이에요.")}
        ${block("한 줄 평", r.oneLine, "앨범을 끝까지 들은 뒤 한 줄로 남길 예정이에요.")}

        <nav class="pager" aria-label="다른 앨범">
          <a href="#${esc(prev.id)}">← ${esc(prev.title)}</a>
          <a href="#${esc(next.id)}">${esc(next.title)} →</a>
        </nav>
      </article>`;
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);
  render();
}
