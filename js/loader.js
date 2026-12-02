// ===== Loading animation (shared by all pages) =====
// Put your Lottie file here:  animations/loader.json
// Until that file exists, a simple spinner is shown instead.
(function () {
  var ANIMATION_FILE = "animations/loader.json";
  var LOTTIE_SRC = "https://cdn.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie.min.js";

  var loader = document.getElementById("loader");
  var spinner = document.getElementById("loaderSpinner");
  var box = document.getElementById("loaderAnim");
  if (!loader || !box) return;

  var anim = null;

  function startAnimation() {
    if (!window.lottie || loader.hidden) return;
    try {
      anim = window.lottie.loadAnimation({
        container: box,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: ANIMATION_FILE
      });
      // the file loaded: swap the spinner for the animation
      anim.addEventListener("DOMLoaded", function () {
        box.hidden = false;
        if (spinner) spinner.hidden = true;
      });
      // the file is missing or broken: keep the spinner
      anim.addEventListener("data_failed", function () {
        if (anim) anim.destroy();
        anim = null;
      });
    } catch (e) {
      anim = null;
    }
  }

  // load the Lottie player
  var s = document.createElement("script");
  s.src = LOTTIE_SRC;
  s.async = true;
  s.onload = startAnimation;
  document.head.appendChild(s);

  // when the page hides the loader, stop the animation (saves battery)
  new MutationObserver(function () {
    if (loader.hidden && anim) {
      anim.destroy();
      anim = null;
    }
  }).observe(loader, { attributes: true, attributeFilter: ["hidden"] });
})();