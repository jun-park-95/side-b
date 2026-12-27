// 메인 페이지: 히어로 카드 + 아카이브 목록(검색, 필터, 정렬)
{
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  const q = document.getElementById("q");
  const sort = document.getElementById("sort");

  // 현재 필터 상태
  const state = { genre: "all", region: "all", text: "", sort: "new" };

  // 이전에 고른 필터를 기억해 둔다 (브라우저가 막으면 그냥 넘어감)
  try {
    const saved = JSON.parse(localStorage.getItem("sideb-filter") || "{}");
    Object.assign(state, saved);
  } catch (e) {}

  // 히어로 영역: 앨범 세 장을 겹쳐 보여준다
  document.getElementById("heroArt").innerHTML = ALBUMS.slice(0, 3).map(sleeveHTML).join("");

  function card(a) {
    const done = a.review.status === "done";
    return `<a class="card" href="review.html#${esc(a.id)}">
      ${sleeveHTML(a)}
      <div>
        <h3>${esc(a.title)}</h3>
        <div class="meta">${esc(a.artist)} · ${a.year}</div>
      </div>
      <div><span class="tag ${done ? "" : "todo"}">${done ? "리뷰 완료" : "리뷰 작성 예정"}</span> <span class="tag">${esc(a.genre)}</span></div>
    </a>`;
  }

  function render() {
    const text = state.text.trim().toLowerCase();
    let list = ALBUMS.filter(a =>
      (state.genre === "all" || a.genre === state.genre) &&
      (state.region === "all" || a.region === state.region) &&
      (!text || (a.title + " " + a.artist).toLowerCase().includes(text))
    );
    if (state.sort === "new") list.sort((a, b) => b.year - a.year);
    if (state.sort === "old") list.sort((a, b) => a.year - b.year);
    if (state.sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));

    grid.innerHTML = list.length
      ? list.map(card).join("")
      : `<div class="empty" style="grid-column:1/-1">조건에 맞는 앨범이 없어요.</div>`;
    count.textContent = `${list.length}장 / 전체 ${ALBUMS.length}장`;

    // 버튼 눌림 상태와 입력값을 현재 상태에 맞춘다
    document.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", String(state[b.dataset.key] === b.dataset.val)));
    q.value = state.text;
    sort.value = state.sort;
    try { localStorage.setItem("sideb-filter", JSON.stringify(state)); } catch (e) {}
  }

  document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
    state[b.dataset.key] = b.dataset.val;
    render();
  }));
  q.addEventListener("input", () => { state.text = q.value; render(); });
  sort.addEventListener("change", () => { state.sort = sort.value; render(); });

  render();
}
