// ===== ADMIN AUTH =====
AUTH.check().then(function (ok) {
    if (!ok) { window.location.href = 'login.html'; }
    else { try { localStorage.setItem('adminSeen', '1'); } catch (e) {} var h = document.getElementById('authHide'); if (h) h.remove(); }
});

function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function readMany(files, max, cb) {
    var out = [], i = 0, arr = [].slice.call(files || []);
    if (!arr.length) return cb(out);
    (function next() {
        if (i >= arr.length) return cb(out);
        C.readImage(arr[i++], max, function (d) { out.push(d); next(); });
    })();
}
var CAT = { branding: 'Brand Identity', social: 'Social Media', packaging: 'Packaging', video: 'Video & Motion', carousel: 'Carousel' };

function showToast(message) {
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(function () { toast.classList.add('in'); }, 50);
    setTimeout(function () { toast.classList.remove('in'); }, 3000);
    setTimeout(function () { toast.remove(); }, 3400);
}

// ===== Tabs =====
function switchTab(id) {
    $$('.admin-menu li[data-tab]').forEach(function (li) { li.classList.toggle('active', li.getAttribute('data-tab') === id); });
    $$('.admin-section').forEach(function (s) { s.classList.toggle('active-section', s.id === id); });
    var sec = document.getElementById(id);
    $$('form.admin-form', sec).forEach(loadForm);
    if (id === 'manage-projects') renderManageProjects();
    if (id === 'publish-section') { pubStatus(); ghLoad(); }
    window.scrollTo(0, 0);
}
$$('.admin-menu li[data-tab]').forEach(function (li) { li.addEventListener('click', function () { switchTab(li.getAttribute('data-tab')); }); });

var logout = document.createElement('li');
logout.className = 'logout';
logout.innerHTML = '<i class="fas fa-sign-out-alt"></i> <span>Logout</span>';
logout.onclick = function () { AUTH.logout(); localStorage.removeItem('adminSeen'); window.location.href = 'index.html'; };
$('.admin-menu').appendChild(logout);

// ===== Generic bilingual forms (data-key / data-lang) =====
function loadForm(form) {
    $$('[data-key]', form).forEach(function (el) {
        var k = el.getAttribute('data-key'), l = el.getAttribute('data-lang') || 'en';
        if (el.hasAttribute('data-list')) el.value = C.listToText(k, l);
        else if (el.type === 'checkbox') el.checked = C.raw(k, 'en') !== '0';
        else el.value = C.raw(k, l);
    });
    $$('[data-prev]', form).forEach(function (im) { setPrev(im.getAttribute('data-prev')); });
    var r = $('input[type=range]', form); if (r) $('#bgVal').textContent = r.value;
}
function setPrev(key) {
    var im = $('[data-prev="' + key + '"]');
    if (!im) return;
    var v = C.ST(key);
    im.src = v || (key === 'introPhoto' ? 'bg-2003.jpg' : 'omar-casual.jpg');
}
$$('form.admin-form[id$="Form"]').forEach(function (form) {
    if (!$('[data-key]', form)) return;
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;
        $$('[data-key]', form).forEach(function (el) {
            var k = el.getAttribute('data-key'), l = el.getAttribute('data-lang') || 'en', sk = C.sk(k, l);
            if (el.hasAttribute('data-list')) {
                var arr = C.textToList(k, el.value);
                if (arr.length) ok = C.SET(sk, JSON.stringify(arr)) && ok; else C.DEL(sk);
            } else if (el.type === 'checkbox') { C.SET(sk, el.checked ? '1' : '0'); }
            else { var v = el.value.trim(); if (v) C.SET(sk, v); else C.DEL(sk); }
        });
        showToast(ok ? '✅ Saved! Going live for visitors...' : '⚠️ Could not save (storage is full).');
    });
    var rb = $('[data-reset]', form);
    if (rb) rb.addEventListener('click', function () {
        if (!confirm('Reset this section to the original content?')) return;
        $$('[data-key]', form).forEach(function (el) { var k = el.getAttribute('data-key'); C.DEL(k); C.DEL(k + '_ar'); });
        $$('[data-image]', form).forEach(function (el) { C.DEL(el.getAttribute('data-image')); });
        loadForm(form);
        showToast('↩️ Reset to default');
    });
});
var range = $('input[type=range][data-key="bgIntensity"]');
if (range) range.addEventListener('input', function () { $('#bgVal').textContent = range.value; });

