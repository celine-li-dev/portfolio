// compétences : les cœurs tournent autour de la flèche 爱心绕着箭转
(() => {
  const zone = document.querySelector('.coeurs');
  const trajet = document.getElementById('trajet');
  const coeurs = [...document.querySelectorAll('.coeur')];
  const name = document.getElementById('detail-name');
  const domain = document.getElementById('detail-domain');
  const info = document.getElementById('detail-description');
  const symbol = document.querySelector('.detail-symbol');
  if (!zone || !trajet || !name) return;

  // vitesse : + petit = + lent
  const longueur = trajet.getTotalLength();
  const vitesse = 0.012;
  let avance = 0;
  let pause = false;
  let dernier = performance.now();
  let selected = null;

  // effet 3D : en bas = gros et devant, en haut = petit et derrière
  const boite = trajet.getBBox();

  function placer() {
    const echelle = zone.clientWidth / 500;
    coeurs.forEach((coeur, i) => {
      const t = ((i / coeurs.length) + avance) % 1;
      const point = trajet.getPointAtLength(t * longueur);
      const pres = (point.y - boite.y) / boite.height;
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

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    placer();
    addEventListener('resize', placer);
  } else {
    requestAnimationFrame(boucle);
  }

  // souris dessus = les cœurs s'arrêtent 停下来
  zone.addEventListener('pointerenter', () => { pause = true; });
  zone.addEventListener('pointerleave', () => { pause = false; });

  // logo de l'outil sinon le cœur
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

  // survol / clic sur un cœur
  coeurs.forEach((coeur) => {
    coeur.addEventListener('pointerenter', () => select(coeur));
    coeur.addEventListener('focus', () => { pause = true; select(coeur); });
    coeur.addEventListener('blur', () => { pause = false; });
    coeur.addEventListener('click', () => select(coeur));
  });
})();
