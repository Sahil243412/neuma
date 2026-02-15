document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    // Navbar scroll + active link
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
        const y = window.scrollY + 150;
        sections.forEach(s => {
            const id = s.getAttribute('id');
            if (!id) return;
            if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight)
                navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
        });
    }, { passive: true });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    navLinks.forEach(l => l.addEventListener('click', () => {
        navToggle.classList.remove('active'); navMenu.classList.remove('active'); document.body.style.overflow = '';
    }));

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const t = document.querySelector(a.getAttribute('href'));
            if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

    // Scroll animations
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.anim').forEach(el => obs.observe(el));

    // Sparkles
    const sp = document.getElementById('sparkles');
    if (sp) {
        for (let i = 0; i < 18; i++) {
            const d = document.createElement('div');
            d.classList.add('sparkle');
            d.style.left = Math.random() * 100 + '%';
            d.style.top = 55 + Math.random() * 45 + '%';
            d.style.animationDelay = Math.random() * 7 + 's';
            d.style.animationDuration = 5 + Math.random() * 5 + 's';
            const sz = 2 + Math.random() * 3 + 'px';
            d.style.width = sz; d.style.height = sz;
            sp.appendChild(d);
        }
    }

    // Lightbox
    const gals = document.querySelectorAll('.gal');
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbCap = document.getElementById('lb-cap');
    let idx = 0;
    const data = [];
    gals.forEach((g, i) => {
        const img = g.querySelector('img');
        const cap = g.querySelector('.gal-ov span');
        data.push({ src: img.src.replace(/w=\d+/, 'w=1200').replace(/h=\d+/, 'h=900'), alt: img.alt, cap: cap ? cap.textContent : img.alt });
        g.addEventListener('click', () => { idx = i; openLB(); });
    });
    function openLB() { lbImg.src = data[idx].src; lbImg.alt = data[idx].alt; lbCap.textContent = data[idx].cap; lb.classList.add('active'); document.body.style.overflow = 'hidden'; }
    function closeLB() { lb.classList.remove('active'); document.body.style.overflow = ''; }
    function navLB(d) {
        idx = (idx + d + data.length) % data.length;
        lbImg.style.opacity = 0;
        setTimeout(() => { lbImg.src = data[idx].src; lbImg.alt = data[idx].alt; lbCap.textContent = data[idx].cap; lbImg.style.opacity = 1; }, 200);
    }
    document.getElementById('lb-x').addEventListener('click', closeLB);
    document.getElementById('lb-p').addEventListener('click', () => navLB(-1));
    document.getElementById('lb-n').addEventListener('click', () => navLB(1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', e => {
        if (!lb.classList.contains('active')) return;
        if (e.key === 'Escape') closeLB();
        if (e.key === 'ArrowLeft') navLB(-1);
        if (e.key === 'ArrowRight') navLB(1);
    });

    // Form
    const form = document.getElementById('cform');
    const fOk = document.getElementById('cf-ok');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = document.getElementById('sbtn');
        btn.disabled = true; btn.querySelector('span').textContent = 'Enviando...';
        setTimeout(() => {
            fOk.classList.add('visible'); form.reset();
            btn.disabled = false; btn.querySelector('span').textContent = 'Enviar Mensaje';
            setTimeout(() => fOk.classList.remove('visible'), 5000);
        }, 1200);
    });
});
