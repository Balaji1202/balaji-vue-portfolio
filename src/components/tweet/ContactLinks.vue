<script setup lang="ts">
import { site } from '@/site';
import ContactIcon from '../icons/ContactIcon.vue';
</script>

<template>
  <div class="contact-tweet">
    <a
      v-for="contact in site.contacts ?? []"
      :key="contact.href"
      :href="contact.href"
      :aria-label="contact.logo"
      target="_blank"
      rel="noopener noreferrer"
    >
      <ContactIcon :logo="contact.logo" />
    </a>
  </div>
</template>

<style lang="css" scoped>
.contact-tweet {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-evenly;
  align-items: center;
  margin-top: 1rem;
}
</style>
