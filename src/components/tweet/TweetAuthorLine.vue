<script setup lang="ts">
import { site } from '@/site';
import VerifiedBadge from '../icons/VerifiedBadge.vue';

defineProps<{ eventDate: string }>();
</script>

<template>
  <div class="profile-text">
    <div class="profile-name">
      {{ site.profileHandler.name }}
    </div>
    <VerifiedBadge />
    <div class="profile-handle">
      {{ site.profileHandler.handle }}
    </div>
    <div class="profile-store profile-store-dot">·</div>
    <div class="profile-store">{{ eventDate }}</div>
  </div>
</template>
<style lang="css" scoped>
.profile-text {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  flex-wrap: wrap;
  padding-bottom: 0.5rem;
}
.profile-name {
  font-size: 17px;
  font-weight: bold;
  padding-right: 0.2rem;
}
.profile-handle {
  font-size: 15px;
  padding-left: 0.2rem;
  color: rgb(101, 119, 134);
}
.profile-store {
  font-size: 15px;
  color: rgb(101, 119, 134);
}
.profile-store-dot {
  padding: 0 0.4rem;
}
.profile-text :deep(.verified-badge) {
  width: 1rem;
  height: 1rem;
}
</style>
