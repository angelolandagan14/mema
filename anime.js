// EDIT THIS LIST: palitan ng sarili mong favorite anime.
// pic:"pangalan.jpg" = picture ng anime. Ilagay ang file sa parehong folder.
// Kahit ibang extension (jpg, jpeg, png, webp) ay hahanapin ng page.
// Kung walang file, unang letra ng title ang lalabas.
const animeList = [
  {title:"Kuroko no Basket", pic:"mainpic.jpg", year:2012, eps:75, status:"Completed", character:"Taiga Kagami", color:"#2b8fd6", note:"Kuroko's Basketball (Kuroko no Basuke) is a Japanese basketball manga and anime series created by Tadatoshi Fujimaki. "},
  {title:"Baki Hanma", pic:"baki-hanma.jpg", year:2021, eps:26, status:"Completed", character:"Baki Hanma", color:"#b4322e", note:"Baki the Grappler is a long-running martial arts shōnen manga created by Keisuke Itagaki that began serialization in Weekly Shōnen Champion in September/October 1991 and has spanned 156 volumes across six ongoing/completed parts."},
  {title:"Attack on Titan", pic:"attack-on-titan.jpg", year:2013, eps:94, status:"Completed", character:"Eren Yeager", color:"#4a5568", note:"Attack on Titan (Shingeki no Kyojin) is a Japanese dark fantasy anime television series adapted from Hajime Isayama's manga. "},
  {title:"Knockout", pic:"knockout.jpg", year:2020, eps:12, status:"Completed", character:"Ippo Makunouchi", color:"#c26a1a", note:"Hajime no Ippo is  [Highlight start] a long-running boxing manga written and illustrated by George Morikawa (Jōji Morikawa) that follows shy high schooler Ippo Makunouchi as he steps into the ring to learn what it truly means to be strong ."}
];

// ----- picture slot: tries jpg, jpeg, png, webp -----
const IMG_FOLDER = "";
const EXTS = ["jpg", "jpeg", "png", "webp"];

window.nextImg = function (img) {
  const i = +img.dataset.i + 1;
  if (i >= EXTS.length) { img.remove(); return; }
  img.dataset.i = i;
  img.src = img.dataset.base + "." + EXTS[i];
};

function picHTML(pic, label, alt){
  let html = `<div class="pic"><em class="ph-no">${label}</em>`;
  if (pic){
    const base = IMG_FOLDER + pic.replace(/\.[^.]+$/, "");
    html += `<img src="${base}.${EXTS[0]}" data-base="${base}" data-i="0" alt="${alt}" onload="this.parentNode.classList.add('ok')" onerror="nextImg(this)">`;
  }
  return html + "</div>";
}

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const sortEl = document.getElementById("sort");
const search = document.getElementById("search");
const count = document.getElementById("count");
let status = "all";

function renderFilters(){
  const list = ["all", ...new Set(animeList.map(a => a.status))];
  filters.innerHTML = list.map(s =>
    `<button type="button" data-s="${s}" aria-pressed="${s === status}">${s === "all" ? "All" : s}</button>`
  ).join("");
}

function render(){
  const q = search.value.trim().toLowerCase();
  const list = animeList.filter(a =>
    (status === "all" || a.status === status) &&
    (!q || a.title.toLowerCase().includes(q) || a.character.toLowerCase().includes(q))
  );
  const by = sortEl.value;
  list.sort((a, b) => by === "title" ? a.title.localeCompare(b.title) : b[by] - a[by]);
  count.textContent = `(${list.length})`;
  grid.innerHTML = list.length ? list.map(a => `
    <button type="button" class="game" style="--c:${a.color}" aria-expanded="false">
      ${picHTML(a.pic, a.title[0], a.title + " poster")}
      <div class="body">
        <h3>${a.title}</h3>
        <div class="meta">${a.year} · ${a.eps} ${a.eps === 1 ? "episode" : "episodes"}</div>
        <span class="chip ${a.status === "Completed" ? "on" : ""}">${a.status}</span>
        <p class="note">${a.note}<br><span class="fav">Favorite character: ${a.character}</span></p>
      </div>
    </button>`).join("") : `<p class="empty">No anime found. Try another word or status.</p>`;
}

filters.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  status = b.dataset.s;
  renderFilters();
  render();
});
sortEl.addEventListener("change", render);
search.addEventListener("input", render);
grid.addEventListener("click", e => {
  const card = e.target.closest(".game");
  if (card) card.setAttribute("aria-expanded", card.getAttribute("aria-expanded") !== "true");
});

renderFilters();
render();
document.getElementById("yr").textContent = new Date().getFullYear();