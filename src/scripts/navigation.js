function animateScrollTo(top, duration) {
  var start = window.pageYOffset;
  var change = top - start;
  var startTime = null;

  function ease(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  function step(ts) {
    if (!startTime) startTime = ts;
    var t = Math.min(1, (ts - startTime) / duration);
    window.scrollTo(0, start + change * ease(t));
    if (t < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

var smoothScrollBound = false;

window.setupSmoothScrolling = function () {
  if (smoothScrollBound) return;
  smoothScrollBound = true;

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.classList.contains("open-contact-form")) return;

    if (
      link.getAttribute("target") === "_blank" ||
      !link.pathname.endsWith(
        location.pathname.substring(location.pathname.lastIndexOf("/") + 1)
      )
    ) {
      return;
    }

    var href = link.getAttribute("href");

    if (href === "#") {
      event.preventDefault();
      animateScrollTo(0, 2000);
      return;
    }

    var target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    animateScrollTo(target.getBoundingClientRect().top + window.pageYOffset - 80, 800);
  });
};
