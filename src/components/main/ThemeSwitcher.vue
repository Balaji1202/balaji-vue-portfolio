<script setup lang="ts">
import { computed } from 'vue';
import moonIcon from '@/assets/moon.svg';
import sunIcon from '@/assets/sun.svg';
import { useUiStore } from '@/stores/ui';

const ui = useUiStore();
const nextTheme = computed(() => (ui.theme === 'light' ? 'dark' : 'light'));
</script>

<template>
  <div class="theme-switcher nav-links-list">
    <button
      type="button"
      class="links plain-button"
      :aria-label="`Switch to ${nextTheme} theme`"
      @click="ui.toggleTheme"
    >
      <img :src="ui.theme === 'light' ? moonIcon : sunIcon" alt="" class="theme-switcher-img" />
    </button>
  </div>
</template>

<style scoped>
.theme-switcher {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-content: center;
}
.theme-switcher-img {
  height: 2.5rem;
  padding: 0.5rem;
  animation: rotate-switcher 3s linear infinite;
  animation-play-state: paused;
}
@media (hover: hover) {
  .links:hover .theme-switcher-img {
    animation-play-state: running;
  }
}
.links {
  text-decoration: none;
  cursor: pointer;
  display: flex;
}
@keyframes rotate-switcher {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
