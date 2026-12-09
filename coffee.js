(function () {
  var IMG_FOLDER = "";

  var SIZES = [
    { k: "Small", add: 0 },
    { k: "Medium", add: 20 },
    { k: "Large", add: 40 }
  ];

  var CATS = { coffee: "Coffee", non: "Non-coffee", pastry: "Pastry" };

  // sized: true = may Small/Medium/Large, false = isang presyo lang
  var items = [
    { n: "Americano", cat: "coffee", price: 90, sized: true, icon: "☕", color: "#b07a4a", pic: "americano.jpg",
      desc: "Espresso with hot water. Clean, bold and simple, for people who like their coffee strong.",
      stats: { Strength: 90, Sweetness: 10, Creaminess: 5 } },
    { n: "Cafe Latte", cat: "coffee", price: 120, sized: true, icon: "☕", color: "#c99a6b", pic: "latte.jpg",
      desc: "Smooth espresso with steamed milk and a thin layer of foam. Easy to drink any time of day.",
      stats: { Strength: 55, Sweetness: 30, Creaminess: 80 } },
    { n: "Cappuccino", cat: "coffee", price: 120, sized: true, icon: "☕", color: "#a8764b", pic: "cappuccino.jpg",
      desc: "Equal parts espresso, milk and thick foam. Light, airy and full of coffee flavor.",
      stats: { Strength: 65, Sweetness: 25, Creaminess: 70 } },
    { n: "Spanish Latte", cat: "coffee", price: 140, sized: true, icon: "🥛", color: "#d4a373", pic: "spanish.jpg",
      desc: "Espresso and milk sweetened with condensed milk. Creamy, sweet and a local favorite.",
      stats: { Strength: 50, Sweetness: 75, Creaminess: 85 } },
    { n: "Caramel Macchiato", cat: "coffee", price: 150, sized: true, icon: "🍮", color: "#c8873a", pic: "macchiato.jpg",
      desc: "Vanilla milk, espresso on top and a caramel drizzle. Sweet with a coffee kick.",
      stats: { Strength: 55, Sweetness: 80, Creaminess: 70 } },
    { n: "Iced Mocha", cat: "coffee", price: 150, sized: true, icon: "🧊", color: "#7a4b32", pic: "mocha.jpg",
      desc: "Espresso, chocolate and cold milk over ice. Rich like dessert but still refreshing.",
      stats: { Strength: 50, Sweetness: 70, Creaminess: 70 } },
    { n: "Matcha Latte", cat: "non", price: 140, sized: true, icon: "🍵", color: "#6fa35b", pic: "matcha.jpg",
      desc: "Green tea powder whisked with milk. Earthy, smooth and a little sweet. No coffee.",
      stats: { Earthiness: 80, Sweetness: 45, Creaminess: 75 } },
    { n: "Hot Chocolate", cat: "non", price: 120, sized: true, icon: "🍫", color: "#6b3e26", pic: "chocolate.jpg",
      desc: "Thick, warm chocolate made with milk. A cozy choice for rainy days.",
      stats: { Chocolate: 90, Sweetness: 75, Creaminess: 80 } },
    { n: "Strawberry Milk", cat: "non", price: 130, sized: true, icon: "🍓", color: "#d86a7e", pic: "strawberry.jpg",
      desc: "Fresh milk blended with strawberry syrup. Light, fruity and sweet.",
      stats: { Fruitiness: 80, Sweetness: 80, Creaminess: 60 } },
    { n: "Butter Croissant", cat: "pastry", price: 85, sized: false, icon: "🥐", color: "#d9a441", pic: "croissant.jpg",
      desc: "Flaky, golden layers baked fresh every morning. Best with a hot americano.",
      stats: { Sweetness: 25, Softness: 70, Richness: 80 } },
    { n: "Banana Bread", cat: "pastry", price: 70, sized: false, icon: "🍌", color: "#c9a14a", pic: "banana.jpg",
      desc: "Moist banana bread with a soft crumb and a hint of cinnamon.",
      stats: { Sweetness: 55, Softness: 85, Richness: 55 } },
    { n: "Choco Chip Cookie", cat: "pastry", price: 60, sized: false, icon: "🍪", color: "#a9743f", pic: "cookie.jpg",
      desc: "Chewy cookie with melty chocolate chips. Crisp edges, soft center.",
      stats: { Sweetness: 75, Softness: 65, Richness: 70 } },
    { n: "Cheesecake Slice", cat: "pastry", price: 130, sized: false, icon: "🍰", color: "#e3c27a", pic: "cheesecake.jpg",
      desc: "Creamy cheesecake on a buttery biscuit base. Smooth, rich and a little tangy.",
      stats: { Sweetness: 60, Softness: 80, Richness: 90 } }
  ];

  var grid = document.getElementById("grid"),
      detail = document.getElementById("detail"),
      cartBox = document.getElementById("cart"),
      cards = [],
      cart = [],
      current = 0,
      curSize = 0;

  // ----- picture slot: tries jpg, jpeg, png, webp -----
  var EXTS = ["jpg", "jpeg", "png", "webp"];

  window.nextImg = function (img) {
    var i = +img.dataset.i + 1;
    if (i >= EXTS.length) { img.remove(); return; }
    img.dataset.i = i;
    img.src = img.dataset.base + "." + EXTS[i];
  };

  function picHTML(pic, label, alt) {
    var html = '<div class="pic"><em class="ph-no">' + label + '</em>';
    if (pic) {
      var base = IMG_FOLDER + pic.replace(/\.[^.]+$/, "");
      html += '<img src="' + base + '.' + EXTS[0] + '" data-base="' + base + '" data-i="0" alt="' + alt + '" ' +
              'onload="this.parentNode.classList.add(\'ok\')" onerror="nextImg(this)">';
    }
    return html + '</div>';
  }

  function peso(n) { return "₱" + n; }

  function priceOf(it, sizeIdx) {
    return it.price + (it.sized ? SIZES[sizeIdx].add : 0);
  }

  function barsHTML(stats) {
    return Object.keys(stats).map(function (k) {
      return '<div class="bar"><span>' + k + '</span><i data-v="' + stats[k] + '%"></i></div>';
    }).join("");
  }

  function animateBars() {
    setTimeout(function () {
      detail.querySelectorAll(".bar i").forEach(function (el) { el.style.setProperty("--v", el.dataset.v); });
    }, 30);
  }

  // ----- build menu cards -----
  items.forEach(function (it, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "card";
    b.style.setProperty("--c", it.color);
    b.dataset.g = it.cat;
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = picHTML(it.pic, it.icon, it.n) +
      '<div class="info"><b>' + it.n + '</b><span>' + CATS[it.cat] + ' · from ' + peso(it.price) + '</span></div>';
    b.addEventListener("click", function () { current = i; curSize = 0; showItem(true); });
    grid.appendChild(b);
    cards.push(b);
  });

  // ----- show one item -----
  function showItem(scroll) {
    var it = items[current];
    cards.forEach(function (c, k) { c.setAttribute("aria-pressed", k === current); });
    detail.style.setProperty("--c", it.color);

    var sizeHTML = it.sized
      ? '<h3>Size</h3><div class="sizes">' + SIZES.map(function (s, k) {
          return '<button type="button" data-s="' + k + '" aria-pressed="' + (k === curSize) + '">' + s.k +
                 (s.add ? ' +' + peso(s.add) : '') + '</button>';
        }).join("") + '</div>'
      : '';

    detail.innerHTML =
      '<div class="d-pic">' + picHTML(it.pic, it.icon, it.n) + '</div>' +
      '<div class="d-left">' +
        '<h2>' + it.n + '</h2>' +
        '<p class="school">' + CATS[it.cat] + '</p>' +
        '<p>' + it.desc + '</p>' +
        '<ul class="facts">' +
          '<li><small>Price</small><b>' + peso(priceOf(it, curSize)) + '</b></li>' +
          '<li><small>Type</small><b>' + CATS[it.cat] + '</b></li>' +
          '<li><small>Serve</small><b>' + (it.cat === "pastry" ? 'Fresh' : 'Hot / Iced') + '</b></li>' +
        '</ul>' +
      '</div>' +
      '<div class="d-right">' +
        sizeHTML +
        '<h3>Taste</h3>' + barsHTML(it.stats) +
        '<button type="button" class="add">Add to order · ' + peso(priceOf(it, curSize)) + '</button>' +
      '</div>';

    animateBars();
    if (scroll && detail.getBoundingClientRect().top > window.innerHeight * 0.6) {
      detail.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ----- click sa loob ng detail (size, add) -----
  detail.addEventListener("click", function (e) {
    var s = e.target.closest("[data-s]");
    if (s) { curSize = +s.dataset.s; showItem(false); return; }
    if (e.target.closest(".add")) { addToCart(); }
  });

  // ----- cart -----
  function addToCart() {
    var it = items[current];
    var size = it.sized ? SIZES[curSize].k : "";
    var price = priceOf(it, curSize);
    var found = cart.filter(function (r) { return r.n === it.n && r.size === size; })[0];
    if (found) { found.qty++; }
    else { cart.push({ n: it.n, size: size, price: price, qty: 1 }); }
    document.getElementById("msg") && (document.getElementById("msg").textContent = "");
    renderCart();
  }

  function renderCart() {
    if (!cart.length) {
      cartBox.innerHTML = '<p class="cart-empty">Your order is empty. Pick an item from the menu and press Add to order.</p>';
      return;
    }
    var total = 0;
    var rows = cart.map(function (r, i) {
      var sub = r.price * r.qty;
      total += sub;
      return '<div class="cart-row">' +
        '<div class="name">' + r.n + '<small>' + (r.size ? r.size + ' · ' : '') + peso(r.price) + ' each</small></div>' +
        '<div class="qty">' +
          '<button type="button" data-minus="' + i + '" aria-label="Less">−</button>' +
          '<span>' + r.qty + '</span>' +
          '<button type="button" data-plus="' + i + '" aria-label="More">+</button>' +
        '</div>' +
        '<div class="sub">' + peso(sub) + '</div>' +
      '</div>';
    }).join("");

    cartBox.innerHTML = rows +
      '<div class="cart-total"><span>Total: ' + peso(total) + '</span>' +
        '<div class="cart-actions">' +
          '<button type="button" class="btn2" id="clear">Clear</button>' +
          '<button type="button" class="btn2 main" id="place">Place order</button>' +
        '</div>' +
      '</div>' +
      '<p id="msg" role="status"></p>';
  }

  cartBox.addEventListener("click", function (e) {
    var t = e.target;
    if (t.dataset.plus) { cart[+t.dataset.plus].qty++; renderCart(); }
    else if (t.dataset.minus) {
      var i = +t.dataset.minus;
      cart[i].qty--;
      if (cart[i].qty <= 0) { cart.splice(i, 1); }
      renderCart();
    }
    else if (t.id === "clear") { cart = []; renderCart(); }
    else if (t.id === "place") {
      var total = cart.reduce(function (a, r) { return a + r.price * r.qty; }, 0);
      cart = [];
      renderCart();
      cartBox.insertAdjacentHTML("beforeend",
        '<p id="msg" role="status">Thank you! Your order (' + peso(total) + ') is placed. This is a practice site, so nothing was sent.</p>');
    }
  });

  // ----- filters -----
  function applyFilter(f) {
    cards.forEach(function (c) { c.hidden = !(f === "all" || c.dataset.g === f); });
  }

  document.querySelectorAll(".filters button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === btn); });
      applyFilter(btn.dataset.f);
    });
  });

  // ----- start -----
  applyFilter("all");
  showItem(false);
  renderCart();
  document.getElementById("yr").textContent = new Date().getFullYear();
})();