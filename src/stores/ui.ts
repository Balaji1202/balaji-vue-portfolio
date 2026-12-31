import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export type Theme = 'light' | 'dark';

// Kept from the original site so returning visitors keep their theme.
const THEME_STORAGE_KEY = 'userLastPreferedTheme';

function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export const useUiStore = defineStore('ui', () => {
  const theme = ref<Theme>(readStoredTheme());
  /** The navigation item shown as selected; null once the contact button is used. */
  const activeSection = ref<string | null>('home');

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
  }

  function goToSection(id: string, options: { highlight: boolean }) {
    activeSection.value = options.highlight ? id : null;
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  watch(
    theme,
    (value) => {
      document.documentElement.dataset.theme = value;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, value);
      } catch {
        // Storage can be unavailable in private browsing; the theme still applies for this visit.
      }
    },
    { immediate: true },
  );

  return { theme, activeSection, toggleTheme, goToSection };
});
