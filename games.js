// EDIT THIS LIST: palitan ng sarili mong favorite games.
const games = [
  {title:"Mobile Legends", genre:"MOBA", platform:"Mobile", hours:800, rating:5, icon:"⚔️", color:"#2b50ff", note:"Mobile Legends: Bang Bang (MLBB) is a 5v5 multiplayer online battle arena (MOBA) game where two teams of five heroes compete to destroy the enemy's base (nexus)."},
  {title:"Wild Rift", genre:"MOBA", platform:"Mobile", hours:300, rating:4, icon:"🛡️", color:"#0b7a75", note:"To win in League of Legends: Wild Rift, your team of five must push through three lanes, destroy enemy defensive turrets, and destroy the enemy Nexus at the heart of their base."},
  {title:"PUBG Mobile", genre:"Battle Royale", platform:"Mobile", hours:450, rating:4, icon:"🪖", color:"#8a6a1f", note:"PUBG, up to 100 players drop onto a map, scavenge weapons and gear, stay inside the shrinking safe zone, and fight to be the last player or team standing."},
  {title:"Minecraft", genre:"Sandbox", platform:"PC", hours:600, rating:5, icon:"⛏️", color:"#2f8f4e", note:"To play Minecraft, start a new Survival world, punch trees for wood, craft basic tools, gather food, and build a shelter before nightfall when monsters spawn."},
  {title:"Valorant", genre:"FPS", platform:"PC", hours:350, rating:4, icon:"🎯", color:"#c8344b", note:"VALORANT is a 5v5 tactical shooter where two teams of five fight to win 13 rounds using gunplay and character abilities, switching sides after 12 rounds. "},
];

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const sortEl = document.getElementById("sort");
const count = document.getElementById("count");
let genre = "all";

function renderFilters(){
  const list = ["all", ...new Set(games.map(g => g.genre))];
  filters.innerHTML = list.map(g =>
    `<button type="button" data-g="${g}" aria-pressed="${g === genre}">${g === "all" ? "All" : g}</button>`
  ).join("");
}

function render(){
  let list = games.filter(g => genre === "all" || g.genre === genre);
  const by = sortEl.value;
  list.sort((a, b) => by === "title" ? a.title.localeCompare(b.title) : b[by] - a[by]);
  count.textContent = `(${list.length})`;
  grid.innerHTML = list.length ? list.map(g => `
    <button type="button" class="game" aria-expanded="false">
      <div class="art" style="--c:${g.color}">${g.icon}</div>
      <div class="body">
        <h3>${g.title}</h3>
        <div class="meta">${g.genre} · ${g.platform} · ${g.hours} hrs</div>
        <div class="stars" aria-label="${g.rating} out of 5">${"★".repeat(g.rating)}${"☆".repeat(5 - g.rating)}</div>
        <p class="note">${g.note}</p>
      </div>
    </button>`).join("") : `<p class="empty">No games in this genre yet.</p>`;
}

filters.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  genre = b.dataset.g;
  renderFilters();
  render();
});
sortEl.addEventListener("change", render);
grid.addEventListener("click", e => {
  const card = e.target.closest(".game");
  if (card) card.setAttribute("aria-expanded", card.getAttribute("aria-expanded") !== "true");
});

renderFilters();
render();
document.getElementById("yr").textContent = new Date().getFullYear();