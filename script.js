
(function () {
    var s = document.getElementById('openStatus');
    if (s) {
        var n = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' })), m = n.getHours() * 60 + n.getMinutes(), o = m >= 450 && m < 1050;
        s.textContent = o ? 'Buka sekarang, tutup 17.30 WIB' : 'Tutup sekarang, buka 07.30 WIB'; s.classList.toggle('open', o)
    }
    var org = document.getElementById('org'), park = document.getElementById('park');
    function calc() {
        if (!org) return; document.getElementById('orgN').textContent = org.value;
        var t = org.value * 20000 + (park.checked ? 3000 : 0); document.getElementById('tot').textContent = 'Rp' + t.toLocaleString('id-ID')
    }
    if (org) { org.addEventListener('input', calc); park.addEventListener('change', calc); calc() }
    document.querySelectorAll('.gal').forEach(function (a) { a.addEventListener('click', function () { document.getElementById('lbImg').src = a.dataset.src }) });
    document.querySelectorAll('img').forEach(function (i) { i.addEventListener('error', function () { i.style.visibility = 'hidden' }) });
    var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }) }, { threshold: .15 });
    document.querySelectorAll('.pcard,.info,.calc').forEach(function (el) { el.classList.add('reveal'); io.observe(el) });
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
        var a = document.querySelector('.orb-a'), b = document.querySelector('.orb-b');
        addEventListener('mousemove', function (e) {
            var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
            a.style.transform = 'translate(' + (-x * 40) + 'px,' + (-y * 40) + 'px)'; b.style.transform = 'translate(' + (x * 30) + 'px,' + (y * 30) + 'px)'
        })
    }
})();

(function () {
    var l = document.getElementById('loader'), seen = false;
    try { seen = sessionStorage.getItem('bb') } catch (e) { }
    function go() { l.classList.add('out'); document.querySelectorAll('.jelly').forEach(function (h) { h.classList.add('go') }); try { sessionStorage.setItem('bb', '1') } catch (e) { } }
    document.querySelectorAll('.jelly').forEach(function (h) {
        var i = 0; h.setAttribute('aria-label', h.textContent);
        h.innerHTML = h.textContent.split(' ').map(function (w) { return '<span class="w" aria-hidden="true">' + w.split('').map(function (c) { return '<span style="--i:' + (i++) + '">' + c + '</span>' }).join('') + '</span>' }).join(' ')
    });
    if (seen) { l.style.display = 'none'; go() } else { addEventListener('load', function () { setTimeout(go, 1100) }); setTimeout(go, 4000) }
})();
