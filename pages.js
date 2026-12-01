// Pages: Home + Info live together on one scrolling page; every other nav item is its own page with its own transition.
(function () {
  var home = document.getElementById('home'), info = document.getElementById('info');
  if (!home || !info) return;

  // build the combined start page
  var intro = document.createElement('section');
  intro.id = 'intro'; intro.className = 'page';
  home.parentNode.insertBefore(intro, home);
  intro.appendChild(home); intro.appendChild(info);

  var pages = { home: intro, info: intro };
  ['skills', 'work', 'testimonials', 'contact'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.classList.add('page'); pages[id] = el; }
  });
  var ANIM = { intro: 'zoom', skills: 'circle', work: 'wipe', testimonials: 'flip', contact: 'rise' };
  document.body.classList.add('paged');

  // footer at the end of every page
  var f = document.querySelector('footer');
  var uniq = [];
  Object.keys(pages).forEach(function (k) { if (uniq.indexOf(pages[k]) < 0) uniq.push(pages[k]); });
  if (f) uniq.forEach(function (p) {
    var c = f.cloneNode(true);
    [].forEach.call(c.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
    p.appendChild(c);
  });

  var current = null, lastX = '50%', lastY = '50%';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', function (e) { lastX = e.clientX + 'px'; lastY = e.clientY + 'px'; }, true);

  // --- Home -> Info: hero fades/parallaxes away, info content reveals as it scrolls in ---
  var heroContent = home.querySelector('.hero-content');
  var spyId = 'home';
  function updateHero() {
    var y = intro.scrollTop, h = home.offsetHeight || 1, k = Math.min(1, y / (h * 0.7));
    if (heroContent) {
      heroContent.style.opacity = String(1 - k);
      heroContent.style.transform = 'translateY(' + (y * 0.35) + 'px) scale(' + (1 - k * 0.08) + ')';
    }
    return y > h * 0.5 ? 'info' : 'home';
  }
  intro.addEventListener('scroll', function () {
    var id = updateHero();
    if (current && pages[current] === intro && id !== current) {
      current = id; setActive(id);
      try { history.replaceState(null, '', '#' + id); } catch (e) {}
    }
  }, { passive: true });

  var rv = [].slice.call(info.querySelectorAll('.section-title, .about-avatar, .about-text'));
  rv.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i * 0.12) + 's'; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('in-view', e.isIntersecting); });
    }, { root: intro, threshold: 0.2 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in-view'); });

  function setActive(id) {
    [].forEach.call(document.querySelectorAll('.nav-links a'), function (a) {
      a.classList.toggle('active-link', a.getAttribute('href') === '#' + id);
    });
  }
  function animateSkills() { if (window.runSkillAnim) window.runSkillAnim(); }

  function show(id) {
    if (!pages[id] || id === current) return;
    var next = pages[id], prev = current && pages[current];
    if (prev === next) { // Home <-> Info: same page, just scroll
      current = id; setActive(id);
      intro.scrollTo({ top: id === 'info' ? info.offsetTop : 0, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    Object.keys(pages).forEach(function (k) {
      var p = pages[k];
      if (p !== next && p !== prev) p.classList.remove('pg-active', 'pg-top');
      p.className = p.className.replace(/\bpg-in-\w+/g, '').trim();
    });
    next.scrollTop = (next === intro && id === 'info') ? info.offsetTop : 0;
    if (next === intro) updateHero();
    next.style.setProperty('--cx', lastX); next.style.setProperty('--cy', lastY);
    next.classList.add('pg-active', 'pg-top');
    if (prev) prev.classList.remove('pg-top');
    var done = function () {
      next.className = next.className.replace(/\bpg-in-\w+/g, '').trim();
      if (prev && prev !== next) prev.classList.remove('pg-active');
    };
    if (prev && !reduce) {
      next.classList.add('pg-in-' + ANIM[next.id || 'intro']);
      next.addEventListener('animationend', function h(ev) {
        if (ev.target !== next) return;
        next.removeEventListener('animationend', h); done();
      });
    } else done();
    current = id; setActive(id);
    if (id === 'skills') animateSkills();
  }

  function fromHash() {
    var id = (location.hash || '#home').slice(1);
    show(pages[id] ? id : 'home');
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
