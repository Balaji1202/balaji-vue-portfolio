<script setup lang="ts">
import type { Link } from '../../../sites/schema';
import LinkList from '../common/LinkList.vue';
import TagIcon from '../icons/TagIcon.vue';

defineProps<{ title: string; content: string; tags?: string; links: Link[] }>();
</script>

<template>
  <div>
    <span style="font-weight: 600; font-size: 17px; color: rgb(101, 119, 134)">{{ title }}</span>
    <p style="margin-top: 0.5rem">{{ content }}</p>
    <template v-if="tags">
      <TagIcon />
      <!-- Spaces kept from the original design: one between the tag icon and the text. -->
      <span class="project-sub-text">{{ ` ${tags} ` }}</span>
    </template>
    <LinkList :links="links" />
  </div>
</template>

<style scoped>
.project-sub-text {
  color: rgb(101, 119, 134);
  font-size: 15.2px;
}
</style>
