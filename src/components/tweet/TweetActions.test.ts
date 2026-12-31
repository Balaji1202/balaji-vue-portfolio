import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import TweetActions from './TweetActions.vue';

describe('TweetActions', () => {
  it('adds one to the like count and takes it back on a second click', async () => {
    const wrapper = mount(TweetActions);
    const like = wrapper.get('button[aria-label="Like"]');
    const initial = Number(like.text());

    await like.trigger('click');
    expect(Number(like.text())).toBe(initial + 1);
    expect(like.attributes('aria-pressed')).toBe('true');

    await like.trigger('click');
    expect(Number(like.text())).toBe(initial);
    expect(like.attributes('aria-pressed')).toBe('false');
  });

  it('starts every count inside its decorative range', () => {
    const wrapper = mount(TweetActions);
    const count = (label: string) => Number(wrapper.get(`button[aria-label="${label}"]`).text());
    expect(count('Comment')).toBeGreaterThanOrEqual(50);
    expect(count('Comment')).toBeLessThan(100);
    expect(count('Like')).toBeGreaterThanOrEqual(400);
    expect(count('Like')).toBeLessThan(500);
  });
});
