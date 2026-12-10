/* Bedienung des Menüs und Auswahl der Spielwelten – Version 1.1 */
(() => {
  // Das Navigationsmenü auf kleinen Bildschirmen öffnen und schließen.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Menü öffnen');
    }));
  }

  // Beschreibungstexte der drei Spielwelten.
  const details = {
    'Werwolf': 'Ein Dorf, dunkle Geheimnisse und die Frage, wem du noch trauen kannst. Finde Verbündete, entlarve die Werwölfe und überlebe die Nacht.',
    'Mafia': 'Ein Spiel um Einfluss, Täuschung und Loyalität. Arbeite mit deiner Familie oder finde heraus, wem die Stadt wirklich gehört.',
    'RPG-Kampfsimulator': 'Stelle dich taktischen Herausforderungen, entwickle deinen Charakter und kämpfe dich Schritt für Schritt zu Ruhm und Stärke.'
  };
  const title = document.querySelector('.game-detail h3');
  const copy = document.querySelector('.game-detail p:not(.eyebrow)');
  document.querySelectorAll('[data-game]').forEach(link => {
    link.addEventListener('click', () => {
      const game = link.dataset.game;
      if (title && copy && details[game]) {
        title.textContent = game;
        copy.textContent = details[game];
      }
    });
  });
})();