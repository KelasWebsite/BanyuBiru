
(function () {
    var T = [['#7fe3ff', '#c9f4ff', '#eaf9ff'], ['#ffe66d', '#ffd1a0', '#fff8dc'], ['#ff9ecb', '#ffd0e6', '#fff0f7'], ['#b6f08a', '#8ee6c8', '#f1ffe4'], ['#c3a6ff', '#9fd1ff', '#f4eeff']];
    var rm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement, b = document.body;
    function theme(i) { i = ((i % 5) + 5) % 5; var t = T[i]; b.style.setProperty('--c1', t[0]); b.style.setProperty('--c2', t[1]); b.style.setProperty('--c3', t[2]); try { sessionStorage.setItem('th', i) } catch (e) { } }
    var pages = ['landingpage', 'kolam', 'harga', 'galeri', 'ulasan', 'faq', 'tentang', 'kontak', 'syarat-ketentuan'], cur = location.pathname.split('/').pop().replace('.html', '') || 'landingpage', pi = ({ landingpage: 0, kolam: 3, harga: 4, galeri: 2, ulasan: 1, faq: 0, tentang: 3, kontak: 4, 'syarat-ketentuan': 1 })[cur] || 0, prev = null;
    try { prev = sessionStorage.getItem('th') } catch (e) { }
    if (prev !== null) theme(+prev); void b.offsetWidth; requestAnimationFrame(function () { theme(pi) });
    var pr = document.getElementById('promo'); if (pr) pr.addEventListener('slide.bs.carousel', function (e) { theme(e.to) });
    var SP = ['klik-percikan', 'klik-riak', 'klik-kilau', 'klik-kilau2'];
    function spawn(x, y, n, w) { var i = document.createElement('img'); i.src = 'image/aset/' + (n || SP[Math.random() * SP.length | 0]) + '.png'; i.alt = ''; i.className = 'sp'; i.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + (w || 90) + 'px'; b.appendChild(i); setTimeout(function () { i.remove() }, 800) }
    if (!rm) {
        addEventListener('pointerdown', function (e) { spawn(e.clientX, e.clientY) });
        var lt = 0; addEventListener('pointermove', function (e) { var n = Date.now(); if (e.pointerType === 'mouse' && n - lt > 110) { lt = n; spawn(e.clientX, e.clientY, 'klik-kilau2', 22) } });
        var bg = document.createElement('div'); bg.id = 'bgw'; var P = 'M0 100Q180 40 360 100T720 100T1080 100T1440 100T1800 100T2160 100T2520 100T2880 100V200H0Z', sv = '';
        ['wv1', 'wv2', 'wv3'].forEach(function (k) { sv += '<svg class="wv ' + k + '" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="' + P + '"/></svg>' });
        bg.innerHTML = '<img class="corner2" src="image/aset/gelombang-besar.png" alt="">' + sv; b.insertBefore(bg, b.firstChild);
        addEventListener('scroll', function () { bg.style.setProperty('--sy', scrollY) }, { passive: true });
        document.querySelectorAll('.pcard,.info,.calc').forEach(function (c) { c.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = c.getBoundingClientRect(); c.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 10) + 'deg'); c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 12) + 'deg') }); c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') }) });
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }) }, { threshold: .2 });
        document.querySelectorAll('h2,.mode').forEach(function (h) { h.classList.add('reveal'); io.observe(h) });
    }
    var jl = document.getElementById('jml');
    if (jl) {
        var tot = document.getElementById('tot2'), px = document.getElementById('pax'), md = document.getElementById('mode'), pk = document.getElementById('park2'), shown = 0, tw;
        function cnt(t) { cancelAnimationFrame(tw); var s = shown, st = performance.now(); (function f(now) { var p = Math.min(1, (now - st) / 550), e = 1 - Math.pow(1 - p, 3); shown = Math.round(s + (t - s) * e); tot.textContent = 'Rp' + shown.toLocaleString('id-ID'); if (p < 1) tw = requestAnimationFrame(f) })(st) }
        function upd(burst) {
            var n = +jl.value; document.getElementById('jn').textContent = n; md.textContent = n == 1 ? 'Solo seru' : n == 2 ? 'Duo kompak' : n < 6 ? 'Geng seru' : 'Rombongan'; md.classList.remove('boing'); void md.offsetWidth; md.classList.add('boing');
            while (px.children.length < n) px.appendChild(document.createElement('span')); while (px.children.length > n) px.lastChild.remove();
            cnt(n * 20000 + (pk.checked ? 3000 : 0)); theme(Math.floor((n - 1) / 6));
            if (burst && !rm) { var r = jl.getBoundingClientRect(); spawn(r.left + (n - 1) / 29 * r.width, r.top + 9, null, 80) }
        }
        jl.addEventListener('input', function () { upd(true) }); pk.addEventListener('change', function () { upd(false) }); upd(false)
    }
    var c = document.getElementById('curtain');
    var V = { landingpage: ['wave', ['#17c3f0', '#0a6ebd', '#7fe3ff']], kolam: ['iris', ['#17c3f0']], harga: ['blinds', ['#ffd23f', '#ff8a3d']], galeri: ['tiles', ['#ff5fa2', '#ffd23f', '#17c3f0', '#7ed957', '#8b5cf6']], ulasan: ['iris', ['#ff5fa2']], faq: ['blinds', ['#8b5cf6', '#c3a6ff']], tentang: ['wave', ['#7ed957', '#17c3f0', '#ffd23f']], kontak: ['tiles', ['#0a6ebd', '#17c3f0', '#7fe3ff']], 'syarat-ketentuan': ['iris', ['#8b5cf6']] };
    function build(sp, x, y) {
        c.dataset.v = sp[0]; c.querySelectorAll('i,b,u,s').forEach(function (n) { n.remove() }); var k = sp[1], f = document.createDocumentFragment(), i, e, bl = sp[0] == 'blinds';
        if (sp[0] == 'wave') for (i = 0; i < 3; i++) { e = document.createElement('i'); e.style.cssText = '--n:' + i + ';background:' + k[i % k.length]; f.appendChild(e) }
        else if (sp[0] == 'iris') { e = document.createElement('b'); e.style.cssText = '--x:' + x + ';--y:' + y + ';background:' + k[0]; f.appendChild(e) }
        else for (i = 0; i < (bl ? 10 : 48); i++) { e = document.createElement(bl ? 'u' : 's'); e.style.cssText = '--n:' + (bl ? i : Math.floor(Math.random() * 450)) + ';background:' + k[i % k.length]; f.appendChild(e) }
        c.insertBefore(f, c.firstChild)
    }
    if (root.classList.contains('nav')) { var d = {}; try { d = JSON.parse(sessionStorage.getItem('cur')) || {} } catch (e) { } build(V[d.d] || V.landingpage, d.x || '50%', d.y || '50%'); void c.offsetWidth; c.classList.add('rev'); root.classList.remove('nav'); try { sessionStorage.removeItem('cur') } catch (e) { } setTimeout(function () { c.classList.remove('rev') }, 1800) }
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; var h = a.getAttribute('href'); if (!h || h[0] == '#' || /^(https?:|mailto:|tel:)/.test(h) || a.hasAttribute('data-bs-toggle') || rm) return; e.preventDefault();
        var dn = h.split('#')[0].split('?')[0].split('/').pop().replace('.html', ''), sp = V[dn] || V.landingpage, x = e.clientX ? (e.clientX / innerWidth * 100) + '%' : '50%', y = e.clientY ? (e.clientY / innerHeight * 100) + '%' : '50%';
        try { sessionStorage.setItem('cur', JSON.stringify({ d: dn, x: x, y: y, k: sp[1][0] })) } catch (z) { }
        build(sp, x, y); void c.offsetWidth; c.classList.add('go'); setTimeout(function () { location.href = h }, 1050)
    });
    addEventListener('pageshow', function (e) { if (e.persisted) { c.classList.remove('go', 'rev'); root.classList.remove('nav') } });
    var AC, snOn = true; try { snOn = localStorage.getItem('snd') !== '0' } catch (e) { }
    function snd() {
        try {
            AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state == 'suspended') AC.resume(); var t = AC.currentTime, L = AC.sampleRate * .25, bf = AC.createBuffer(1, L, AC.sampleRate), dd = bf.getChannelData(0), i;
            for (i = 0; i < L; i++)dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 2);
            var n = AC.createBufferSource(); n.buffer = bf; var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(700, t + .22); var g = AC.createGain(); g.gain.value = .5; n.connect(f); f.connect(g); g.connect(AC.destination); n.start(t);
            var o = AC.createOscillator(), og = AC.createGain(), p = 320 + Math.random() * 260; o.type = 'sine'; o.frequency.setValueAtTime(p, t); o.frequency.exponentialRampToValueAtTime(p * 2.3, t + .12); og.gain.setValueAtTime(.0001, t); og.gain.exponentialRampToValueAtTime(.35, t + .02); og.gain.exponentialRampToValueAtTime(.0001, t + .17); o.connect(og); og.connect(AC.destination); o.start(t); o.stop(t + .2)
        } catch (e) { }
    }
    addEventListener('pointerdown', function (e) { if (snOn && !(e.target.closest && e.target.closest('#snd'))) snd() });
    var sb = document.createElement('button'); sb.id = 'snd'; sb.type = 'button'; function lab() { sb.textContent = snOn ? '\ud83d\udd0a' : '\ud83d\udd07'; sb.setAttribute('aria-label', snOn ? 'Matikan suara' : 'Nyalakan suara') } lab();
    sb.addEventListener('click', function () { snOn = !snOn; try { localStorage.setItem('snd', snOn ? '1' : '0') } catch (x) { } lab() }); b.appendChild(sb);
    document.querySelectorAll('[data-n]').forEach(function (el) { var n = +el.dataset.n, o2 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o2.disconnect(); var st = performance.now(); (function f(now) { var p = Math.min(1, (now - st) / 1200), e = 1 - Math.pow(1 - p, 4); el.textContent = 'Rp' + Math.round(n * e).toLocaleString('id-ID'); if (p < 1) requestAnimationFrame(f) })(st) } }); o2.observe(el) });
})();
