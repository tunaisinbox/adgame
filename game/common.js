(function () {
  var st = document.createElement('style');
  st.textContent = '#ld{position:fixed;inset:0;z-index:99999;background:#14161a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:sans-serif;transition:opacity .4s}#ld i{width:38px;height:38px;border:4px solid #444;border-top-color:#e8453c;border-radius:50%;animation:ldspin 1s linear infinite}@keyframes ldspin{to{transform:rotate(360deg)}}';
  document.head.appendChild(st);
  var l = document.createElement('div');
  l.id = 'ld'; l.innerHTML = '<i></i><div>読み込み中…</div>';
  document.body.appendChild(l);
  function hide() { l.style.opacity = 0; setTimeout(function () { if (l.parentNode) l.parentNode.removeChild(l); }, 450); }
  var t = setTimeout(hide, 3500);
  addEventListener('load', function () { clearTimeout(t); setTimeout(hide, 300); });

  function fail() {
    if (document.getElementById('er')) return;
    var d = document.createElement('div');
    d.id = 'er';
    d.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.9);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:sans-serif;text-align:center;padding:24px';
    d.innerHTML = '<div style="font-size:24px;font-weight:bold">エラーが発生しました</div><div style="font-size:13px;opacity:.8;line-height:1.7">ページを再読み込みしてください。<br>直らない場合は、ホームに戻ってください。</div><div><button onclick="location.reload()" style="font-size:16px;padding:10px 24px;margin:4px">再読み込み</button> <a href="/" style="color:#fff;margin:8px">ホームへ</a></div>';
    document.body.appendChild(d);
  }
  addEventListener('error', function (e) {
    if (e.filename && e.filename.indexOf(location.origin) === 0) fail();
  });
})();
