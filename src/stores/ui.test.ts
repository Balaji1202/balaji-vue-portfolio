import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { useUiStore } from './ui';

describe('ui store', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    setActivePinia(createPinia());
  });

  it('starts light, applies the theme to <html> and remembers a change', async () => {
    const ui = useUiStore();
    expect(document.documentElement.dataset.theme).toBe('light');

    ui.toggleTheme();
    await nextTick();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('userLastPreferedTheme')).toBe('dark');
  });

  it('restores the stored theme', () => {
    localStorage.setItem('userLastPreferedTheme', 'dark');
    expect(useUiStore().theme).toBe('dark');
  });

  it('highlights and scrolls to a section, or clears the highlight', () => {
    const section = document.createElement('div');
    section.id = 'projects';
    const scrollIntoView = vi.fn();
    section.scrollIntoView = scrollIntoView;
    document.body.append(section);
    const ui = useUiStore();

    ui.goToSection('projects', { highlight: true });
    expect(ui.activeSection).toBe('projects');
    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'center', behavior: 'smooth' });

    ui.goToSection('projects', { highlight: false });
    expect(ui.activeSection).toBeNull();
    section.remove();
  });
});
