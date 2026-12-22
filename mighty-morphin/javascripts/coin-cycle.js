(function () {
  var order = ["red", "blue", "yellow", "pink", "black", "green", "white"];
  var step = 0;
  var cache = {};
  function url(img, coin) {
    return img.getAttribute("src").replace(/_[a-z]+\.png$/, "_" + coin + ".png");
  }
  function preload(img, count) {
    for (var c = 0; c < count; c++) {
      var src = url(img, order[c]);
      if (!cache[src]) {
        cache[src] = new Image();
        cache[src].src = src;
      }
    }
  }
  function run(advance) {
    var imgs = document.querySelectorAll("img[data-coins]");
    if (!imgs.length) return;
    if (advance) step++;
    imgs.forEach(function (img) {
      var count = parseInt(img.getAttribute("data-coins"), 10);
      preload(img, count);
      img.setAttribute("src", url(img, order[step % count]));
    });
  }
  run(false);
  setInterval(function () { run(true); }, 2000);
})();
