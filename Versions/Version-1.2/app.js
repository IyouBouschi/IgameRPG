/* IgameRPG Version 1.2 – mobile navigation and game selection */
(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (button && nav) {
    button.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Menü öffnen');
      });
    });
  }

  const descriptions = {
    'Werwolf': 'Ein Dorf im Schatten des Vollmonds. Finde heraus, wem du vertrauen kannst – und überstehe die Nacht.',
    'Mafia': 'Ein Spiel um Macht, Einfluss und Loyalität. Entscheide, auf welcher Seite du stehst.',
    'RPG-Kampfsimulator': 'Entwickle deinen Charakter, plane deine Taktik und stelle dich neuen Herausforderungen.'
  };

  const title = document.querySelector('.game-detail h3');
  const copy = document.querySelector('.game-detail p:last-child');

  document.querySelectorAll('[data-game]').forEach(card => {
    card.addEventListener('click', () => {
      const game = card.dataset.game;
      if (!title || !copy || !descriptions[game]) return;
      title.textContent = game;
      copy.textContent = descriptions[game];
    });
  });
})();
