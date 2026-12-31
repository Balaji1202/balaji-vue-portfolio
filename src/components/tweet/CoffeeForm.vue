<script setup lang="ts">
import { reactive, ref } from 'vue';

const emit = defineEmits<{ submitted: [] }>();

const FORM_NAME = 'coffee-with-me';

const form = reactive({ message: '', contact: '' });
const focused = reactive({ message: false, contact: false });
const status = ref<'idle' | 'sending' | 'error'>('idle');

/** Netlify Forms accepts a urlencoded POST to any page of the site. */
async function handleSubmit() {
  if (!form.message || !form.contact || status.value === 'sending') return;
  status.value = 'sending';
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': FORM_NAME, ...form }).toString(),
    });
    if (!response.ok) throw new Error(`Form submission failed with status ${response.status}`);
    emit('submitted');
  } catch {
    status.value = 'error';
  }
}
</script>

<template>
  <form
    autocomplete="off"
    :name="FORM_NAME"
    method="post"
    data-netlify="true"
    data-netlify-honeypot="bot-field"
    @submit.prevent="handleSubmit"
  >
    <input type="hidden" name="form-name" :value="FORM_NAME" />
    <p class="honeypot">
      <label>Leave this empty: <input name="bot-field" tabindex="-1" /></label>
    </p>
    <div class="coffee-form">
      <div class="coffee-ques">
        <label
          class="coffee-label"
          :class="{ active: focused.message || form.message }"
          for="message"
          >Your message</label
        >
        <textarea
          id="message"
          v-model="form.message"
          required
          cols="40"
          rows="3"
          class="coffee-input"
          name="message"
          @focus="focused.message = true"
          @blur="focused.message = false"
        />
      </div>
      <div class="coffee-ques">
        <label
          class="coffee-label"
          :class="{ active: focused.contact || form.contact }"
          for="contact"
          >Contact handle</label
        >
        <input
          id="contact"
          v-model="form.contact"
          required
          class="coffee-input"
          type="text"
          name="contact"
          @focus="focused.contact = true"
          @blur="focused.contact = false"
        />
      </div>
    </div>
    <div class="coffee-submit-wrapper">
      <input
        class="coffee-submit"
        type="submit"
        :value="status === 'sending' ? 'Sending…' : 'Send'"
        :disabled="status === 'sending'"
      />
      <p v-if="status === 'error'" class="coffee-error" role="alert">
        That didn't go through. Please try again, or reach me through the contact links.
      </p>
    </div>
  </form>
</template>

<style lang="css" scoped>
.coffee-form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 1rem;
}
.coffee-ques {
  position: relative;
  margin: 1rem 0;
}
.coffee-label {
  position: absolute;
  top: 0;
  font-size: 20px;
  margin: 0.8rem;
  padding: 0.1rem 0.8rem;
  background-color: var(--theme-base-body);
  border-radius: 0.5rem;
  transition: 0.5s;
  pointer-events: none;
  color: rgb(101, 119, 134);
  border: 1px solid var(--theme-base-body);
}
.coffee-input {
  width: 100%;
  padding: 20px;
  border: 1px solid var(--theme-base-text);
  font-size: 20px;
  background-color: var(--theme-base-body);
  color: var(--theme-base-text);
  transition: 0.5s;
  border-radius: 1rem;
}
.coffee-input:focus {
  outline: none;
  border: 1px solid rgb(29, 161, 242);
}
.active {
  top: -25px;
  border: 1px solid rgb(29, 161, 242);
}
.coffee-submit-wrapper {
  width: 100%;
  text-align: center;
}
.coffee-submit {
  width: 7rem;
  padding: 0.5rem;
  border-radius: 9999px;
  background: rgb(29, 161, 242);
  color: white;
  border: none;
  font-size: 20px;
  cursor: pointer;
  transition: 0.5s;
  margin-top: 1rem;
}
.coffee-submit:hover {
  background-color: rgb(26, 145, 218);
  transition: 0.5s;
}
.coffee-error {
  color: rgb(224, 36, 94);
  font-size: 15px;
  margin-top: 0.5rem;
}
.honeypot {
  display: none;
}
</style>
