<script setup lang="ts">
import { site } from '@/site';
import ExtrasCard from './ExtrasCard.vue';
import ExtrasPanelTitle from './ExtrasPanelTitle.vue';
import SiteCredit from './SiteCredit.vue';
</script>

<template>
  <div class="extras-panel">
    <ExtrasPanelTitle />
    <ExtrasCard v-for="extra in site.extras" :key="extra.headerTitle" :extra="extra" />
    <SiteCredit />
  </div>
</template>

<style scoped lang="css">
.extras-panel {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin: 0 10%;
  transition: 0.5s;
  margin-bottom: 5rem;
}
</style>
