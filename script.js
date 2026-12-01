// ===== Site logic (bilingual) =====
var ICONS = { behance: 'fa-behance', linkedin: 'fa-linkedin-in', instagram: 'fa-instagram', dribbble: 'fa-dribbble', facebook: 'fa-facebook-f', whatsapp: 'fa-whatsapp', youtube: 'fa-youtube', tiktok: 'fa-tiktok', x: 'fa-x-twitter', twitter: 'fa-x-twitter' };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function nf(n) { return C.lang() === 'ar' ? Number(n).toLocaleString('ar-EG') : String(n); }
var RING = 2 * Math.PI * 52;

function loadSiteData() {
    var L = C.lang();
    document.title = C.get('siteTitle');
    [].forEach.call(document.querySelectorAll('[data-bind]'), function (el) {
        el.textContent = C.get(el.getAttribute('data-bind')).replace(/&copy;/g, '©');
    });
    C.applyI18n();
    var tg = document.getElementById('langToggle');
    if (tg) tg.textContent = C.t('lang_switch');

    // socials
    var socials = C.list('heroSocials', 'en');
    var html = socials.map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" class="social-icon" aria-label="' + esc(s.platform) + '"><i class="fab ' + (ICONS[s.platform.toLowerCase()] || 'fa-globe') + '"></i></a>';
    }).join('');
    document.getElementById('heroSocials').innerHTML = html;
    document.getElementById('contactSocials').innerHTML = html;

    // about
    document.getElementById('cvBtn').href = C.get('cvLink', 'en') || '#';
    var pp = C.ST('profilePhoto'); if (pp) document.getElementById('profilePhoto').src = pp;

    // software rings
    var tools = C.list('toolsList');
    document.getElementById('toolsGrid').innerHTML = tools.map(function (s) {
        return '<div class="tool' + (s.percent >= 80 ? ' hi' : '') + '"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true">' +
            '<defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent-color)"/><stop offset="1" stop-color="#0088ff"/></linearGradient></defs>' +
            '<circle class="ring-bg" cx="60" cy="60" r="52"/>' +
            '<circle class="ring-progress" cx="60" cy="60" r="52" data-progress="' + s.percent + '" style="stroke-dasharray:' + RING + ';stroke-dashoffset:' + RING + '" transform="rotate(-90 60 60)"/></svg>' +
            '<span class="ring-num">' + nf(s.percent) + '%</span></div><div class="tool-name">' + esc(s.name) + '</div></div>';
    }).join('');

    // design skill bars
    document.getElementById('skillsGrid').innerHTML = C.list('skillsList').map(function (s) {
        return '<div class="skill-item"><div class="skill-header"><span class="skill-name">' + esc(s.name) + '</span><span class="skill-percent">' + nf(s.percent) + '%</span></div>' +
            '<div class="skill-bar"><div class="skill-progress" data-progress="' + s.percent + '"></div></div></div>';
    }).join('');

    // testimonials
    document.getElementById('testimonialsContainer').innerHTML = C.list('testimonialsList').map(function (t) {
        return '<div class="testimonial-card"><div class="testimonial-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>' +
            '<p class="testimonial-text">"' + esc(t.text) + '"</p>' +
            '<div class="testimonial-author"><div class="author-avatar"><i class="fas fa-user-circle"></i></div><div class="author-info"><h4>' + esc(t.name) + '</h4><span>' + esc(t.title) + (t.company ? ', ' + esc(t.company) : '') + '</span></div></div></div>';
    }).join('');

    // contact
    var email = C.get('siteEmail', 'en'), phone = C.get('sitePhone', 'en');
    var e = document.getElementById('siteEmail'); e.textContent = email; e.href = 'mailto:' + email;
    var p = document.getElementById('sitePhone'); p.textContent = phone; p.href = 'tel:' + phone.replace(/[^\d+]/g, '');
}

// rings + bars animation (also called by pages.js when the Skills page opens)
window.runSkillAnim = function () {
    [].forEach.call(document.querySelectorAll('.skill-progress'), function (b) {
        b.style.transition = 'none'; b.style.width = '0'; void b.offsetWidth; b.style.transition = '';
        requestAnimationFrame(function () { b.style.width = b.getAttribute('data-progress') + '%'; });
    });
    [].forEach.call(document.querySelectorAll('.ring-progress'), function (r) {
        var pct = parseInt(r.getAttribute('data-progress'), 10) || 0;
        r.style.transition = 'none'; r.style.strokeDashoffset = RING; void r.getBoundingClientRect(); r.style.transition = '';
        requestAnimationFrame(function () { r.style.strokeDashoffset = RING * (1 - pct / 100); });
        var num = r.closest('.ring').querySelector('.ring-num'), t0 = null;
        (function step(ts) {
            if (t0 === null) t0 = ts;
            var k = Math.min(1, (ts - t0) / 1500);
            num.textContent = nf(Math.round(pct * (1 - Math.pow(1 - k, 3)))) + '%';
            if (k < 1) requestAnimationFrame(step);
        })(performance.now());
    });
};

