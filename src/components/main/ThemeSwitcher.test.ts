import { createPinia } from 'pinia';
import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it } from 'vitest';
import ThemeSwitcher from './ThemeSwitcher.vue';

describe('ThemeSwitcher', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('switches the page to dark and labels the next action', async () => {
    const wrapper = mount(ThemeSwitcher, { global: { plugins: [createPinia()] } });
    const button = wrapper.get('button');
    expect(button.attributes('aria-label')).toBe('Switch to dark theme');

    await button.trigger('click');

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(button.attributes('aria-label')).toBe('Switch to light theme');
  });
});
