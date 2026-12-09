(function () {
  var EMAIL = "angelo.landagan14@gmail.com"; // palitan ng totoong email mo

  // Services cards: sumusunod ang orange sa hina-hover
  var cards = document.querySelectorAll("#services .card");
  cards.forEach(function (c) {
    c.addEventListener("mouseenter", function () {
      cards.forEach(function (x) { x.classList.toggle("on", x === c); });
    });
  });

  // Active link sa nav habang nag-i-scroll
  var links = document.querySelectorAll(".nav nav a");
  var secObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach(function (s) { secObs.observe(s); });

  // Count-up ng stats
  var statObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, end = +el.dataset.n, step = Math.max(1, Math.ceil(end / 40)), n = 0;
      var t = setInterval(function () {
        n = Math.min(end, n + step);
        el.textContent = n;
        if (n >= end) clearInterval(t);
      }, 30);
      statObs.unobserve(el);
    });
  });
  document.querySelectorAll(".stats b").forEach(function (b) { statObs.observe(b); });

  // Copy email
  var toast = document.getElementById("toast");
  document.getElementById("copy").addEventListener("click", function () {
    function done(ok) {
      toast.textContent = ok ? "Email address copied." : "Copy failed. Select the address manually: " + EMAIL;
      setTimeout(function () { toast.textContent = ""; }, 3000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(false); });
    } else { done(false); }
  });

  document.getElementById("yr").textContent = new Date().getFullYear();
})();