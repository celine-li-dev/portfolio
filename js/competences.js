// Page Compétences : les cœurs tournent doucement le long d'un trajet en forme de cœur.
// Survoler, cliquer ou sélectionner un cœur au clavier affiche sa description.
// Quand la souris est sur la zone, les cœurs s'arrêtent pour qu'on puisse les viser.

(() => {
  const zone = document.querySelector('.coeurs');
  const trajet = document.getElementById('trajet');
  const coeurs = [...document.querySelectorAll('.coeur')];
  const name = document.getElementById('detail-name');
  const domain = document.getElementById('detail-domain');
  const info = document.getElementById('detail-description');
  const symbol = document.querySelector('.detail-symbol');
  if (!zone || !trajet || !name) return;

  const longueur = trajet.getTotalLength();
  const vitesse = 0.012;              // tours par seconde (plus petit = plus lent)
  let avance = 0;                     // de 0 à 1 : où en est le tour
  let pause = false;
  let dernier = performance.now();
  let selected = null;

  // effet 3D : on imagine le cœur penché. En bas = plus près de nous (gros, devant la flèche),
  // en haut = plus loin (petit, pâle, derrière la flèche).
  const boite = trajet.getBBox();

  // place chaque cœur sur le trajet, régulièrement espacés
  function placer() {
    const echelle = zone.clientWidth / 500;     // le SVG fait 500 de large
    coeurs.forEach((coeur, i) => {
      const t = ((i / coeurs.length) + avance) % 1;
      const point = trajet.getPointAtLength(t * longueur);
      const pres = (point.y - boite.y) / boite.height;        // 0 = loin, 1 = près
      coeur.style.left = point.x * echelle + 'px';
      coeur.style.top = point.y * echelle + 'px';
      coeur.style.scale = (0.7 + 0.6 * pres).toFixed(2);
      coeur.style.opacity = (0.55 + 0.45 * pres).toFixed(2);
      coeur.style.zIndex = pres > 0.5 ? 3 : 1;
    });
  }

  function boucle(maintenant) {
    if (!pause) avance = (avance + vitesse * (maintenant - dernier) / 1000) % 1;
    dernier = maintenant;
    placer();
    requestAnimationFrame(boucle);
  }

  // si la personne préfère moins d'animations, les cœurs restent immobiles
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    placer();
    addEventListener('resize', placer);
  } else {
    requestAnimationFrame(boucle);
  }

  zone.addEventListener('pointerenter', () => { pause = true; });
  zone.addEventListener('pointerleave', () => { pause = false; });

  // le symbole de la carte : le logo de l'outil s'il existe, sinon le cœur de la catégorie
  function showLogo(coeur) {
    symbol.classList.remove('has-logo');
    symbol.innerHTML = '';
    const coeurImg = coeur.querySelector('img').cloneNode();
    symbol.append(coeurImg);
    if (!coeur.dataset.logo) return;

    const logo = new Image();
    logo.alt = '';
    logo.addEventListener('load', () => {
      if (selected !== coeur) return;
      symbol.innerHTML = '';
      symbol.append(logo);
      symbol.classList.add('has-logo');
    });
    logo.src = 'img/logos/' + coeur.dataset.logo;
  }

  function select(coeur) {
    if (selected === coeur) return;
    selected = coeur;
    coeurs.forEach((c) => c.classList.remove('is-active'));
    coeur.classList.add('is-active');
    showLogo(coeur);
    name.textContent = coeur.dataset.name;
    domain.textContent = coeur.dataset.domain;
    info.textContent = coeur.dataset.info;
  }

  coeurs.forEach((coeur) => {
    coeur.addEventListener('pointerenter', () => select(coeur));
    coeur.addEventListener('focus', () => { pause = true; select(coeur); });
    coeur.addEventListener('blur', () => { pause = false; });
    coeur.addEventListener('click', () => select(coeur));
  });
})();
