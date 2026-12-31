<script setup lang="ts">
import type { Extra } from '../../../sites/schema';
import ExtrasFooter from './ExtrasFooter.vue';
import ExtrasHeader from './ExtrasHeader.vue';
import ExtrasItem from './ExtrasItem.vue';

defineProps<{ extra: Extra }>();
</script>

<template>
  <section class="extras-wrapper" :aria-label="extra.headerTitle">
    <ExtrasHeader :header-title="extra.headerTitle" :image="extra.image" />
    <ExtrasItem
      v-for="item in extra.contents"
      :key="item.title"
      :item="item"
      :image-position="extra.type === 'blogs' ? 'top' : 'bottom'"
    />
    <ExtrasFooter :footer-title="extra.footerTitle" :footer-link="extra.footerLink" />
  </section>
</template>

<style lang="css" scoped>
.extras-wrapper {
  margin-top: 2rem;
}
</style>
