// Clips play only while on screen. Visitors who asked for less motion or less data
// keep the still poster and get ordinary controls instead.
import { calm } from './fade';

const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
export const saver = conn?.saveData === true;
const still = calm.matches || saver;
// A moving drawing (animated WebP) already falls back to its still for reduced motion;
// on data saving, drop the moving source before the lazy image loads.
if (saver) document.querySelectorAll('source[data-anim]').forEach((s) => s.remove());
// One clip plays at a time: the one with the largest share of itself on screen (the one
// nearest the middle when two are equal). Two clips decoding together made scrolling
// stutter: in Chrome the whole page fell to 30 frames a second from the first moment
// two played at once, and stayed there.
const shown = new Map<HTMLVideoElement, number>();
let playing: HTMLVideoElement | null = null;
let next = 0;
const middle = (v: HTMLVideoElement) => {
  const r = v.getBoundingClientRect();
  return Math.abs(r.top + r.height / 2 - innerHeight / 2);
};
const pick = () => {
  let best: HTMLVideoElement | null = null;
  let share = 0;
  for (const [v, s] of shown) {
    if (s > share + 0.01 || (best && Math.abs(s - share) <= 0.01 && middle(v) < middle(best))) {
      best = v;
      share = s;
    }
  }
  if (best === playing) return;
  const handover = Boolean(playing && !playing.paused);
  playing?.pause();
  playing = best;
  clearTimeout(next);
  // after another clip stops, the next one waits a moment, so the two never overlap
  if (best && handover) next = window.setTimeout(() => playing === best && best.play().catch(() => {}), 160);
  else best?.play().catch(() => {});
};
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting && e.intersectionRatio >= 0.05) shown.set(v, e.intersectionRatio);
      else shown.delete(v);
    }
    pick();
  },
  { threshold: [0, 0.05, 0.2, 0.4, 0.6, 0.8, 1] },
);
// A clip starts loading about a screen before it arrives, so that it is ready to play
// the moment it is shown and the first frames are not fetched in the middle of a scroll.
const warm = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      (e.target as HTMLVideoElement).preload = 'auto';
      warm.unobserve(e.target);
    }
  },
  { rootMargin: '100% 0px' },
);
// Every clip on the page is looked after, and one that has left the page is let go.
// Run again after the language changes, in case a clip was put in or taken out.
const tended = new Set<HTMLVideoElement>();
export const tend = () => {
  for (const v of document.querySelectorAll<HTMLVideoElement>('[data-clip]')) {
    if (tended.has(v)) continue;
    tended.add(v);
    // Background footage stays a still picture; clips inside the story get controls.
    if (still) v.controls = !v.classList.contains('cover');
    else {
      io.observe(v);
      warm.observe(v);
    }
  }
  for (const v of tended) {
    if (v.isConnected) continue;
    tended.delete(v);
    io.unobserve(v);
    warm.unobserve(v);
    shown.delete(v);
    if (playing === v) playing = null;
  }
};
tend();
// A clip whose file has changed (one recorded once for each language): the new file is loaded,
// and it plays on if it is the clip that was playing.
export const reload = (v: HTMLVideoElement) => {
  v.load();
  if (v === playing) v.play().catch(() => {});
};
