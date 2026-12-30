// Menu, works preview, videos and picture viewer. The pages still read without it.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  // Phone menu
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  matchMedia('(min-width: 1101px)').addEventListener('change', () => setMenu(false));

  // Works list: show the picture of the work being pointed at
  const preview = document.querySelector('.preview');
  if (preview) {
    const shots = preview.querySelectorAll('img');
    document.querySelectorAll('.works li a').forEach((a, i) => {
      const show = () => shots.forEach((s, n) => s.classList.toggle('on', n === i));
      a.addEventListener('mouseenter', show);
      a.addEventListener('focus', show);
    });
  }

  // Videos load only when pressed
  document.querySelectorAll('.vid').forEach(v => v.addEventListener('click', () => {
    if (v.classList.contains('on')) return;
    const f = document.createElement('iframe');
    f.src = v.dataset.src;
    f.title = v.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    const box = document.createElement('div');
    box.className = 'vid on';
    box.append(f);
    v.replaceWith(box);
  }));

  // Picture viewer
  const zooms = document.querySelectorAll('.zoom');
  if (zooms.length) {
    const box = document.createElement('dialog');
    const img = document.createElement('img');
    const close = document.createElement('button');
    close.textContent = 'Close';
    box.append(img, close);
    document.body.append(box);
    box.addEventListener('click', () => box.close());
    zooms.forEach(z => z.addEventListener('click', () => {
      const s = z.querySelector('img');
      img.src = s.src;
      img.alt = s.alt;
      box.showModal();
    }));
  }
});
