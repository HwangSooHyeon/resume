// Switching language changes the words and pictures in place; no new page is opened. The
// other page is fetched (ahead of time, once this one has loaded) and its markup is put
// into this one element by element: both pages come from the same template, so their
// elements pair up. A clip that is the same file in both languages is not touched, so it
// plays on without a break.
// The reader stays where they are. The picture or clip that fills the most of the screen
// does not move while the text around it changes length; with mostly text on screen, the
// line under the bar stays in the same paragraph, as far into it as it was.
// The language is the reader's choice, as the light or dark theme is, and not a step in the
// browser's history: a press changes the address of the step the reader is on, and Back
// leaves the page as it would have without the press.
// If the other page cannot be had quickly (offline, or the site was updated since this
// page was opened), the link works as an ordinary link: the reader's place travels in
// sessionStorage and the script in <head> of the other page (Page.astro) goes back to it.
import { bar } from './bar';
import { reload, saver, tend } from './clips';
import { crossFade } from './fade';
import { paint } from './theme';

const root = document.documentElement;
const PARTS = ['.top', 'main', '.foot'];
const HEAD = ['meta[name="description"]', 'link[rel="canonical"]', 'meta[property="og:locale"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]'];
const build = (d: Document) =>
  [...d.querySelectorAll('link[rel="stylesheet"][href*="/_astro/"], script[src*="/_astro/"]')].map((e) => e.getAttribute('href') ?? e.getAttribute('src')).join(' ');
const pages = new Map<string, Promise<Document>>();
const page = (href: string) => {
  let p = pages.get(href);
  if (!p) {
    p = fetch(href).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      const d = new DOMParser().parseFromString(await r.text(), 'text/html');
      if (build(d) !== build(document) || !PARTS.every((s) => d.querySelector(s))) throw new Error('another build');
      return d;
    });
    pages.set(href, p);
    // a fetch that failed is tried again at the next press
    p.catch(() => pages.delete(href));
  }
  return p;
};

// What the reader or this script has set on an element, which the other page's markup
// does not carry: an opened disclosure, the bar's mark and state, a clip being loaded.
const kept = (el: Element, name: string) =>
  name === 'open' || name === 'aria-current' || (el === bar && name === 'class') || (el instanceof HTMLVideoElement && (name === 'preload' || name === 'controls'));
const dress = (from: Element, to: Element, only?: string[]) => {
  const mine = (name: string) => !kept(from, name) && (!only || only.includes(name));
  for (const { name } of [...from.attributes]) if (!to.hasAttribute(name) && mine(name)) from.removeAttribute(name);
  for (const { name, value } of [...to.attributes]) if (from.getAttribute(name) !== value && mine(name)) from.setAttribute(name, value);
};
const file = (v: Element) => [v.getAttribute('poster'), ...[...v.querySelectorAll('source')].map((s) => `${s.getAttribute('src')} ${s.getAttribute('media')}`)].join('|');
const dropped = (n: Node) => saver && n instanceof Element && n.matches('source[data-anim]');
// `brief` is a change that is undone before it is seen (see `agree`), made for the length of
// the text: pictures and clips take up the same room in both languages and are left alone.
const morph = (from: Node, to: Node, brief = false) => {
  if (from.nodeType !== to.nodeType || from.nodeName !== to.nodeName) {
    (from as ChildNode).replaceWith(document.importNode(to, true));
    return;
  }
  if (from instanceof CharacterData) {
    if (from.data !== (to as CharacterData).data) from.data = (to as CharacterData).data;
    return;
  }
  if (!(from instanceof Element) || !(to instanceof Element)) return;
  if (brief && from.matches('img, video, source')) return;
  const clip = from instanceof HTMLVideoElement;
  // the same clip in both languages: only its description changes
  if (clip && file(from) === file(to)) return dress(from, to, ['aria-label', 'aria-hidden']);
  dress(from, to);
  const a = [...from.childNodes];
  const b = [...to.childNodes].filter((n) => !dropped(n));
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (!b[i]) a[i].remove();
    else if (!a[i]) from.append(document.importNode(b[i], true));
    else morph(a[i], b[i], brief);
  }
  // a clip recorded once for each language: the other file takes its place
  if (clip) reload(from);
};

