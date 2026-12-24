export type Theme = "dark" | "light";

export const DEFAULT_THEME: Theme = "dark";
export const THEME_ATTRIBUTE = "data-theme";
export const THEME_STORAGE_KEY = "portfolio-theme";

export function syncFavicon(theme: Theme) {
  const href = `${theme === "light" ? "/icon-light.svg" : "/icon-dark.svg"}?t=${theme}`;
  // Replace existing icon links so Chromium/Firefox immediately repaint the tab icon
  document.querySelectorAll('link[rel*="icon"]').forEach((el) => el.remove());
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = href;
  document.head.appendChild(link);
}

export const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = stored === 'light' || stored === 'dark' ? stored : '${DEFAULT_THEME}';
    document.documentElement.setAttribute('${THEME_ATTRIBUTE}', theme);
    var href = (theme === 'light' ? '/icon-light.svg' : '/icon-dark.svg') + '?t=' + theme;
    document.querySelectorAll('link[rel*="icon"]').forEach(function(el) { el.remove(); });
    var link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = href;
    document.head.appendChild(link);
  } catch (e) {}
})();
`;