var savedProjects = C.projects();
loadSiteData();

// ===== Language toggle =====
var langToggle = document.getElementById('langToggle');
if (langToggle) langToggle.addEventListener('click', function () {
    C.setLang(C.lang() === 'ar' ? 'en' : 'ar');
    loadSiteData();
    renderProjects(currentFilter);
    if (window.runSkillAnim) window.runSkillAnim();
});

// ===== Hamburger =====
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');
if (hamburger) {
    hamburger.addEventListener('click', function () { hamburger.classList.toggle('active'); navLinks.classList.toggle('active'); });
    [].forEach.call(document.querySelectorAll('.nav-links a, .lang-btn'), function (a) {
        a.addEventListener('click', function () { hamburger.classList.remove('active'); navLinks.classList.remove('active'); });
    });
}

// ===== Skills animation (non-paged fallback) =====
var skillsSection = document.querySelector('.skills');
if (skillsSection && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { window.runSkillAnim(); so.unobserve(en.target); } });
    }, { threshold: 0.3 });
    so.observe(skillsSection);
}

// ===== Back to top =====
var backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', function () { backToTop.classList.toggle('show', window.scrollY > 400); });
    backToTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

// ===== Portfolio =====
var gridContainer = document.getElementById('portfolioGrid');
var modal = document.getElementById('projectModal');
var closeModal = document.querySelector('.close-modal');
var currentFilter = 'all';
var observer = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) en.target.classList.add('show'); }); });

