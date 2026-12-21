(function () {
  var coins = ["red", "blue", "yellow", "pink", "black", "green"];
  var i = 0;
  var loaded = false;
  function preload(imgs) {
    if (loaded || !imgs.length) return;
    loaded = true;
    imgs.forEach(function (img) {
      var base = img.getAttribute("src").replace(/_[a-z]+\.png$/, "_");
      coins.forEach(function (c) { new Image().src = base + c + ".png"; });
    });
  }
  setInterval(function () {
    var imgs = Array.prototype.slice.call(document.querySelectorAll("img[data-dye]"));
    if (!imgs.length) return;
    preload(imgs);
    i = (i + 1) % coins.length;
    imgs.forEach(function (img) {
      img.setAttribute("src", img.getAttribute("src").replace(/_[a-z]+\.png$/, "_" + coins[i] + ".png"));
    });
  }, 5000);
})();
