/* Markdown panel for published decks: M shows the current slide's markdown.
   Not in the editor's preview, which has its own markdown pane. */

(function (global) {
  'use strict';

  // Same separators as the page: a line of --- between slides, -- below.
  function slidesOf(markdown) {
    return markdown
      .split(/^---\r?$/m)
      .map(column => column.split(/^--\r?$/m).map(part => part.trim()));
  }

  function deckSource(reveal, markdown) {
    const slides = slidesOf(markdown);
    const panel = document.createElement('aside');
    panel.className = 'deck-source';
    panel.setAttribute('aria-label', 'Markdown for this slide');
    panel.innerHTML =
      '<div class="deck-source__head">' +
      '<span class="deck-source__count"></span>' +
      '<span class="deck-source__type"></span>' +
      '<button type="button">Hide (M)</button>' +
      '</div>' +
      '<pre class="deck-source__code"></pre>';
    document.body.appendChild(panel);

    const count = panel.querySelector('.deck-source__count');
    const type = panel.querySelector('.deck-source__type');
    const code = panel.querySelector('.deck-source__code');

    const update = () => {
      const {h, v} = reveal.getIndices();
      const section = reveal.getCurrentSlide();
      count.textContent = `Slide ${reveal.getSlidePastCount() + 1} of ${reveal.getTotalSlides()}`;
      type.textContent = section ? global.deckSlideType(section) : '';
      code.textContent = (slides[h] && slides[h][v || 0]) || '';
      panel.scrollTop = 0;
    };

    const toggle = () => {
      document.body.classList.toggle('source-open');
      requestAnimationFrame(() => reveal.layout());
    };

    panel.querySelector('button').addEventListener('click', toggle);
    reveal.addKeyBinding({keyCode: 77, key: 'M', description: 'Show or hide the markdown'}, toggle);
    reveal.on('slidechanged', update);
    update();
  }

  global.deckSource = deckSource;
})(window);
