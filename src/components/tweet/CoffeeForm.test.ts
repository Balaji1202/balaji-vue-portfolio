import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import CoffeeForm from './CoffeeForm.vue';

async function fillAndSubmit() {
  const wrapper = mount(CoffeeForm);
  await wrapper.get('#message').setValue('Coffee next week?');
  await wrapper.get('#contact').setValue('@someone');
  await wrapper.get('form').trigger('submit');
  await flushPromises();
  return wrapper;
}

describe('CoffeeForm', () => {
  it('posts the form to Netlify and reports success', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const wrapper = await fillAndSubmit();

    expect(fetchMock).toHaveBeenCalledWith('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'form-name=coffee-with-me&message=Coffee+next+week%3F&contact=%40someone',
    });
    expect(wrapper.emitted('submitted')).toHaveLength(1);
    vi.unstubAllGlobals();
  });

  it('shows an error and does not report success when the post fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

    const wrapper = await fillAndSubmit();

    expect(wrapper.emitted('submitted')).toBeUndefined();
    expect(wrapper.get('[role="alert"]').text()).toContain("didn't go through");
    vi.unstubAllGlobals();
  });
});