// Image uploads (intro photo, profile photo)
$$('[data-image]').forEach(function (inp) {
    inp.addEventListener('change', function () {
        var f = inp.files[0]; if (!f) return;
        var key = inp.getAttribute('data-image');
        C.readImage(f, parseInt(inp.getAttribute('data-max'), 10) || 1200, function (data) {
            if (C.SET(key, data)) { setPrev(key); showToast('✅ Image saved'); } else showToast('⚠️ Image too large for storage');
        });
        inp.value = '';
    });
});
$$('[data-remove-image]').forEach(function (b) {
    b.addEventListener('click', function () { var k = b.getAttribute('data-remove-image'); C.DEL(k); setPrev(k); showToast('↩️ Back to the default image'); });
});

// ===== Projects =====
function isVideoLink(v) { return /^(https?:\/\/|works\/|\/)/i.test(v) || /\.(mp4|webm|mov)$/i.test(v); }
var wImages = $('#wImages');
if (wImages) wImages.addEventListener('change', function () { $('#wImagesName').textContent = wImages.files.length ? wImages.files.length + ' image(s) selected' : 'Click to upload several images'; });
var wImage = $('#wImage');
if (wImage) wImage.addEventListener('change', function () { $('#wImageName').textContent = wImage.files[0] ? wImage.files[0].name : 'Click to upload'; });

$('#workForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var file = $('#wImage').files[0];
    if (!file) { showToast('⚠️ Please choose a cover image'); return; }
    C.readImage(file, 1100, function (data) {
      readMany($('#wImages').files, 1100, function (extra) {
        var video = $('#wVideo').value.trim();
        var p = { id: Date.now(), title: $('#wTitle').value.trim(), title_ar: $('#wTitleAr').value.trim(), category: $('#wCategory').value,
                  desc: $('#wDesc').value.trim(), desc_ar: $('#wDescAr').value.trim(), image: data };
        if (video) p.video = video;
        if ($('#wOld').checked) p.old = true;
        if (extra.length) p.images = extra;
        var list = C.projects(); list.unshift(p);
        if (C.saveProjects(list)) { showToast('✅ Project added. Publish it from the last tab to show it to visitors.'); $('#workForm').reset(); $('#wImageName').textContent = 'Click to upload'; $('#wImagesName').textContent = 'Click to upload several images'; }
        else showToast('⚠️ Storage is full. Delete some uploaded projects first.');
      });
    });
});

