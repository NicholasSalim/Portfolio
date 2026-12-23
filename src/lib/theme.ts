export type Theme = "dark" | "light";

export const DEFAULT_THEME: Theme = "dark";
export const THEME_ATTRIBUTE = "data-theme";
export const THEME_STORAGE_KEY = "portfolio-theme";

export const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = stored === 'light' || stored === 'dark' ? stored : '${DEFAULT_THEME}';
    document.documentElement.setAttribute('${THEME_ATTRIBUTE}', theme);
  } catch (e) {}
})();
`;
