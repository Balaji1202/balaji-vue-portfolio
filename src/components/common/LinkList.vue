<script setup lang="ts">
import type { Link } from '../../../sites/schema';
import LinkIcon from '../icons/LinkIcon.vue';
import ExternalLink from './ExternalLink.vue';

defineProps<{ links: Link[] }>();
</script>

<template>
  <div class="project-links">
    <ExternalLink
      v-for="link in links"
      :key="link.href + link.name"
      :href="link.href"
      :display="link.name"
    >
      <LinkIcon :type="link.type" />
    </ExternalLink>
  </div>
</template>

<style scoped>
.project-links {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  width: fit-content;
}
</style>
