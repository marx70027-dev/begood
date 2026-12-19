// Inline script injected into <head> so the correct theme class is applied
// to <html> before first paint (no flash of unstyled content). Mirrors the
// pattern from Next.js's "preventing flash before hydration" guide, adapted
// to this project's class-based `.dark` Tailwind variant instead of a
// `data-theme` attribute.
export const THEME_STORAGE_KEY = "weblirev-theme";

export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=localStorage.getItem(k);var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;
