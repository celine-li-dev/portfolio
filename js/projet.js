// pages projet 项目页面

// si aucune image dans la galerie, on l'enlève
window.addEventListener('load', () => {
  document.querySelectorAll('.gallery').forEach((gallery) => {
    if (!gallery.querySelector('img')) gallery.remove();
  });
});
