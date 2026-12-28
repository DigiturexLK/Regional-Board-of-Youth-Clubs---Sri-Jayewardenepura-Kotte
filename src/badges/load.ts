// The badge and certificate design is one file, art.js. To change the design, replace what is
// between its first line (import) and last line (export). The still picture is public/badges/e-badge.webp.

/** Loads the design and its fonts, only on the pages that need them. */
export async function loadArt() {
  const [art, { ASSETS }] = await Promise.all([import('./art.js'), import('./fonts.js')]);
  if (!document.getElementById('badge-fonts')) {
    const style = document.createElement('style');
    style.id = 'badge-fonts';
    style.textContent = ASSETS.css;
    document.head.append(style);
  }
  // The drawings measure their text, so the fonts have to be ready first.
  await Promise.all([400, 600, 700].map((weight) => document.fonts.load(`${weight} 20px RBPoppins`)));
  return art;
}
