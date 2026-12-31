<script setup lang="ts">
import { imageUrl, site } from '@/site';
</script>

<template>
  <img class="profile-image" :src="imageUrl(site.profileHandler.image)" alt="" />
</template>

<style lang="css" scoped>
.profile-image {
  width: 3.1rem;
  height: 3.1rem;
  border-radius: 9999px;
}
</style>
