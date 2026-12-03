// terminal qui écrit tt seul 自动打字
(() => {
  const term = document.getElementById('term');
  if (!term) return;

  // [commande, réponse]
  const lignes = [
    ['whoami', 'Céline Li · étudiante BUT MMI'],
    ['ls competences/', 'design/   web/   video/'],
    ['cat projet-du-moment.txt', 'Aux Petits Sushi · site vitrine en ligne'],
    ['echo $envie', 'créer des choses qui ont du sens'],
  ];

  let l = 0, c = 0;
  const prompt = '<b>~$</b> ';
  let html = '';

  function taper() {
    const [commande, reponse] = lignes[l];
    if (c <= commande.length) {
      term.innerHTML = html + prompt + commande.slice(0, c) + '<i class="curseur"></i>';
      c++;
      setTimeout(taper, 55 + Math.random() * 60);
      return;
    }
    html += prompt + commande + '\n<span>' + reponse + '</span>\n';
    l++; c = 0;
    if (l < lignes.length) {
      term.innerHTML = html + prompt + '<i class="curseur"></i>';
      setTimeout(taper, 600);
    } else {
      term.innerHTML = html + prompt + '<i class="curseur"></i>';
    }
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    term.innerHTML = lignes.map(([a, b]) => prompt + a + '\n<span>' + b + '</span>').join('\n');
  } else {
    setTimeout(taper, 700);
  }
})();

// Lizi 我的猫 : clic = elle saute + elle parle
(() => {
  const chat = document.querySelector('.chat');
  if (!chat) return;
  const bulle = chat.querySelector('.bulle');
  // ce que dit Lizi 她说的话
  const phrases = ['Miaou, je suis Lizi, le chat de Céline.', 'Tu as vu ses projets ?', 'Elle code, moi je surveille', 'Encore une caresse ?', 'Prrrr…'];
  let i = 0;

  chat.addEventListener('click', () => {
    bulle.textContent = phrases[i % phrases.length];
    i++;
    chat.classList.remove('saute');
    void chat.offsetWidth;
    chat.classList.add('saute', 'parle');
    clearTimeout(chat.t);
    chat.t = setTimeout(() => chat.classList.remove('parle'), 2200);
  });
})();
