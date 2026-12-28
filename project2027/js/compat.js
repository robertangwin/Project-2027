// Classic (non-module) script loaded before the app: fills in newer browser features
// for older iPads/iPhones, and shows a readable message instead of a black screen
// if the app can't start.
(function () {
  if (typeof window.structuredClone !== 'function') {
    // iPadOS/iOS < 15.4: app data is plain JSON, so a JSON round-trip is a faithful copy.
    window.structuredClone = function (v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); };
  }
  // iPadOS/iOS 13: Element.replaceChildren and Blob.text arrived in 14.
  [window.Element, window.Document, window.DocumentFragment].forEach(function (C) {
    if (C && !C.prototype.replaceChildren) {
      C.prototype.replaceChildren = function () { while (this.firstChild) this.removeChild(this.firstChild); this.append.apply(this, arguments); };
    }
  });
  if (window.Blob && !Blob.prototype.text) {
    Blob.prototype.text = function () { var b = this; return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsText(b); }); };
  }
  // Flexbox gap arrived in Safari 14.1: detect it and let the stylesheet add margins instead.
  try {
    var t = document.createElement('div'); t.style.display = 'flex'; t.style.flexDirection = 'column'; t.style.rowGap = '1px';
    t.appendChild(document.createElement('div')); t.appendChild(document.createElement('div'));
    document.documentElement.appendChild(t);
    if (t.scrollHeight !== 1) document.documentElement.className += ' no-flexgap';
    t.parentNode.removeChild(t);
  } catch (e) { /* ignore */ }
  function show(title, detail) {
    if (document.querySelector('.topbar')) return; // app already running
    var el = document.getElementById('app');
    if (!el) return;
    el.innerHTML = '';
    var box = document.createElement('div');
    box.setAttribute('style', 'max-width:520px;margin:15vh auto 0;padding:24px;font-family:-apple-system,system-ui,sans-serif;color:#ecebe6;line-height:1.5');
    var h = document.createElement('h1'); h.textContent = title; h.setAttribute('style', 'color:#ff8a1e;font-size:22px;margin:0 0 12px');
    var p = document.createElement('p'); p.textContent = detail;
    var ua = document.createElement('p'); ua.textContent = 'Device: ' + navigator.userAgent; ua.setAttribute('style', 'font-size:12px;color:#9aa0a6;word-break:break-word');
    box.appendChild(h); box.appendChild(p); box.appendChild(ua); el.appendChild(box);
  }
  window.addEventListener('error', function (e) {
    var msg = (e && e.message) || 'Unknown error';
    if (/SyntaxError|Unexpected token|Unexpected identifier|Invalid regular expression/i.test(msg)) {
      show('This device needs a software update', 'PROJECT 2027 needs iPadOS / iOS 14 or later. Update in Settings → General → Software Update. If no update is offered, this device is too old to run the app. (' + msg + ')');
    } else {
      show('PROJECT 2027 could not start', 'Error: ' + msg + '. Close the app and reopen it. If this keeps happening, send a screenshot of this screen.');
    }
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason; show('PROJECT 2027 could not start', 'Error: ' + ((r && (r.message || r)) || 'unknown') + '. Close the app and reopen it. If this keeps happening, send a screenshot of this screen.');
  });
  setTimeout(function () {
    show('Still loading…', 'If this message stays, close the app completely and reopen it while connected to the internet. Older iPads need iPadOS 14 or later.');
  }, 12000);
})();
