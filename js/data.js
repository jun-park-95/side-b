// 앨범 데이터: 새 앨범은 이 배열에 객체 하나만 추가하면 목록·상세·필터에 자동으로 반영된다.
// review 안의 값이 비어 있으면 "작성 예정"으로 표시된다.
const ALBUMS = [
  {
    id: "blonde",
    title: "Blonde",
    artist: "Frank Ocean",
    year: 2016,
    region: "해외",
    genre: "R&B",
    tracks: 17,
    color: "#2b50ff",
    text: "#ffffff",
    review: { status: "todo", firstImpression: "", picks: [], oneLine: "" }
  },
  {
    id: "channel-orange",
    title: "channel ORANGE",
    artist: "Frank Ocean",
    year: 2012,
    region: "해외",
    genre: "R&B",
    tracks: 17,
    color: "#e23b5a",
    text: "#ffffff",
    review: { status: "todo", firstImpression: "", picks: [], oneLine: "" }
  },
  {
    id: "mbdtf",
    title: "My Beautiful Dark Twisted Fantasy",
    artist: "Kanye West",
    year: 2010,
    region: "해외",
    genre: "힙합",
    tracks: 13,
    color: "#6b3fd1",
    text: "#ffffff",
    review: { status: "todo", firstImpression: "", picks: [], oneLine: "" }
  },
  {
    id: "lifes-like",
    title: "Lifes Like",
    artist: "재지팩트 (Jazzyfact)",
    year: 2010,
    region: "국내",
    genre: "힙합",
    tracks: 14,
    color: "#ffcc00",
    text: "#121316",
    review: { status: "todo", firstImpression: "", picks: [], oneLine: "" }
  },
  {
    id: "poem",
    title: "P.O.E.M.",
    artist: "오왼 (Owen)",
    year: 2016,
    region: "국내",
    genre: "힙합",
    tracks: null,
    color: "#1c1d22",
    text: "#ffffff",
    review: { status: "todo", firstImpression: "", picks: [], oneLine: "" }
  }
];

// 문자열을 HTML에 넣기 전에 특수문자를 바꿔 준다 (데이터가 HTML로 해석되는 것을 막음)
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 앨범 하나를 표지 대신 쓰는 색 카드(슬리브)로 그린다
function sleeveHTML(a) {
  return `<div class="sleeve" style="--c:${esc(a.color)};--t:${esc(a.text)}" role="img" aria-label="${esc(a.artist)} - ${esc(a.title)}">
    <span class="s-artist">${esc(a.artist)}</span>
    <span class="s-title">${esc(a.title)}</span>
  </div>`;
}
