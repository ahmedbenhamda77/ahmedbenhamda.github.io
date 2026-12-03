// Pour changer l'adresse de contact, modifiez cette ligne uniquement.
const EMAIL = 'ahmedbenhamda10@gmail.com';

const GALLERIES = {
  velmora: {
    title: 'Velmora Motor House',
    shots: [
      ['assets/img/velmora-hero.webp', 'Accueil : la coupé 3D et le choix de peinture'],
      ['assets/img/velmora-detail.webp', 'Fiche véhicule : configurateur 3D et caractéristiques'],
      ['assets/img/velmora-mobile.webp', 'Version mobile'],
    ],
  },
  lune: {
    title: 'Maison Lune',
    shots: [
      ['assets/img/lune-home.webp', 'Accueil : collection automne-hiver'],
      ['assets/img/lune-boutique.webp', 'Catalogue filtrable par collection'],
      ['assets/img/lune-mobile.webp', 'Version mobile'],
    ],
  },
  fp: {
    title: 'Freelance Pro',
    shots: [
      ['assets/img/fp-home.webp', 'Accueil : présentation et disponibilité'],
      ['assets/img/fp-work.webp', 'Études de cas filtrables'],
      ['assets/img/fp-mobile.webp', 'Version mobile'],
    ],
  },
};

/* contact */
document.querySelectorAll('[data-email]').forEach((el) => { el.textContent = EMAIL; });
const mailLink = document.getElementById('email-link');
if (mailLink) mailLink.href = 'mailto:' + EMAIL;

const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyStatus.textContent = 'Adresse copiée.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('email'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    copyStatus.textContent = 'Adresse sélectionnée : appuyez sur Ctrl+C pour la copier.';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

/* header border on scroll */
const header = document.querySelector('.top');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* screenshot viewer */
const viewer = document.getElementById('viewer');
const vImg = document.getElementById('viewer-img');
const vCaption = document.getElementById('viewer-caption');
const vCount = document.getElementById('viewer-count');
let current = { key: null, i: 0 };

function show(key, i) {
  const g = GALLERIES[key];
  const n = g.shots.length;
  current = { key, i: (i + n) % n };
  const [src, caption] = g.shots[current.i];
  vImg.src = src;
  vImg.alt = `${g.title} : ${caption}`;
  vCaption.textContent = `${g.title} · ${caption}`;
  vCount.textContent = `${current.i + 1} / ${n}`;
}

document.querySelectorAll('[data-gallery]').forEach((btn) => {
  btn.addEventListener('click', () => {
    show(btn.dataset.gallery, Number(btn.dataset.index) || 0);
    if (typeof viewer.showModal === 'function') viewer.showModal();
    else viewer.setAttribute('open', '');
  });
});
document.getElementById('viewer-close').addEventListener('click', () => viewer.close());
document.getElementById('viewer-prev').addEventListener('click', () => show(current.key, current.i - 1));
document.getElementById('viewer-next').addEventListener('click', () => show(current.key, current.i + 1));
viewer.addEventListener('click', (e) => { if (e.target === viewer || e.target.classList.contains('viewer__stage')) viewer.close(); });
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current.key, current.i - 1);
  if (e.key === 'ArrowRight') show(current.key, current.i + 1);
});
