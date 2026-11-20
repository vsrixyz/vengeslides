// The editor's print view (/_/deck?…&print-pdf). Once Reveal has laid out the pages:
// shrink photos larger than a slide can show, wait for fonts and pictures, open the print dialog.
// Only the print tab's copies shrink; the files on disk stay as they are.
(() => {
  // Enough pixels to fill a laptop's sharp screen; keeps a photo deck emailable.
  const MAX_W = 2880;
  const MAX_H = 1620;
  const QUALITY = 0.8;

  const load = src => new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

  const fetchBlob = src => fetch(src).then(response => response.ok ? response.blob() : null, () => null);

  // A smaller copy as a blob URL, or null to keep the original.
  async function shrink(src) {
    if (/\.svg([?#]|$)/i.test(src)) return null;
    // A picture from another site may refuse to be read; it prints as it is.
    const original = await fetchBlob(src);
    if (!original) return null;
    const url = URL.createObjectURL(original);
    const img = await load(url);
    URL.revokeObjectURL(url);
    if (!img) return null;
    const scale = Math.max(MAX_W / img.naturalWidth, MAX_H / img.naturalHeight);
    if (scale >= 1) return null;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const context = canvas.getContext('2d');
    context.imageSmoothingQuality = 'high';
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    // JPEG stays JPEG; anything else keeps its transparency as PNG.
    const type = original.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
    const blob = await new Promise(resolve => canvas.toBlob(resolve, type, QUALITY));
    // Keep the original when the copy isn't smaller.
    return blob && blob.size < original.size ? URL.createObjectURL(blob) : null;
  }

  const backgroundUrl = el => (getComputedStyle(el).backgroundImage.match(/url\("?(.*?)"?\)/) || [])[1];

  // One at a time, so a deck of large photos isn't all in memory at once.
  // A photo on several slides shares one copy, so the PDF holds it once.
  async function shrinkAll() {
    const copies = new Map();
    const copyOf = async src => {
      if (!copies.has(src)) copies.set(src, await shrink(src));
      return copies.get(src);
    };
    for (const el of document.querySelectorAll('.slide-background-content')) {
      const src = backgroundUrl(el);
      const small = src && await copyOf(src);
      if (small) el.style.backgroundImage = `url("${small}")`;
    }
    for (const img of document.querySelectorAll('.slides img')) {
      const small = img.currentSrc && await copyOf(img.currentSrc);
      if (small) {
        img.removeAttribute('srcset');
        img.src = small;
      }
    }
  }

  document.addEventListener('pdf-ready', async () => {
    await document.fonts.ready;
    await shrinkAll();
    const backgrounds = [...document.querySelectorAll('.slide-background-content')]
      .map(backgroundUrl).filter(Boolean).map(src => Object.assign(new Image(), {src}));
    await Promise.all([...document.images, ...backgrounds].map(img => img.decode().catch(() => {})));
    print();
  }, {once: true});
})();