// Returns how far the thing being looked at has moved since (null when it is gone).
const hold = () => {
  const edge = bar?.getBoundingClientRect().bottom ?? 0;
  // A picture or clip counts when at least half of it is on screen, or it takes up a
  // quarter of the screen's height; of those, the one showing the most.
  let big: Element | null = null;
  let most = 0;
  for (const el of document.querySelectorAll('main img, main video, main .graph svg')) {
    const r = el.getBoundingClientRect();
    const high = Math.min(r.bottom, innerHeight) - Math.max(r.top, edge);
    const seen = high * Math.min(r.width, innerWidth);
    if (seen > most && (high >= r.height / 2 || high >= (innerHeight - edge) / 4)) {
      most = seen;
      big = el;
    }
  }
  let el = big;
  if (!el) {
    // the innermost block of text under the bar's edge
    for (const c of document.querySelectorAll('main :is(p, h1, h2, h3, li, dt, dd, figcaption, summary, img, video, .graph), .foot')) {
      if (el && !el.contains(c)) break;
      const r = c.getBoundingClientRect();
      if (r.height > 0 && r.bottom > edge) el = c;
    }
  }
  if (!el) return () => null;
  const at = el;
  const r = at.getBoundingClientRect();
  const into = big === at || r.top >= edge ? 0 : (edge - r.top) / r.height;
  const line = r.top + into * r.height;
  return () => {
    if (!at.isConnected) return null;
    const now = at.getBoundingClientRect();
    return now.top + into * now.height - line;
  };
};

// The fall-back, an ordinary link: leave the reader's place for the other page.
const PLACE = 'place';
const topEdge = () => (bar?.offsetHeight ?? 0) + 12;
const lastAbove = (els: Element[]) => els.filter((el) => el.getBoundingClientRect().top <= topEdge()).at(-1);
const leave = (href: string) => {
  const section = lastAbove([...document.querySelectorAll('.chapter, #resume')]);
  const block = section && lastAbove([...section.querySelectorAll(':scope > .prose > *')]);
  const index = block ? [...block.parentElement!.children].indexOf(block) : -1;
  const r = (block ?? section)?.getBoundingClientRect();
  // the other page puts the top of the block at this line (see scroll-padding-top)
  const line = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const into = r && r.height ? Math.min(1, Math.max(0, (line - r.top) / r.height)) : 0;
  const to = new URL(href, location.href);
  try {
    sessionStorage.setItem(PLACE, JSON.stringify({ id: section?.id ?? null, index, into, at: Date.now() }));
  } catch {
    // no storage: at least the chapter's own anchor
    if (section) to.hash = section.id;
  }
  // In the place of this step in the history, as a change in place would have been.
  location.replace(to.href);
};

const links = [...document.querySelectorAll<HTMLAnchorElement>('a[hreflang]')];
// Fetch the page the link points to while the browser has nothing to do, once this page has
// loaded. (After a change of language both pages are at hand: see `swap`.)
const idle = (window as Window & { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 800));
const ahead = () => {
  if (!saver && links[0]) idle(() => void page(links[0].href).catch(() => {}));
};

// A page that opens is announced to a screen reader by its title; a page changed in place is
// not. This says the new title, in the new language.
const said = document.createElement('p');
said.className = 'sr-only';
said.setAttribute('aria-live', 'polite');
document.body.append(said);