function renderProjects(filter) {
    currentFilter = filter || 'all';
    var ar = C.lang() === 'ar';
    gridContainer.innerHTML = '';
    var list = currentFilter === 'all' ? savedProjects : savedProjects.filter(function (p) { return currentFilter === 'earlier' ? !!p.old : p.category === currentFilter; });
    if (!list.length) { gridContainer.innerHTML = '<div class="empty-state"><p>' + esc(C.t(currentFilter === 'carousel' ? 'empty_carousel' : 'empty_cat')) + '</p></div>'; return; }
    list.forEach(function (project) {
        var title = (ar && project.title_ar) || project.title, desc = (ar && project.desc_ar) || project.desc || '';
        var card = document.createElement('div');
        card.className = 'project-card hidden' + (project.video ? ' is-video' : '');
        card.innerHTML = '<div class="project-image" style="background-image:url(\'' + String(project.image).replace(/'/g, "%27") + '\');">' + (project.old ? '<span class="badge-old">' + esc(C.t('badge_old')) + '</span>' : '') + '</div>' +
            '<div class="project-info"><h3>' + esc(title) + '</h3><p>' + esc(desc.length > 50 ? desc.substring(0, 50) + '...' : desc) + '</p></div>';
        card.addEventListener('click', function () { openProject(project); });
        gridContainer.appendChild(card);
    });
    [].forEach.call(document.querySelectorAll('.hidden'), function (el) { observer.observe(el); });
}

function embedUrl(u) {
    var m = String(u).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/);
    if (m) return 'https://www.youtube.com/embed/' + m[1] + '?autoplay=1&rel=0';
    m = String(u).match(/vimeo\.com\/(\d+)/);
    if (m) return 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1';
    return null;
}
function stopMedia() {
    var v = document.getElementById('modalVideo'), f = document.getElementById('modalFrame');
    if (v) { v.pause(); v.removeAttribute('src'); }
    if (f) f.removeAttribute('src');
}
var galList = [], galIdx = 0;
function showGal(i) {
    if (!galList.length) return;
    galIdx = (i + galList.length) % galList.length;
    var img = document.getElementById('modalImage'), vid = document.getElementById('modalVideo'), fr = document.getElementById('modalFrame');
    stopMedia(); vid.style.display = 'none'; fr.style.display = 'none';
    img.src = galList[galIdx]; img.style.display = 'block';
    [].forEach.call(document.querySelectorAll('#modalGallery img'), function (th, k) { th.classList.toggle('on', k === galIdx); });
    var cnt = document.getElementById('mCount'); cnt.textContent = (galIdx + 1) + ' / ' + galList.length;
}
function openProject(project) {
    var ar = C.lang() === 'ar';
    var img = document.getElementById('modalImage'), vid = document.getElementById('modalVideo'), fr = document.getElementById('modalFrame');
    var strip = document.getElementById('modalGallery'), prev = document.getElementById('mPrev'), next = document.getElementById('mNext');
    stopMedia();
    img.style.display = 'none'; vid.style.display = 'none'; fr.style.display = 'none';
    var extra = (project.images || []).filter(Boolean);
    galList = project.video ? extra.slice() : [project.image].concat(extra);
    var emb = project.video ? embedUrl(project.video) : null;
    if (emb) { fr.src = emb; fr.style.display = 'block'; }
    else if (project.video) { vid.poster = project.image; vid.src = project.video; vid.style.display = 'block'; vid.play().catch(function () {}); }
    else { img.src = project.image; img.style.display = 'block'; galIdx = 0; }
    var multi = galList.length > 1 || (project.video && galList.length > 0);
    strip.innerHTML = multi ? galList.map(function (u, k) { return '<img src="' + String(u).replace(/"/g, '&quot;') + '" alt="" loading="lazy" data-i="' + k + '"' + (k === 0 && !project.video ? ' class="on"' : '') + '>'; }).join('') : '';
    strip.style.display = multi ? 'flex' : 'none';
    var showNav = multi && !project.video;
    prev.style.display = next.style.display = showNav ? 'block' : 'none';
    var cnt = document.getElementById('mCount'); cnt.style.display = showNav ? 'block' : 'none'; if (showNav) cnt.textContent = '1 / ' + galList.length;
    var tag = document.getElementById('modalTag'); tag.textContent = project.old ? C.t('badge_old') : ''; tag.style.display = project.old ? 'inline-block' : 'none';
    document.getElementById('modalTitle').innerText = (ar && project.title_ar) || project.title;
    document.getElementById('modalDesc').innerText = (ar && project.desc_ar) || project.desc || '';
    modal.classList.add('show-modal');
    modal.querySelector('.modal-content').scrollTop = 0;
}
document.getElementById('modalGallery').addEventListener('click', function (e) {
    var t = e.target.closest('img'); if (t) showGal(parseInt(t.getAttribute('data-i'), 10));
});
(function () {
    var m = document.querySelector('.modal-media'), x0 = null;
    m.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    m.addEventListener('touchend', function (e) {
        if (x0 === null || galList.length < 2 || document.getElementById('modalImage').style.display === 'none') return;
        var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) showGal(galIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
})();
document.getElementById('mPrev').addEventListener('click', function () { showGal(galIdx - 1); });
document.getElementById('mNext').addEventListener('click', function () { showGal(galIdx + 1); });
document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('show-modal') || document.getElementById('modalImage').style.display === 'none') return;
    if (e.key === 'ArrowLeft') showGal(galIdx - 1); else if (e.key === 'ArrowRight') showGal(galIdx + 1);
});
function closeProjectModal() { modal.classList.remove('show-modal'); stopMedia(); }
closeModal.addEventListener('click', closeProjectModal);
window.addEventListener('click', function (e) { if (e.target === modal) closeProjectModal(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeProjectModal(); });

var filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderProjects(btn.getAttribute('data-filter'));
    });
});
renderProjects('all');

// ===== Contact form: opens the visitor's email app with the message ready =====
var contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var body = document.getElementById('cfMessage').value + '\n\n— ' + document.getElementById('cfName').value + ' (' + document.getElementById('cfEmail').value + ')';
    var url = 'mailto:' + C.get('siteEmail', 'en') + '?subject=' + encodeURIComponent(document.getElementById('cfSubject').value) + '&body=' + encodeURIComponent(body);
    showToast('✅ ' + C.t('toast_sent'));
    window.location.href = url;
    this.reset();
});

function showToast(message) {
    var toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:20px;right:20px;left:auto;background:#00f3ff;color:#000;padding:15px 25px;border-radius:12px;font-weight:700;box-shadow:0 5px 15px rgba(0,243,255,.3);z-index:9999;transform:translateY(100px);opacity:0;transition:all .3s ease;max-width:90vw';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(function () { toast.style.transform = 'translateY(0)'; toast.style.opacity = '1'; }, 100);
    setTimeout(function () { toast.style.transform = 'translateY(100px)'; toast.style.opacity = '0'; }, 3200);
    setTimeout(function () { toast.remove(); }, 3600);
}
