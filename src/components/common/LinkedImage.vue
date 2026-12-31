<script setup lang="ts">
import { computed } from 'vue';
import { siteImage } from '@/site';

const props = withDefaults(
  defineProps<{
    image?: string;
    href?: string;
    /** Where the image sits relative to the text, which decides its outer margin. */
    position?: 'top' | 'bottom';
  }>(),
  { image: undefined, href: undefined, position: 'bottom' },
);

const photo = computed(() => (props.image ? siteImage(props.image) : undefined));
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
        :src="photo?.src"
        :width="photo?.width"
        :height="photo?.height"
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
  height: auto;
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
