// Photo intro: the childhood photo appears first, then the name, then everything fades into the site (once per session).
(function () {
    var root = document.documentElement;
    function done() { root.classList.remove('intro-playing'); }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = false; try { seen = !!sessionStorage.getItem('introSeen'); } catch (e) {}
    if (seen || C.get('introEnabled', 'en') === '0' || reduce) { done(); return; }
    try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    var s = document.createElement('div');
    s.id = 'introSplash';
    s.innerHTML = '<div class="ip"></div><div class="in">' + esc(C.get('heroTitle')) + '</div><div class="skip">' + esc(C.t('skip')) + '</div>';
    document.body.appendChild(s);
    var ended = false;
    function end() {
        if (ended) return; ended = true;
        s.classList.add('out');
        setTimeout(done, 350);
        setTimeout(function () { s.remove(); }, 1200);
    }
    s.addEventListener('click', end);
    setTimeout(end, 4300);
})();
