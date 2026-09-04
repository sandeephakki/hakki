// ═══════════════════════════════════════════════════
// SPEAKING-AUTO.js — On Stage gallery, zero-touch.
// Upload a photo to assets/speaking/ in the repo (GitHub web UI, drag-drop,
// no PR review needed on main) → it shows up here on next load. No
// index.html edit, no redeploy. Uses GitHub Contents API (public, no auth)
// to list the folder — no caching, so fresh uploads always render.
// ═══════════════════════════════════════════════════
(function () {
  var GH_USER = 'sandeephakki';
  var REPO = 'hakki-in';
  var FOLDER = 'assets/speaking';

  var SpeakingAuto = window.SpeakingAuto = {};

  SpeakingAuto.load = function (onReady) {
    var branches = ['main', 'master'];
    function tryBranch(i) {
      if (i >= branches.length) { onReady(null); return; } // both failed — keep fallback markup
      var url = 'https://api.github.com/repos/' + GH_USER + '/' + REPO + '/contents/' + FOLDER + '?ref=' + branches[i];
      fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (res) { if (!res.ok) throw new Error('gh api error'); return res.json(); })
        .then(function (items) {
          var images = items
            .filter(function (f) { return /\.(jpe?g|png|webp)$/i.test(f.name); })
            .sort(function (a, b) { return a.name.localeCompare(b.name); })
            .map(function (f) { return { url: f.download_url, name: f.name }; });
          onReady(images);
        })
        .catch(function () { tryBranch(i + 1); });
    }
    tryBranch(0);
  };
})();
