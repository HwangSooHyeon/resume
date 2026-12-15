// The top bar follows the scroll. Over the opening footage it is see-through;
// once that footage has scrolled away it takes the page colour.
const root = document.documentElement;
export const bar = document.querySelector<HTMLElement>('.top');
const hero = document.querySelector('.hero');
if (bar && hero) {
  new IntersectionObserver(([e]) => bar.classList.toggle('on-page', !e.isIntersecting), {
    rootMargin: `-${bar.offsetHeight}px 0px 0px 0px`,
  }).observe(hero);
}

// iOS shows a pressed (:active) state only on pages that listen for touches.
addEventListener('touchstart', () => {}, { passive: true });

// The bar marks the part of the page the reader is in: the name for the opening, then the
// story, then the resume. It follows the scroll, so it reads the same whether the reader
// got there through a link or by scrolling. After a link is pressed the mark goes to that
// link at once and stays there until the page has finished scrolling to it.
const spots = [...document.querySelectorAll<HTMLAnchorElement>('.top a[data-spy]')].flatMap((a) => {
  const el = document.getElementById(a.dataset.spy ?? '');
  return el ? [{ a, el }] : [];
});
if (spots.length) {
  let held: HTMLAnchorElement | null = null;
  let release = 0;
  let queued = false;
  const mark = (a: HTMLAnchorElement) => {
    for (const s of spots) {
      if (s.a === a) s.a.setAttribute('aria-current', 'location');
      else s.a.removeAttribute('aria-current');
    }
  };
  const here = () => {
    queued = false;
    if (held) return;
    // a part counts once it has come up past the middle of the screen, so the mark names what
    // most of the screen shows; the last part also counts at the very end of the page
    const edge = innerHeight / 2;
    let cur = spots[0];
    for (const s of spots) if (s.el.getBoundingClientRect().top <= edge) cur = s;
    if (innerHeight + scrollY >= root.scrollHeight - 2) cur = spots[spots.length - 1];
    if (!cur.a.hasAttribute('aria-current')) mark(cur.a);
  };
  const let_go = () => {
    held = null;
    clearTimeout(release);
    here();
  };
  addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(here);
    },
    { passive: true },
  );
  addEventListener('scrollend', let_go);
  addEventListener('resize', here);
  for (const s of spots) {
    s.a.addEventListener('click', () => {
      held = s.a;
      mark(s.a);
      clearTimeout(release);
      // browsers without `scrollend`, or a press on the part already showing
      release = window.setTimeout(let_go, 1500);
    });
  }
  here();
}
