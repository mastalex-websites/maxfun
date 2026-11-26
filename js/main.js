/* MAX FUN – nawigacja, menu mobilne, „Oferta”, pojawianie się sekcji */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nawigacja: tło po zjechaniu z hero */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* menu mobilne */
  const burger = document.querySelector('.burger');
  const mobile = document.getElementById('mobile-menu');
  const closeMobile = () => {
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Otwórz menu');
    mobile.hidden = true;
    document.body.style.overflow = '';
  };
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    mobile.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobile.addEventListener('click', e => { if (e.target.closest('a')) closeMobile(); });

  /* „Oferta” – dotyk i klawiatura */
  const drop = document.querySelector('.dropdown');
  const dropBtn = drop.querySelector('.dropdown__btn');
  const closeDrop = () => { drop.classList.remove('is-open'); dropBtn.setAttribute('aria-expanded', 'false'); };
  dropBtn.addEventListener('click', () => {
    const open = !drop.classList.contains('is-open');
    drop.classList.toggle('is-open', open);
    dropBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => { if (!drop.contains(e.target)) closeDrop(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMobile(); closeDrop(); } });

  /* pojawianie się */
  const els = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('is-in'));
  }

  /* podgląd zdjęć z galerii podstron */
  const shots = document.querySelectorAll('a[data-lightbox]');
  if (shots.length && 'HTMLDialogElement' in window) {
    const box = document.createElement('dialog');
    box.className = 'lightbox';
    box.innerHTML = '<button class="lightbox__close" type="button" aria-label="Zamknij podgląd">×</button><img alt="">';
    document.body.append(box);
    const big = box.querySelector('img');
    box.querySelector('button').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => big.removeAttribute('src'));
    shots.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const small = a.querySelector('img');
      big.src = a.href;
      big.alt = small ? small.alt : '';
      box.showModal();
    }));
  }
})();
