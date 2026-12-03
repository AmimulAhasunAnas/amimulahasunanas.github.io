/* Clickjacking defense-in-depth.
   GitHub Pages cannot send X-Frame-Options or a frame-ancestors header,
   and frame-ancestors is ignored in meta CSP. This script breaks out of
   foreign frames; if breakout is blocked (sandboxed iframe), it hides the
   page so there is nothing to clickjack. A header-capable host remains
   the complete fix. */
(function () {
  if (window.top === window.self) return;
  try {
    window.top.location.href = window.self.location.href;
  } catch (e) {
    document.documentElement.style.display = "none";
  }
})();