function renderManageProjects() {
    var body = $('#projectsTableBody'), empty = $('#emptyProjects'), table = $('#projectsTable');
    var list = C.projects();
    body.innerHTML = '';
    if (!list.length) { empty.classList.add('show'); table.style.display = 'none'; return; }
    empty.classList.remove('show'); table.style.display = 'table';
    list.forEach(function (p, i) {
        var tr = document.createElement('tr');
        tr.innerHTML = '<td><img src="' + esc(p.image) + '" class="project-thumb" alt=""></td>' +
            '<td><b>' + esc(p.title) + '</b>' + (p.title_ar ? '<br><span class="ar-sub" dir="rtl">' + esc(p.title_ar) + '</span>' : '') + '</td>' +
            '<td><span class="project-category">' + esc(CAT[p.category] || p.category) + '</span>' + (p.old ? ' <span class="ar-sub">· earlier</span>' : '') + '</td>' +
            '<td>' + (p.video ? '<i class="fas fa-play-circle"></i> Video' : '<i class="fas fa-image"></i> Image') + ((p.images && p.images.length) ? ' <span class="ar-sub">+' + p.images.length + '</span>' : '') + '</td>' +
            '<td class="acts"><button class="action-btn" data-up="' + i + '" title="Move up">▲</button><button class="action-btn" data-down="' + i + '" title="Move down">▼</button>' +
            '<button class="action-btn edit-btn" data-edit="' + p.id + '"><i class="fas fa-pen"></i> Edit</button>' +
            '<button class="action-btn delete-btn" data-del="' + p.id + '"><i class="fas fa-trash"></i> Delete</button></td>';
        body.appendChild(tr);
    });
}
$('#projectsTableBody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var list = C.projects();
    if (b.hasAttribute('data-del')) {
        if (!confirm('Delete this project?')) return;
        C.saveProjects(list.filter(function (p) { return String(p.id) !== b.getAttribute('data-del'); }));
        renderManageProjects(); showToast('🗑️ Project deleted');
    } else if (b.hasAttribute('data-edit')) {
        var p = list.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]; if (!p) return;
        $('#eId').value = p.id; $('#eTitle').value = p.title || ''; $('#eTitleAr').value = p.title_ar || '';
        $('#eCategory').value = p.category; $('#eOld').checked = !!p.old; $('#eVideo').value = p.video || '';
        $('#eDesc').value = p.desc || ''; $('#eDescAr').value = p.desc_ar || ''; $('#eImage').value = ''; $('#eImages').value = '';
        editImgs = (p.images || []).slice(); renderEditGallery();
        $('#editModal').classList.add('show-modal');
    } else {
        var i = parseInt(b.getAttribute('data-up') || b.getAttribute('data-down'), 10), j = b.hasAttribute('data-up') ? i - 1 : i + 1;
        if (j < 0 || j >= list.length) return;
        var t = list[i]; list[i] = list[j]; list[j] = t;
        C.saveProjects(list); renderManageProjects();
    }
});
var editImgs = [];
function renderEditGallery() {
    $('#eGallery').innerHTML = editImgs.map(function (u, i) { return '<div class="gal-item"><img src="' + esc(u) + '" alt=""><button type="button" data-rm="' + i + '">&times;</button></div>'; }).join('') || '<span class="ar-sub">No extra images yet.</span>';
}
$('#eGallery').addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (!b) return; editImgs.splice(parseInt(b.getAttribute('data-rm'), 10), 1); renderEditGallery(); });
$('#eImages').addEventListener('change', function () { var inp = this; readMany(inp.files, 1100, function (arr) { editImgs = editImgs.concat(arr); renderEditGallery(); inp.value = ''; }); });
$('#eCancel').addEventListener('click', function () { $('#editModal').classList.remove('show-modal'); });
$('#editModal').addEventListener('click', function (e) { if (e.target === this) this.classList.remove('show-modal'); });
$('#editForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var list = C.projects(), id = $('#eId').value;
    var p = list.filter(function (x) { return String(x.id) === id; })[0]; if (!p) return;
    function finish(img) {
        p.title = $('#eTitle').value.trim(); p.title_ar = $('#eTitleAr').value.trim(); p.category = $('#eCategory').value;
        p.desc = $('#eDesc').value.trim(); p.desc_ar = $('#eDescAr').value.trim();
        var v = $('#eVideo').value.trim(); if (v) p.video = v; else delete p.video;
        if (img) p.image = img;
        if ($('#eOld').checked) p.old = true; else delete p.old;
        if (editImgs.length) p.images = editImgs.slice(); else delete p.images;
        if (C.saveProjects(list)) { $('#editModal').classList.remove('show-modal'); renderManageProjects(); showToast('✏️ Project updated'); }
        else showToast('⚠️ Storage is full');
    }
    var f = $('#eImage').files[0];
    if (f) C.readImage(f, 1100, finish); else finish(null);
});

