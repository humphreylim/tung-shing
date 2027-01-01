// Joins the calendar page to the phone. It runs before the page's own scripts.
// In the iPhone and Android apps it talks to the app. On the web it offers the Install button.
(() => {
  const ios = window.webkit?.messageHandlers?.shell, droid = window.AndroidShell, app = Boolean(ios || droid);
  const send = m => ios ? ios.postMessage(m) : droid?.post(JSON.stringify(m));
  document.documentElement.classList.toggle('in-app', app);

  if (app) {
    // The app keeps a copy of the page's settings, because a phone short of space may clear web storage.
    const saved = window.SHELL_SAVED ?? JSON.parse(droid?.saved() || '{}');
    for (const k in saved) if (localStorage.getItem(k) === null) localStorage.setItem(k, saved[k]);
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { set.call(this, k, v); if (this === localStorage && String(k).startsWith('tungshing-')) send({ save: [String(k), String(v)] }) };
    send({ save: ['tungshing-lang', localStorage.getItem('tungshing-lang') ?? '"zh"'] });
  }

  addEventListener('DOMContentLoaded', () => {
    // A light tap in the hand whenever a page comes off or goes back.
    if (app) new MutationObserver(list => { if (list.some(m => [...m.addedNodes].some(n => n.classList?.contains('fall')))) send({ tap: 1 }) }).observe(document.body, { childList: true });

    // Privacy and credits, under the page's own About section, which is redrawn at each change of language.
    const about = document.getElementById('about');
    const add = () => {
      if (about.querySelector('.shell-notes')) return;
      const en = document.documentElement.lang === 'en', box = document.createElement('div');
      box.className = 'shell-notes';
      box.innerHTML = en
        ? '<h3>Privacy</h3><p>Everything is worked out on your phone. Your birthday and settings are kept there and are never sent to us or to anyone else. There are no ads and no accounts. <a href="privacy.html">Privacy policy</a> · <a href="support.html">Help and support</a></p>'
        : '<h3>私隱</h3><p>所有資料都在你的手機上計算。你輸入的生日和設定只存在手機內，不會傳送給我們或任何人。沒有廣告，也不用登記。<a href="privacy.html">私隱政策</a> · <a href="support.html">使用說明及支援</a></p>';
      const credits = document.createElement('details');
      credits.innerHTML = `<summary>${en ? 'Credits and licences' : '鳴謝及版權'}</summary><p lang="en">Lunar calendar: lunar-javascript 1.7.9, © 2018 6tail, MIT License. Holiday table: holidays, © Vacanza Team and contributors, MIT License. Typefaces, cut down to the characters used here: Chiron GoRound TC, Yuji Boku, LXGW WenKai TC, Besley, Archivo, Noto Emoji and Noto Sans Symbols, © their authors, SIL Open Font License 1.1; Yellowtail, © Astigmatic, Apache License 2.0. <a href="licences.html">Full licence texts</a></p>`;
      box.append(credits); about.append(box);
    };
    new MutationObserver(add).observe(about, { childList: true }); add();

    if (!app) web();
  });

  // ---------- the web page: one button to install ----------
  let prompt = null, ready = () => { };
  if (!app) addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; ready() });
  function web() {
    navigator.serviceWorker?.register('sw.js');
    const store = document.querySelector('meta[name=app-store]')?.content, iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    if (matchMedia('(display-mode:standalone)').matches || navigator.standalone) return;
    const bar = document.createElement('div'), b = document.createElement('button');
    bar.className = 'install'; bar.append(b); document.body.prepend(bar); bar.hidden = true;
    const words = () => b.innerHTML = document.documentElement.lang === 'en' ? 'Install on this phone' : '安裝到這部手機';
    words(); new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (iphone) { if (store) { bar.hidden = false; b.onclick = () => location.href = store } return }
    ready = () => { bar.hidden = false };
    if (prompt) ready();
    b.onclick = async () => { if (!prompt) return; prompt.prompt(); const { outcome } = await prompt.userChoice; prompt = null; if (outcome === 'accepted') bar.remove(); else bar.hidden = true };
    addEventListener('appinstalled', () => bar.remove());
  }
})();
