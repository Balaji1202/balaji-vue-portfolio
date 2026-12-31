<script setup lang="ts">
import { computed } from 'vue';
import { useUiStore } from '@/stores/ui';

const props = defineProps<{ navName: string; href: string }>();

const ui = useUiStore();
const isActive = computed(() => ui.activeSection === props.href);
</script>

<template>
  <div class="nav-items">
    <button
      type="button"
      class="nav-link plain-button"
      :class="{ 'link-active-style': isActive }"
      :aria-current="isActive ? 'true' : undefined"
      :aria-label="navName"
      @click="ui.goToSection(href, { highlight: true })"
    >
      <slot></slot>
      <span class="nav-text">{{ navName }}</span>
    </button>
  </div>
</template>

<style scoped>
.nav-items {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0.3rem 0.3rem 0.3rem 0.1rem;
  margin-left: -0.3rem;
}
.nav-link {
  text-decoration: none;
  display: flex;
  align-items: center;
  padding: 0.17rem 0rem 0.17rem 0.5rem;
  border-radius: 9999px;
  color: var(--theme-base-text);
  cursor: pointer;
  transition: 0.5s;
}
.nav-text {
  font-weight: bold;
  padding: 0 1.5rem 0 0.8rem;
}
@media (hover: hover) {
  .nav-link:hover {
    background-color: var(--theme-base-hover);
    color: var(--accent);
  }
  .nav-link:not(.link-active-style):hover :deep(.svg-theme-text) {
    fill: var(--accent);
  }
}
.link-active-style {
  color: var(--accent);
}
.link-active-style :deep(.svg-theme-background) {
  fill: var(--accent);
}
@media (max-width: 1050px) {
  .nav-text {
    display: none;
    padding: 0;
    font-size: 0;
  }
  .nav-items {
    margin-left: 0;
  }
  .nav-link {
    padding: 0.17rem;
  }
  .nav-text {
    padding: 0.2 1.5rem 0 0.8rem;
  }
}
@media (max-width: 520px) {
  .nav-items {
    margin-left: 0;
  }
  .nav-link {
    padding: 0.17rem;
  }
  .nav-text {
    padding: 0.2 1.5rem 0 0.8rem;
  }
}
</style>
