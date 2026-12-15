// Colour theme: follows the system until the visitor picks one; the pick is remembered on this device.
// The script in <head> (Page.astro) has set the theme before the first paint; this file takes over from it.
import { crossFade } from './fade';

const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const picked = () => {
  try {
    const t = localStorage.getItem('theme');
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
};
// Run again after the language changes: the switch says its name in that language.
export const paint = (theme: string) => {
  root.dataset.theme = theme;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.removeAttribute('media');
    m.content = theme === 'dark' ? '#111312' : '#f2f3f0';
  });
  toggle?.setAttribute('aria-label', (theme === 'dark' ? toggle.dataset.toLight : toggle.dataset.toDark) ?? '');
};
paint(root.dataset.theme ?? (systemDark.matches ? 'dark' : 'light'));
const change = (theme: string) => crossFade(() => paint(theme));
toggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    // Picking what the system already says goes back to following the system.
    if (next === (systemDark.matches ? 'dark' : 'light')) localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
  } catch {}
  change(next);
});
systemDark.addEventListener('change', (e) => {
  if (!picked()) change(e.matches ? 'dark' : 'light');
});
