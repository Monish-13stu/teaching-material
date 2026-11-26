
const $ = s => document.querySelector(s);

const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const P = {
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    cap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    pack: '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/>',
    board: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    sigma: '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>'
};

const ic = (n, s = 18) =>
    `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

const SUBJECTS = [
    ["CSE111", "laptop", "Orientation to Computing"],
    ["CSE326", "cpu", "Internet of Things"],
    ["INT 108", "code", "Python"],
    ["INT 335", "bulb", "Design Thinking"],
    ["MTH165", "sigma", "Mathematics"],
    ["MEC 136", "wrench", "Mechanical Engineering"]
];

function slide(d) {
    const t = $('#trk');
    if (t) t.scrollBy({
        left: d * (t.firstElementChild ? t.firstElementChild.offsetWidth + 14 : 260),
        behavior: 'smooth'
    });
}

/* Storage helpers */

const mem = {}, smem = {};

const get = (k, d) => {
    try {
        const v = localStorage.getItem(k);
        if (v) return JSON.parse(v);
    } catch (e) {}
    return k in mem ? mem[k] : d;
};

const set = (k, v) => {
    try {
        localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    mem[k] = v;
    return true;
};

const getS = k => {
    try {
        const v = sessionStorage.getItem(k);
        if (v) return JSON.parse(v);
    } catch (e) {}
    return smem[k] || null;
};

const setS = (k, v) => {
    if (v === null) delete smem[k];
    else smem[k] = v;

    try {
        v === null
            ? sessionStorage.removeItem(k)
            : sessionStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
};

let db = () => get('ch_db', {
    profiles: {},
    files: {},
    comments: []
});

/* Shared cloud storage */

let cloud = null,
    cUid = null,
    cFiles = [],
    cComments = {},
    cFsub = {},
    cProf = {},
    unSess = null;

const sk = (r, i) =>
    r + '_' + String(i).replace(/[^A-Za-z0-9_\-.~:@+]/g, '_');

const getProf = (r, i) =>
    cProf[sk(r, i)] || db().profiles[r + ':' + i];

function putProf(r, i, o) {
    const d = db();
    d.profiles[r + ':' + i] = o;
    set('ch_db', d);
    cProf[sk(r, i)] = o;

    if (cloud) {
        try {
            cloud.doc('profiles/' + sk(r, i)).set(o).catch(() => {});
        } catch (e) {}
    }
}

function watchSession() {
    if (unSess) {
        try {
            unSess();
        } catch (e) {}
        unSess = null;
    }

    if (!cloud || !me) return;

    try {
        unSess = cloud.doc('sessions/' + sk(me.role, me.id))
            .onSnapshot(x => {
                if (!me || !x.exists || x.metadata.fromCache) return;

                const t = x.data().token;

                if (t && t !== me.token && parseInt(t) > parseInt(me.token)) {
                    forceOut();
                }
            }, () => {});
    } catch (e) {}
}

let _rdy;
const ready = new Promise(r => {
    _rdy = r;
});

let PH = null;

async function sha(t) {
    try {
        const b = await crypto.subtle.digest(
            'SHA-256',
            new TextEncoder().encode('campushub:' + t)
        );

        return [...new Uint8Array(b)]
            .map(x => x.toString(16).padStart(2, '0'))
            .join('');
    } catch (e) {
        let h = 0;
        for (const c of t) {
            h = (h * 31 + c.charCodeAt(0)) | 0;
        }
        return 'x' + h;
    }
}

const nz = x =>
    String(x || '').replace(/\s+/g, '').toUpperCase();

function canSee(f) {
    if (!me || !f.section) return true;

    if (me.role === 'faculty') {
        return (me.sec || []).map(nz).includes(nz(f.section));
    }

    const p = getProf('student', me.id);

    return !!p &&
        nz(p.section) === nz(f.section) &&
        (!f.dept || nz(p.dept) === nz(f.dept));
}

const getFiles = i =>
    (cloud
        ? cFiles.filter(f => f.subject === i)
            .sort((a, b) => b.time - a.time)
        : (db().files[i] || [])
    ).filter(canSee);

const getCms = i =>
    (cloud
        ? Object.values(cComments).flatMap(x => x.items || [])
        : db().comments
    ).filter(c => c.subject === i);

function refreshUI() {
    if (!me || page !== 'main') return;

    const s = $('#sm') ? openSub : null;

    if (!(document.activeElement &&
        document.activeElement.id === 'sq')) {
        renderMain();
    }

    if (s !== null) showSub(s);
}

async function initCloud() {
    try {
        if (!window.claude || !claude.use) {
            _rdy();
            return;
        }

        const d = await claude.use('db');

        if (!d) {
            _rdy();
            toast('Shared storage unavailable – open the link while signed in to claude.ai to see files from all devices.');
            return;
        }

        const u = await claude.use('user');
        cUid = u ? await u.id() : null;

        cloud = d;

        let n = 0;
        const one = () => {
            if (++n >= 2) _rdy();
        };

        cloud.collection('fsub').onSnapshot(s => {
            cFsub = {};
            s.docs.forEach(x => {
                cFsub[x.id] = x.data();
            });
            syncSc();
            one();
        }, () => {
            one();
        });

        cloud.collection('profiles').onSnapshot(s => {
            cProf = {};
            s.docs.forEach(x => {
                cProf[x.id] = x.data();
            });

            if (me && page === 'main') renderMain();
            one();
        }, () => {
            one();
        });

        setTimeout(_rdy, 6000);
        watchSession();

        cloud.collection('files').onSnapshot(s => {
            cFiles = s.docs.map(x =>
                Object.assign({ id: x.id }, x.data())
            );
            refreshUI();
        }, () => {});

        cloud.collection('comments').onSnapshot(s => {
            cComments = {};
            s.docs.forEach(x => {
                cComments[x.id] = x.data();
            });
            refreshUI();
        }, () => {});

        refreshUI();

    } catch (e) {
        cloud = null;
        _rdy();
    }
}

function b64(f) {
    return new Promise((ok, no) => {
        const r = new FileReader();
        r.onload = () => ok(r.result.split(',')[1]);
        r.onerror = no;
        r.readAsDataURL(f);
    });
}

async function upCloud(i, f, sec) {
    try {
        const as = await claude.use('assets');

        if (!as) {
            toast('Please sign in to claude.ai to upload files');
            return;
        }

        toast('Uploading…');

        const up = await as.upload(
            new Blob([await b64(f)], { type: 'text/plain' })
        );

        await cloud.collection('files')
            .doc('f' + Date.now())
            .set({
                subject: i,
                section: sec,
                dept: me.dept || '',
                name: f.name,
                size: f.size,
                type: f.type || 'application/octet-stream',
                asset: up.id,
                by: me.id,
                time: Date.now()
            });

        toast('File uploaded – saved until you delete it');

    } catch (e) {
        toast(e && e.code === 'too_large'
            ? 'File too large (max about 15 MB)'
            : 'Upload failed – please try again');
    }
}

async function dl(id) {
    const f = cFiles.find(x => x.id === id);
    if (!f) return;

    try {
        const ds = await claude.use('downloads');
        if (!ds) throw 0;

        const bin = atob(
            (await (await fetch('/_blob/' + f.asset)).text()).trim()
        );

        const u = new Uint8Array(bin.length);

        for (let k = 0; k < bin.length; k++) {
            u[k] = bin.charCodeAt(k);
        }

        await ds.save({
            filename: f.name,
            data: new Blob([u], { type: f.type })
        });

    } catch (e) {
        if (!e || e.code !== 'declined') {
            toast(e && e.code === 'rejected_extension'
                ? 'This file type can’t be saved from here'
                : 'Download failed');
        }
    }
}

async function delCloud(id) {
    const f = cFiles.find(x => x.id === id);

    try {
        await cloud.doc('files/' + id).delete();

        if (f && f.asset) {
            try {
                const as = await claude.use('assets');
                if (as) await as.delete(f.asset);
            } catch (e) {}
        }

        for (const k of Object.keys(cComments)) {
            const all = cComments[k].items || [];
            const keep = all.filter(c => c.fileId !== id);

            if (keep.length !== all.length) {
                await cloud.doc('comments/' + k).set({
                    items: keep
                });
            }
        }

        toast('File and its comments deleted');

    } catch (e) {
        toast('Delete failed – only faculty (Editors) can delete');
    }
}

/* Application state */

let me = null;
let role = 'student';
let q = '';
let openSub = null;
let page = 'login';

function setRole(r) {
    role = r;
    renderLogin();
}

function goBack() {}
function goFwd() {}

/* Theme */

function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    set('ch_theme', t);
}

function initTheme() {
    let t = get('ch_theme', null);

    if (!t) {
        t = matchMedia('(prefers-color-scheme:dark)').matches
            ? 'dark'
            : 'light';
    }

    applyTheme(t);
}

function toggleTheme() {
    applyTheme(
        document.documentElement.getAttribute('data-theme') === 'dark'
            ? 'light'
            : 'dark'
    );

    renderTop();
}

function toast(m) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = m;
    document.body.appendChild(t);

    setTimeout(() => t.remove(), 3500);
}

/* Login and session management */

function login(id, r, sub) {
    const token = Date.now() + '-' +
        Math.random().toString(36).slice(2);

    set('ch_active:' + r + ':' + id, token);

    me = {
        id,
        role: r,
        token,
        sub
    };

    setS('ch_me', me);

    if (cloud) {
        try {
            cloud.doc('sessions/' + sk(r, id))
                .set({ token })
                .catch(() => {});
        } catch (e) {}

        watchSession();
    }
}

function valid() {
    return me &&
        get('ch_active:' + me.role + ':' + me.id, null) === me.token;
}

function forceOut() {
    me = null;
    setS('ch_me', null);
    openSub = null;
    renderLogin();

    toast('You were signed out because your account was opened on another device. Please log in again.');
}

window.addEventListener('storage', e => {
    if (me && e.key &&
        e.key.startsWith('ch_active:') && !valid()) {
        forceOut();
    }

    if (e.key === 'ch_db' && me) renderMain();
});

/* Share */

const SHARE_URL =
    'https://claude.ai/artifact/5eTWdM4JsrTPREmw8fFAf6';

function shareBox() {
    const m = document.createElement('div');
    m.className = 'modal';
    m.id = 'shb';
    m.style.zIndex = 40;

    m.innerHTML = `
        <div class="box" style="max-width:380px">
            <h3 class="ttl" style="margin-top:0">
                ${ic('share', 20)} Share CampusHub
            </h3>
            <label>Copy this link and send it to anyone</label>
            <input id="shu" readonly value="${SHARE_URL}">
            <div class="row">
                <button class="btn" onclick="$('#shb').remove()">Done</button>
            </div>
        </div>`;

    document.body.appendChild(m);

    const i = $('#shu');
    i.focus();
    i.select();
}

function copyLink() {
    if (navigator.clipboard &&
        navigator.clipboard.writeText) {

        navigator.clipboard.writeText(SHARE_URL)
            .then(
                () => toast('Link copied – send it to anyone'),
                shareBox
            );

    } else {
        shareBox();
    }
}

function shareSite() {
    if (navigator.share) {
        navigator.share({
            title: 'CampusHub',
            text: 'Open the CampusHub Student & Faculty Portal',
            url: SHARE_URL
        }).catch(e => {
            if (!e || e.name !== 'AbortError') copyLink();
        });

        return;
    }

    copyLink();
}

/* Top navigation */

function topHTML() {
    const dark =
        document.documentElement.getAttribute('data-theme') === 'dark';

    return `
    <div class="top">
        <span class="ttl">
            <span style="color:var(--pri);display:flex">
                ${ic('cap', 24)}
            </span>
            <span class="logo">CampusHub</span>
        </span>

        <span class="sp"></span>

        <button class="btn ghost sm" onclick="shareSite()">
            ${ic('share', 15)} Share
        </button>

        <button class="btn ghost sm" onclick="toggleTheme()">
            ${dark ? ic('sun', 15) + ' Light' : ic('moon', 15) + ' Dark'}
        </button>

        ${me ? `
        <button class="btn sm" onclick="askLogout()">
            ${ic('out', 15)} Logout
        </button>` : ''}
    </div>`;
}

function renderTop() {
    const t = document.querySelector('.top');
    if (t) t.outerHTML = topHTML();
}

/* Login page */

function renderLogin() {
    page = 'login';

    $('#app').innerHTML = topHTML() + `
    <div class="hero">
        <div class="box">

            <h2 class="ttl" style="margin:0">
                ${role === 'student'
                    ? ic('pack', 26) + ' Student Login'
                    : ic('board', 26) + ' Faculty Login'}
            </h2>

            <div style="color:var(--muted)">
                ${role === 'student'
                    ? 'Login with your registration number'
                    : 'Login with your faculty ID'}
            </div>

            <div class="tabs">
                <button id="ts"
                    class="${role === 'student' ? 'on' : ''}"
                    onclick="setRole('student')">
                    ${ic('pack', 16)} Student
                </button>

                <button id="tf"
                    class="${role === 'faculty' ? 'on' : ''}"
                    onclick="setRole('faculty')">
                    ${ic('board', 16)} Faculty
                </button>
            </div>

            <label>
                ${role === 'student'
                    ? 'Registration number'
                    : 'Faculty ID'}
            </label>

            <input id="uid"
                placeholder="${role === 'student'
                    ? 'e.g. 12345678'
                    : 'e.g. FAC1001'}"
                autocomplete="off">

            <label>Password</label>

            <div style="position:relative">
                <input id="pw" type="password"
                    placeholder="Enter your password"
                    style="padding-right:70px">

                <button type="button" class="btn ghost sm"
                    style="position:absolute;right:6px;top:9px"
                    onclick="
                    const x=$('#pw');
                    x.type=x.type==='password'?'text':'password';
                    this.textContent=x.type==='password'?'Show':'Hide'">
                    Show
                </button>
            </div>

            <div style="font-size:.78rem;color:var(--muted);margin:-6px 0 10px">
                First time here? The password you enter now becomes your password.
            </div>

            ${role === 'faculty' ? `
            <div id="scw" style="display:none">
                <label>Faculty details (asked only once) – Subject code</label>
                <input id="usc" placeholder="e.g. CSE111" autocomplete="off">

                <label>Department</label>
                <input id="ufd" placeholder="e.g. CSE" autocomplete="off">

                <label>Section(s) you teach (comma separated)</label>
                <input id="ufs" placeholder="e.g. K42P6BH, K42Q1AB" autocomplete="off">
            </div>` : ''}

            <div class="err" id="err"></div>

            <button class="btn" style="width:100%"
                onclick="doLogin()">
                Login as ${role === 'student' ? 'Student' : 'Faculty'}
            </button>

        </div>
    </div>`;

    $('#pw').addEventListener('keydown', e => {
        if (e.key === 'Enter') doLogin();
    });

    $('#uid').addEventListener('input', syncSc);
}

function fdata(id) {
    let d = cFsub[sk('f', id)];

    if (d === undefined) {
        const m = get('ch_fsub', {});
        d = m[id];
    }

    if (d === undefined) return undefined;

    return typeof d === 'number' ? { sub: d } : d;
}

function fsubOf(id) {
    const d = fdata(id);
    return d ? d.sub : undefined;
}

function saveFsub(id, d) {
    const m = get('ch_fsub', {});
    m[id] = d;

    set('ch_fsub', m);
    cFsub[sk('f', id)] = d;

    if (cloud) {
        try {
            cloud.doc('fsub/' + sk('f', id))
                .set(d).catch(() => {});
        } catch (e) {}
    }
}

function syncSc() {
    const w = $('#scw');
    const u = $('#uid');

    if (!w || !u) return;

    const id = u.value.trim().toUpperCase();
    const d = fdata(id);

    w.style.display =
        id && (!d || !d.sections) ? 'block' : 'none';
}

async function doLogin() {
    const id = $('#uid').value.trim().toUpperCase();
    const pw = $('#pw').value;

    if (!id || !pw) {
        $('#err').textContent =
            'Please enter both ID and password.';
        return;
    }

    $('#err').textContent = '';

    await Promise.race([
        ready,
        new Promise(r => setTimeout(r, 6000))
    ]);

    const hp = await sha(id + ':' + pw);
    const ex = getProf(role, id);

    if (ex && ex.ph && ex.ph !== hp) {
        $('#err').textContent =
            'Incorrect password. Please try again.';
        return;
    }

    if (!ex && pw.length < 6) {
        $('#err').textContent =
            'New account: choose a password of at least 6 characters.';
        return;
    }

    PH = hp;

    let sub, fac;

    if (role === 'faculty') {
        let fd = fdata(id);

        if (!fd || !fd.sections) {
            $('#scw').style.display = 'block';

            const code = ($('#usc').value || '')
                .replace(/\s+/g, '')
                .toUpperCase();

            const dept = ($('#ufd').value || '').trim();

            const secs = ($('#ufs').value || '')
                .split(',')
                .map(x => x.trim().toUpperCase())
                .filter(Boolean);

            let sb = fd ? fd.sub : undefined;

            if (code || sb === undefined) {
                if (!code) {
                    $('#err').textContent =
                        'First login: please enter your subject code (asked only once).';
                    return;
                }

                sb = SUBJECTS.findIndex(s =>
                    s[0].replace(/\s+/g, '').toUpperCase() === code
                );

                if (sb < 0) {
                    $('#err').textContent =
                        'Subject code not found. Please check and try again.';
                    return;
                }
            }

            if (!dept || !secs.length) {
                $('#err').textContent =
                    'Please enter your department and at least one section.';
                return;
            }

            fd = {
                sub: sb,
                dept,
                sections: secs
            };

            saveFsub(id, fd);
        }

        sub = fd.sub;
        fac = fd;
    }

    login(id, role, sub);

    if (fac) {
        me.sec = fac.sections;
        me.dept = fac.dept;
        setS('ch_me', me);
    }

    renderMain();

    if (!ex) {
        askProfile(true);
    } else if (!ex.ph) {
        putProf(role, id,
            Object.assign({}, ex, { ph: hp })
        );
    }
}

/* Profile */

function askProfile(first) {
    const p = getProf(me.role, me.id) || {};

    const m = document.createElement('div');
    m.className = 'modal';
    m.id = 'pm';

    m.innerHTML = `
    <div class="box">
        <h3 style="margin-top:0">Fill the details</h3>

        <label>Full name</label>
        <input id="pn" value="${esc(p.name || '')}">

        ${me.role === 'student' ? `
            <label>Registration number</label>
            <input id="pr" value="${esc(me.id)}" readonly>

            <label>Section</label>
            <input id="ps" value="${esc(p.section || '')}"
                placeholder="e.g. K42P6BH">

            <label>Department</label>
            <input id="pdp" value="${esc(p.dept || '')}"
                placeholder="e.g. CSE">
        ` : `
            <label>Department</label>
            <input id="pdp" value="${esc(me.dept || '')}"
                placeholder="e.g. CSE">

            <label>Section(s) you teach (comma separated)</label>
            <input id="ps"
                value="${esc((me.sec || []).join(', '))}"
                placeholder="e.g. K42P6BH, K42Q1AB">
        `}

        <div class="err" id="perr"></div>

        <div class="row">
            ${first ? '' : `
            <button class="btn ghost"
                onclick="$('#pm').remove()">
                Cancel
            </button>`}

            <button class="btn" onclick="saveProfile()">
                Save
            </button>
        </div>
    </div>`;

    document.body.appendChild(m);
}

function saveProfile() {
    const n = $('#pn').value.trim();
    const s = $('#ps') ? $('#ps').value.trim() : '';
    const dp = $('#pdp') ? $('#pdp').value.trim() : '';

    if (!n || !s || !dp) {
        $('#perr').textContent = 'All fields are required.';
        return;
    }

    if (me.role === 'faculty') {
        const secs = s.split(',')
            .map(x => x.trim().toUpperCase())
            .filter(Boolean);

        if (!secs.length) {
            $('#perr').textContent =
                'Enter at least one section.';
            return;
        }

        me.sec = secs;
        me.dept = dp;
        setS('ch_me', me);

        saveFsub(me.id, {
            sub: me.sub,
            dept: dp,
            sections: secs
        });

        putProf(me.role, me.id, {
            name: n,
            id: me.id,
            ph: ((getProf(me.role, me.id) || {}).ph) || PH
        });

    } else {
        putProf(me.role, me.id, {
            name: n,
            id: me.id,
            section: s,
            dept: dp,
            ph: ((getProf(me.role, me.id) || {}).ph) || PH
        });
    }

    $('#pm').remove();
    renderMain();
    toast('Details saved');
}

/* Main dashboard */

function renderMain() {
    if (!me) {
        renderLogin();
        return;
    }

    page = 'main';

    const p = getProf(me.role, me.id);

    const list = SUBJECTS.map((s, i) => ({
        n: s[0],
        ic: s[1],
        ds: s[2],
        i
    })).filter(s =>
        (s.n + ' ' + s.ds).toLowerCase().includes(q.toLowerCase()) &&
        (me.role !== 'faculty' || s.i === me.sub)
    );

    $('#app').innerHTML = topHTML() + `
    <div class="wrap">

        <div class="prof">
            <div class="av">
                ${esc((p ? p.name : me.id)[0] || '?')}
            </div>

            <div style="flex:1">
                <div style="font-weight:700;font-size:1.1rem">
                    ${p ? esc(p.name) : 'Profile incomplete'}
                    <span class="badge">${me.role}</span>
                </div>

                <div class="pd">
                    ${p ? `
                        <span>
                            ${me.role === 'student' ? 'Reg. No.' : 'Faculty ID'}
                            <b>${esc(p.id)}</b>
                        </span>

                        ${me.role === 'student' ? `
                            <span>
                                Section
                                <b>${esc(p.section)}</b>
                            </span>

                            <span>
                                Department
                                <b>${esc(p.dept)}</b>
                            </span>
                        ` : `
                            <span>
                                Subject
                                <b>${esc(SUBJECTS[me.sub][0])}</b>
                            </span>

                            <span>
                                Department
                                <b>${esc(me.dept || '-')}</b>
                            </span>

                            <span>
                                Section(s)
                                <b>${esc((me.sec || []).join(', ') || '-')}</b>
                            </span>
                        `}
                    ` : '<span>Please fill the details.</span>'}
                </div>
            </div>

            <button class="btn ghost sm" onclick="askProfile(false)">
                Edit
            </button>
        </div>

        <div style="position:relative;margin:18px 0 4px">
            <span class="sico">${ic('search', 18)}</span>
            <input class="search" id="sq"
                placeholder="Search subjects…"
                value="${esc(q)}">
        </div>

        <h3 style="margin:14px 0 0">
            Your subjects
            <span class="badge">${list.length}</span>
        </h3>

        <div class="grid">
            ${list.map(s => {
                const c = getFiles(s.i).length;

                return `
                <div class="sub" onclick="showSub(${s.i})">
                    <div class="ic">${ic(s.ic, 28)}</div>
                    <h3>${esc(s.n)}</h3>
                    <p>${esc(s.ds)}</p>

                    <p style="margin-top:8px;display:flex;align-items:center;gap:6px">
                        ${ic('clip', 14)}
                        ${c} file${c === 1 ? '' : 's'}
                    </p>
                </div>`;
            }).join('') || `
                <p style="color:var(--muted)">
                    No subjects match your search.
                </p>
            `}
        </div>
    </div>`;

    const sq = $('#sq');

    sq.addEventListener('input', e => {
        q = e.target.value;
        const pos = q.length;

        renderMain();

        const n = $('#sq');
        n.focus();
        n.setSelectionRange(pos, pos);
    });
}

/* Subject view */

function showSub(i) {
    openSub = i;

    if (me.role === 'faculty' && i !== me.sub) return;

    const files = getFiles(i);
    const name = SUBJECTS[i][0];
    const fac = me.role === 'faculty';

    const m = document.createElement('div');
    m.className = 'modal';
    m.id = 'sm';

    const cm = getCms(i).filter(c => fac || c.from === me.id);

    m.innerHTML = `
    <div class="box" style="max-width:640px">

        <div class="row"
            style="justify-content:space-between;align-items:center">

            <h3 class="ttl" style="margin:0">
                <span style="color:var(--pri);display:flex">
                    ${ic(SUBJECTS[i][1], 22)}
                </span>
                ${esc(name)}
            </h3>

            <button class="btn ghost sm"
                onclick="$('#sm').remove()">
                Close
            </button>
        </div>

        ${fac ? `
        <div style="margin:14px 0">
            <label>Send to section</label>

            <select id="fsec">
                ${(me.sec || []).map(x =>
                    `<option>${esc(x)}</option>`
                ).join('')}
            </select>

            <label>
                Upload a file for that section's students
                (up to 15 MB, kept until you delete it)
            </label>

            <input type="file" id="fu">

            <button class="btn sm" onclick="upload(${i})">
                ${ic('upload', 15)} Upload
            </button>
        </div>
        ` : ''}

        <h4>Files</h4>

        ${files.map(f => `
        <div class="file">
            <span style="color:var(--muted);display:flex">
                ${ic('file', 22)}
            </span>

            <div class="nm">
                ${esc(f.name)}
                ${Date.now() - f.time < 1728e5
                    ? ' <span class="badge">New</span>'
                    : ''}

                <br>

                <small>
                    ${f.size > 1048576
                        ? (f.size / 1048576).toFixed(1) + ' MB'
                        : (f.size / 1024).toFixed(1) + ' KB'}
                    ·
                    ${f.section ? 'Sec ' + esc(f.section) + ' · ' : ''}
                    ${esc(f.by)}
                    ·
                    ${new Date(f.time).toLocaleDateString()}
                </small>
            </div>

            ${f.asset ? `
                <button class="btn ghost sm"
                    onclick="dl('${f.id}')">
                    Download
                </button>
            ` : ''}

            ${f.data ? `
                <a class="btn ghost sm"
                    style="text-decoration:none"
                    href="${f.data}"
                    download="${esc(f.name)}">
                    Download
                </a>
            ` : ''}

            ${fac ? `
                <button class="btn ghost sm"
                    onclick="delFile(${i},'${f.id}')">
                    Delete
                </button>
            ` : `
                <button class="btn sm"
                    onclick="commentBox(${i},'${f.id}')">
                    ${ic('pin', 15)} Pin &amp; comment
                </button>
            `}
        </div>
        `).join('') || `
            <p style="color:var(--muted)">
                No files uploaded yet.
            </p>
        `}

        <h4>
            ${fac
                ? 'Private comments from students'
                : 'Your comments to faculty'}
        </h4>

        ${cm.map(c => {
            const f = files.find(x => x.id === c.fileId);

            return `
            <div class="pin">
                ${ic('pin', 14)}
                <b>${esc(f ? f.name : c.fileName)}</b>
                <br>

                ${fac ? `
                    <small>
                        From ${esc(c.fromName)} (${esc(c.from)})
                    </small>
                    <br>
                ` : ''}

                ${esc(c.text)}
                <br>

                <small style="color:var(--muted)">
                    ${new Date(c.time).toLocaleString()}
                </small>
            </div>`;
        }).join('') || `
            <p style="color:var(--muted)">None yet.</p>
        `}
    </div>`;

    const old = $('#sm');
    if (old) old.remove();

    document.body.appendChild(m);
}

/* File upload */

async function upload(i) {
    const f = $('#fu').files[0];

    if (!f) {
        toast('Choose a file first');
        return;
    }

    if (f.size > 15 * 1024 * 1024) {
        toast('File too large (max 15 MB)');
        return;
    }

    const sec = $('#fsec') ? $('#fsec').value : '';

    if (!sec) {
        toast('Add a section in Edit first');
        return;
    }

    if (cloud) {
        await upCloud(i, f, sec);
        return;
    }

    const finish = data => {
        const d = db();

        (d.files[i] = d.files[i] || []).push({
            id: 'f' + Date.now(),
            section: sec,
            dept: me.dept || '',
            name: f.name,
            size: f.size,
            data,
            by: me.id,
            time: Date.now()
        });

        if (!set('ch_db', d)) {
            toast('Storage full – try a smaller file');
            return;
        }

        showSub(i);
        renderMainKeep();
        toast('File uploaded');
    };

    if (f.size > 400 * 1024) {
        finish(null);
        toast('Large file: name saved, download not stored');
    } else {
        const r = new FileReader();
        r.onload = () => finish(r.result);
        r.readAsDataURL(f);
    }
}

function renderMainKeep() {
    const s = openSub;
    renderMain();

    if (s !== null) showSub(s);
}

async function delFile(i, id) {
    if (cloud) {
        await delCloud(id);
        return;
    }

    const d = db();

    d.files[i] = (d.files[i] || [])
        .filter(f => f.id !== id);

    set('ch_db', d);
    showSub(i);
    renderMain();
    showSub(i);
}

/* Student comments */

function commentBox(i, fid) {
    const f = getFiles(i).find(x => x.id === fid);

    const m = document.createElement('div');
    m.className = 'modal';
    m.id = 'cb';
    m.style.zIndex = 25;

    m.innerHTML = `
    <div class="box">
        <h3 class="ttl" style="margin-top:0">
            ${ic('pin', 20)}
            Comment on “${esc(f.name)}”
        </h3>

        <label>Your private message to faculty</label>

        <textarea id="ct" rows="4"
            placeholder="Type your doubt or comment…"></textarea>

        <div class="row">
            <button class="btn ghost"
                onclick="$('#cb').remove()">
                Cancel
            </button>

            <button class="btn"
                onclick="sendC(${i},'${fid}')">
                Send to faculty
            </button>
        </div>
    </div>`;

    document.body.appendChild(m);
}

async function sendC(i, fid) {
    const t = $('#ct').value.trim();

    if (!t) return;

    const f = getFiles(i).find(x => x.id === fid);
    const p = getProf('student', me.id);

    const c = {
        subject: i,
        fileId: fid,
        fileName: f.name,
        from: me.id,
        fromName: p ? p.name : me.id,
        text: t,
        time: Date.now()
    };

    if (cloud) {
        try {
            if (!cUid) throw 0;

            await cloud.doc('comments/' + cUid).set({
                items: [
                    ...((cComments[cUid] || {}).items || []),
                    c
                ]
            });

        } catch (e) {
            toast('Could not send – please sign in to claude.ai and try again');
            return;
        }

    } else {
        const d = db();
        d.comments.push(c);
        set('ch_db', d);
    }

    $('#cb').remove();
    showSub(i);
    toast('Comment sent privately to faculty');
}

/* Logout confirmation */

function askLogout() {
    const m = document.createElement('div');
    m.className = 'modal';
    m.id = 'lo';
    m.style.zIndex = 40;

    m.innerHTML = `
    <div class="box"
        style="max-width:340px;text-align:center">

        <div style="color:var(--pri);display:flex;justify-content:center">
            ${ic('out', 36)}
        </div>

        <h3>Are you sure you want to logout?</h3>

        <div class="row" style="justify-content:center">
            <button class="btn" onclick="doLogout()">Yes</button>

            <button class="btn ghost"
                onclick="$('#lo').remove()">
                No
            </button>
        </div>
    </div>`;

    document.body.appendChild(m);
}

function doLogout() {
    if (me && valid()) {
        delete mem['ch_active:' + me.role + ':' + me.id];

        try {
            localStorage.removeItem(
                'ch_active:' + me.role + ':' + me.id
            );
        } catch (e) {}
    }

    if (unSess) {
        try {
            unSess();
        } catch (e) {}

        unSess = null;
    }

    me = null;
    setS('ch_me', null);

    document.querySelectorAll('.modal')
        .forEach(x => x.remove());

    renderLogin();
}

/* Keyboard shortcuts */

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        const m = [...document.querySelectorAll('.modal')].pop();

        if (m && m.id !== 'pm') {
            m.remove();
        }
    }
});

/* Initialize application */

initTheme();
initCloud();

const saved = getS('ch_me');

if (saved) {
    me = saved;

    if (valid() &&
        !(me.role === 'faculty' && me.sub == null)) {
        renderMain();
    } else {
        me = null;
        setS('ch_me', null);
        renderLogin();
    }

} else {
    renderLogin();
}