// ===== Publish to visitors =====
var NOEXPORT = { adminSeen: 1, gh_repo: 1, gh_branch: 1, gh_path: 1, gh_token: 1, lang: 1, portfolioVer: 1, adminSeeded: 1, authFails: 1, authLockUntil: 1, isLoggedIn: 1 };
function buildExport() {
    C.projects();
    var o = {};
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (!NOEXPORT[k]) o[k] = localStorage.getItem(k); }
    return o;
}
function stable(o) { return JSON.stringify(Object.keys(o || {}).sort().map(function (k) { return [k, o[k]]; })); }
function pubStatus() {
    var el = $('#pubStatus'), cur = buildExport(), pub = C.PUB;
    var same = pub ? stable(cur) === stable(pub) : false;
    el.className = 'pub-status ' + (same ? 'ok' : 'warn');
    el.innerHTML = same ? '<i class="fas fa-circle-check"></i> Visitors see exactly what is in the admin.' : '<i class="fas fa-triangle-exclamation"></i> ' + (pub ? 'You have changes that visitors can not see yet. Publish them.' : 'Nothing is published yet, visitors see the built-in content. Publish when you are ready.');
}
function publishedText() {
    return '// Generated by the admin panel on ' + new Date().toISOString() + '\n// Upload this file next to index.html to publish your changes.\nwindow.PUBLISHED = ' + JSON.stringify(buildExport()) + ';\n';
}
$('#pubDownload').addEventListener('click', function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([publishedText()], { type: 'text/javascript' }));
    a.download = 'published.js';
    document.body.appendChild(a); a.click(); a.remove();
    showToast('⬇️ published.js downloaded. Upload it to your site folder.');
});
$('#pubImport').addEventListener('change', function () {
    var f = this.files[0], inp = this; if (!f) return;
    var fr = new FileReader();
    fr.onload = function () {
        try {
            var s = fr.result, i = s.indexOf('{'), j = s.lastIndexOf('}');
            var obj = JSON.parse(s.slice(i, j + 1));
            if (!confirm('Replace the content in this browser with the one from this file?')) return;
            Object.keys(buildExportKeys()).forEach(function (k) { localStorage.removeItem(k); });
            Object.keys(obj).forEach(function (k) { localStorage.setItem(k, String(obj[k])); });
            localStorage.setItem('portfolioVer', '7');
            showToast('✅ Restored'); switchTab('publish-section');
        } catch (e) { showToast('⚠️ This file could not be read'); }
        inp.value = '';
    };
    fr.readAsText(f);
});
function buildExportKeys() { var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (!NOEXPORT[k]) o[k] = 1; } return o; }


