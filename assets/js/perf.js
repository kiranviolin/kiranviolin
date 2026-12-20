(function () {
  "use strict";
  var warmed = false;
  function warm() {
    if (warmed) return; warmed = true;
    var l = document.createElement("link");
    l.rel = "preconnect"; l.href = "https://www.youtube.com";
    document.head.appendChild(l);
  }

  // Thumbnail: try a few sizes, then fall back to a plain dark tile (play button still shows).
  function setupThumb(img, id) {
    var tries = ["hqdefault", "mqdefault", "0"], i = 0;
    img.addEventListener("error", function () {
      i++;
      if (i < tries.length) {
        img.src = "https://i.ytimg.com/vi/" + id + "/" + tries[i] + ".jpg";
      } else {
        img.style.display = "none";
        img.parentNode.classList.add("yt-nothumb");
      }
    });
    // an image that already failed before this script ran
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
  }

  document.querySelectorAll(".yt-facade").forEach(function (b) {
    var id = b.getAttribute("data-yt");
    var img = b.querySelector("img");
    if (img) setupThumb(img, id);

    b.addEventListener("pointerenter", warm, { once: true });
    b.addEventListener("focus", warm, { once: true });
    b.addEventListener("click", function () {
      // Opened from a folder (file://): YouTube refuses to embed, so open it on YouTube instead.
      if (location.protocol === "file:") {
        window.open("https://www.youtube.com/watch?v=" + id, "_blank", "noopener");
        return;
      }
      var box = b.parentNode;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube.com/embed/" + id +
        "?autoplay=1&rel=0&playsinline=1&origin=" + encodeURIComponent(location.origin);
      f.title = "YouTube video player";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.allowFullscreen = true;
      box.replaceChild(f, b);
    });
  });
})();

