// Smart download link for Mahjong Tile Match.
// /play/<source>/ pages set window.SRC; the home page reads ?s=<source>.
(function () {
  var PLAY_ID = "com.fah.mahjong.game.tile.match.blast";
  var IOS_ID = "6779179600";
  // Apple campaign token (App Store Connect provider token). Empty until known.
  var APPLE_PT = "";

  var params = new URLSearchParams(location.search);
  var clean = function (v) { return (v || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 40); };
  var src = clean(window.SRC || params.get("s")) || "direct";
  var content = clean(params.get("c"));

  var ref = "utm_source=" + src + "&utm_medium=organic_social&utm_campaign=mahjong_launch" +
            (content ? "&utm_content=" + content : "");
  var playUrl = "https://play.google.com/store/apps/details?id=" + PLAY_ID +
                "&referrer=" + encodeURIComponent(ref);
  var iosUrl = "https://apps.apple.com/app/apple-store/id" + IOS_ID +
               (APPLE_PT ? "?pt=" + APPLE_PT + "&ct=" + src + "&mt=8" : "");

  var ua = navigator.userAgent || "";
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
              (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var stay = params.has("stay");

  if (!stay && isAndroid) { location.replace(playUrl); }
  else if (!stay && isIOS) { location.replace(iosUrl); }
  else if (window.SRC) {
    // Computers on a /play/ page go to the home page, keeping the source.
    location.replace("/?s=" + src + (content ? "&c=" + content : "") + "&stay");
    return;
  }

  document.documentElement.className += isAndroid ? " android" : isIOS ? " ios" : " desktop";
  document.addEventListener("DOMContentLoaded", function () {
    var a = document.getElementById("android");
    var i = document.getElementById("ios");
    if (a) a.href = playUrl;
    if (i) i.href = iosUrl;
  });
})();
