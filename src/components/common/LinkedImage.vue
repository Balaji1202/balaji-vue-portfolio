<script setup lang="ts">
import { imageUrl } from '@/site';

withDefaults(
  defineProps<{
    image?: string;
    href?: string;
    /** Where the image sits relative to the text, which decides its outer margin. */
    position?: 'top' | 'bottom';
  }>(),
  { image: undefined, href: undefined, position: 'bottom' },
);
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    v-if="image"
    :href="href"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
  >
    <div class="tweet-image-container">
      <img
        loading="lazy"
        decoding="async"
        class="event-image"
        :class="`event-image-${position}`"
        :src="imageUrl(image)"
        alt=""
      />
    </div>
  </component>
</template>

<style lang="css" scoped>
.tweet-image-container {
  display: flex;
  justify-content: center;
}
.event-image {
  width: 100%;
  height: 100%;
  box-shadow: var(--shadow-header-theme);
  border-radius: 10px;
}
.event-image-bottom {
  margin-top: 1.5rem;
}
.event-image-top {
  margin-bottom: 1.5rem;
}
</style>