// ===== One-click publish through the GitHub API =====
function ghGet(k) { return localStorage.getItem('gh_' + k) || ''; }
function ghLoad() { $('#ghRepo').value = ghGet('repo'); $('#ghBranch').value = ghGet('branch') || 'main'; $('#ghPath').value = ghGet('path') || 'published.js'; $('#ghToken').value = ghGet('token'); }
function b64(str) {
    var bytes = new TextEncoder().encode(str), bin = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(bin);
}
function ghMsg(kind, html) { var m = $('#ghMsg'); m.className = 'pub-status ' + kind; m.innerHTML = html; m.style.display = 'flex'; }
async function ghError(r) {
    var j = {}; try { j = await r.json(); } catch (e) {}
    if (r.status === 401) return 'The token was rejected. Check that it is correct and not expired.';
    if (r.status === 403 || r.status === 404) return 'GitHub says no (' + r.status + '). Check the repository name and that the token has "Contents: Read and write" on this repository.';
    return (j.message || ('Error ' + r.status));
}
// Core publish routine (used by the Publish button AND by auto-publish after every save)
var ghBusy = false, ghAgain = false;
async function ghPublishNow(auto) {
    var repo = (($('#ghRepo') && $('#ghRepo').value.trim()) || ghGet('repo')).replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, ''),
        branch = (($('#ghBranch') && $('#ghBranch').value.trim()) || ghGet('branch') || 'main'),
        path = ((($('#ghPath') && $('#ghPath').value.trim()) || ghGet('path') || 'published.js')).replace(/^\//, ''),
        token = (($('#ghToken') && $('#ghToken').value.trim()) || ghGet('token'));
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo) || !token) {
        if (auto) { if (!window._ghHinted) { window._ghHinted = 1; showToast('ℹ️ Saved on this browser only. Fill the GitHub details in the Publish tab once, and every save will go live automatically.'); } }
        else ghMsg('warn', '<i class="fas fa-triangle-exclamation"></i> ' + (!token ? 'Paste your GitHub token first.' : 'Write the repository as owner/name.'));
        return;
    }
    if (ghBusy) { ghAgain = true; return; }
    ghBusy = true;
    localStorage.setItem('gh_repo', repo); localStorage.setItem('gh_branch', branch); localStorage.setItem('gh_path', path); localStorage.setItem('gh_token', token);
    var btn = $('#ghPublish'); if (btn) btn.disabled = true;
    if (!auto || $('#ghMsg')) ghMsg('ok', '<i class="fas fa-spinner fa-spin"></i> Publishing...');
    try {
        var hdr = { 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json' };
        var dir = path.indexOf('/') > -1 ? path.slice(0, path.lastIndexOf('/')) : '', base = path.slice(path.lastIndexOf('/') + 1);
        var listUrl = 'https://api.github.com/repos/' + repo + '/contents' + (dir ? '/' + dir.split('/').map(encodeURIComponent).join('/') : '') + '?ref=' + encodeURIComponent(branch);
        var lr = await fetch(listUrl, { headers: hdr, cache: 'no-store' });
        var sha = null;
        if (lr.ok) { var list = await lr.json(); (Array.isArray(list) ? list : []).forEach(function (f) { if (f.name === base) sha = f.sha; }); }
        else if (lr.status !== 404) throw new Error(await ghError(lr));
        var body = { message: 'Publish site content from admin', content: b64(publishedText()), branch: branch };
        if (sha) body.sha = sha;
        var pr = await fetch('https://api.github.com/repos/' + repo + '/contents/' + path.split('/').map(encodeURIComponent).join('/'), { method: 'PUT', headers: Object.assign({ 'Content-Type': 'application/json' }, hdr), body: JSON.stringify(body) });
        if (!pr.ok) throw new Error(await ghError(pr));
        ghMsg('ok', '<i class="fas fa-circle-check"></i> Published. Visitors will see it in about a minute, once your host redeploys.');
        showToast(auto ? '🚀 Live for visitors (in ~1 min)' : '🚀 Published to GitHub');
    } catch (e) {
        ghMsg('warn', '<i class="fas fa-triangle-exclamation"></i> ' + esc(e.message || 'Could not publish.'));
        if (auto) showToast('⚠️ Auto-publish failed: ' + (e.message || 'error'));
    }
    ghBusy = false; if (btn) btn.disabled = false;
    if (ghAgain) { ghAgain = false; ghPublishNow(true); }
}
$('#ghPublish').addEventListener('click', function () { ghPublishNow(false); });

// Auto-publish: every save in the admin goes to visitors by itself (debounced)
var apTimer = null;
function autoPublish() { clearTimeout(apTimer); apTimer = setTimeout(function () { ghPublishNow(true); }, 2500); }
['SET', 'DEL', 'saveProjects'].forEach(function (fn) {
    var orig = C[fn];
    C[fn] = function (k) {
        var r = orig.apply(C, arguments);
        if (fn === 'saveProjects' || !/^(gh_|lang$|adminSeeded|portfolioVer|auth)/.test(String(k))) autoPublish();
        return r;
    };
});
$('#ghForget').addEventListener('click', function () { localStorage.removeItem('gh_token'); $('#ghToken').value = ''; showToast('Token removed from this browser'); });

// start on the first tab
switchTab('site-settings');

