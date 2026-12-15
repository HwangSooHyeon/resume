// A change of theme or of language is a short cross-fade of the whole page where the browser
// can do it (and the visitor has not asked for less motion); otherwise it is immediate.
// The fade that brings a page in (see the script in <head>, Page.astro) is kept in the same place.
const root = document.documentElement;
type Fade = { skipTransition(): void; finished: Promise<unknown> };
const fades = window as Window & { __fade?: Fade | null };
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const crossFade = (update: () => void) => {
  const start = (document as Document & { startViewTransition?: (update: () => void) => Fade }).startViewTransition;
  if (calm.matches || !start) return update();
  const fade = start.call(document, update);
  fades.__fade = fade;
  fade.finished.catch(() => {}).then(() => {
    if (fades.__fade === fade) fades.__fade = null;
  });
};
// While the page cross-fades, the browser sends a click to the root element, not to what is
// under the pointer. End the fade and hand the click to the element that was meant.
addEventListener('click', (e) => {
  const fade = fades.__fade;
  if (!fade || e.target !== root) return;
  fades.__fade = null;
  fade.skipTransition();
  const meant = document.elementFromPoint(e.clientX, e.clientY);
  if (meant instanceof HTMLElement && meant !== root) meant.click();
  else meant?.closest<HTMLElement>('a, button, summary')?.click();
});
