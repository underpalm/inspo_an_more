(function configureStorefrontBeforePaint() {
  if (globalThis.__stanStorefrontBeforePaintConfigured) return;
  globalThis.__stanStorefrontBeforePaintConfigured = true;
  (globalThis.__zod_globalConfig ||= {}).jitless = true;

  if (!('adoptedStyleSheets' in document) || typeof CSSStyleSheet === 'undefined') return;

  const sheetKey = '__stanMasonryBeforePaintSheets';
  const sheets = (window[sheetKey] ||= {});

  function positionWall(root) {
    if (root.dataset.positioned === 'true') return;
    if (root.dataset.singleColumn === 'true' || !window.matchMedia('(min-width: 48rem)').matches) return;

    const items = Array.from(root.querySelectorAll(':scope > [data-item-index]'));
    if (items.length < 2) return;

    const rootStyles = getComputedStyle(root);
    const columnGap = Number.parseFloat(rootStyles.columnGap) || 0;
    const rowGap = Number.parseFloat(rootStyles.rowGap) || 0;
    const columnWidth = (root.clientWidth - columnGap) / 2;
    const columnHeights = [0, 0];
    const columnItemCounts = [0, 0];
    const selector = `#${CSS.escape(root.id)}`;
    const itemRules = items.map((item, index) => {
      const column = columnHeights[1] < columnHeights[0] - 30 ? 1 : 0;
      const top = columnHeights[column];
      const left = column * (columnWidth + columnGap);
      const direction = columnItemCounts[column] % 2 === 1 ? 'rtl' : 'ltr';
      columnItemCounts[column] += 1;
      columnHeights[column] += item.getBoundingClientRect().height + rowGap;
      return `${selector} > [data-item-index="${index}"]{position:absolute;left:${left}px;top:${top}px;width:${columnWidth}px;--masonry-item-direction:${direction}}`;
    });
    const height = Math.max(0, Math.max(...columnHeights) - rowGap);
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`${selector}{position:relative;display:block;height:${height}px}${itemRules.join('')}`);

    const previousSheet = sheets[root.id];
    const retainedSheets = previousSheet
      ? document.adoptedStyleSheets.filter((candidate) => candidate !== previousSheet)
      : document.adoptedStyleSheets;
    document.adoptedStyleSheets = [...retainedSheets, sheet];
    sheets[root.id] = sheet;
  }

  function positionWalls() {
    document.querySelectorAll('[data-name="MasonryWall"]').forEach(positionWall);
  }

  positionWalls();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', positionWalls, { once: true });
  }
})();