// The page becomes the other one: its words and pictures, its head, its language.
const swap = (other: Document, brief = false) => {
  // The page being left is kept as it is now, under the address the link will point back to:
  // from here on both pages are at hand, and neither is fetched again (see `agree`).
  const behind = new URL(other.querySelector('a[hreflang]')?.getAttribute('href') ?? '', location.href).href;
  if (!pages.has(behind)) pages.set(behind, Promise.resolve(document.cloneNode(true) as Document));
  for (const s of PARTS) morph(document.querySelector(s)!, other.querySelector(s)!, brief);
  for (const s of HEAD) {
    const a = document.querySelector(s);
    const b = other.querySelector(s);
    if (a && b) dress(a, b);
  }
  root.lang = other.documentElement.lang;
  document.title = other.title;
  // the light and dark switch says its name in the new language
  paint(root.dataset.theme ?? 'light');
  tend();
};
// The same, with the reader kept where they are.
const put = (other: Document) => {
  const moved = hold();
  swap(other);
  const settle = () => {
    const d = moved();
    if (d && Math.abs(d) >= 0.5) scrollBy({ top: d, behavior: 'instant' });
  };
  settle();
  requestAnimationFrame(settle);
};
let turning = false;
const turn = async (href: string) => {
  if (turning) return;
  turning = true;
  // Back or Forward between the press and the change wins: the page then stays as it is.
  const from = location.href;
  const still = () => location.href === from;
  try {
    const slow = new Promise<never>((_, no) => setTimeout(no, 800));
    const other = await Promise.race([page(href), slow]);
    crossFade(() => {
      if (!still()) return;
      try {
        put(other);
        // the step the reader is on is now the other page's: no step is added
        history.replaceState(history.state, '', href);
        said.lang = root.lang;
        said.textContent = document.title;
      } catch {
        leave(href);
      }
    });
  } catch {
    if (still()) leave(href);
  } finally {
    turning = false;
  }
};
for (const a of links) {
  // about to be pressed: have the other page ready
  const ready = () => void page(a.href).catch(() => {});
  a.addEventListener('pointerenter', ready);
  a.addEventListener('focus', ready);
  a.addEventListener('touchstart', ready, { passive: true });
  a.addEventListener('click', (e) => {
    // a press that asks for a new tab or window stays an ordinary link
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    turn(a.href);
  });
}
if (document.readyState === 'complete') ahead();
else addEventListener('load', ahead, { once: true });
// A link within the page ("Story", "Résumé") does add a step to the history, and a step keeps
// the address it was made at. Back or Forward onto one made before the language was changed
// arrives at the other page's address (the one the language link points to). The reader's
// language stays: the step's address is changed to it.
// The reader's place on that step is another matter. The browser remembers it as a distance
// down the page, measured while the page was in the other language and its text had another
// length. So the page is put in that language for a moment, the browser places the reader
// (in Chrome right after this is called), and the page is changed back around that place: all
// of it before the next frame is drawn.
// When the other page has to be fetched first (after a reload, say), the browser has placed
// the reader by then. The distance it chose is read (it is made to go there at once, not as a
// smooth scroll) and used in the same way, unless the reader has moved on. Without the other
// page the reader keeps their language but not their place.
const same = (a: string, b: string) => a.replace(/index\.html$/, '') === b.replace(/index\.html$/, '');
// the address of the page as it is shown
const own = () => new URL(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href).pathname;
// while a step is being put right: the address of the reader's page
let mine = '';
const agree = async () => {
  const link = links[0];
  const first = !mine;
  if (!link || (first && !same(link.pathname, location.pathname))) return;
  if (first) mine = own();
  const to = mine;
  // Where the browser put the reader is known from the next frame on. The step's address is
  // changed then and not before, so as not to get in the browser's way.
  let placed = NaN;
  const frame = new Promise<void>((done) =>
    requestAnimationFrame(() => {
      placed = scrollY;
      try {
        if (!same(to, location.pathname)) history.replaceState(history.state, '', to + location.hash);
      } finally {
        done();
      }
    }),
  );
  // One step at a time: a step arrived at while another is being put right gets its address,
  // and the place the browser gave it.
  if (!first) return;
  root.style.scrollBehavior = 'auto';
  // A browser may place the reader before this is called (Chrome does it after). The text
  // must then change length without the browser moving the page to make up for it (scroll
  // anchoring).
  root.style.overflowAnchor = 'none';
  try {
    const there = await page(link.href).catch(() => null);
    const late = !Number.isNaN(placed);
    if (there && (!late || Math.abs(scrollY - placed) < 2)) {
      swap(there, true);
      if (late) scrollTo({ top: placed, behavior: 'instant' });
      else await frame;
      if (!same(own(), to)) put(await page(links[0].href));
    }
    await frame;
  } catch {
    // the page is neither one nor the other: load the reader's own
    location.replace(to + location.hash);
  } finally {
    root.style.scrollBehavior = '';
    root.style.overflowAnchor = '';
    mine = '';
  }
};
addEventListener('popstate', agree);
// The same for a page the browser kept in memory and brings back as it was left.
addEventListener('pageshow', (e) => {
  if (e.persisted) agree();
});
// Arriving through the fall-back: the script in <head> goes to the place before the first
// frame where the browser supports it. Here it runs once more for browsers that do not,
// and again when loading ends, in case late layout (a font arriving) moved the spot.
const toPlace = (window as Window & { __toPlace?: () => void }).__toPlace;
if (toPlace) {
  toPlace();
  if (document.readyState !== 'complete') addEventListener('load', () => requestAnimationFrame(toPlace), { once: true });
}
