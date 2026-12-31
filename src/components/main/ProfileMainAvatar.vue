<script setup lang="ts">
import { site, siteImage } from '@/site';

// Width and height let the browser size the avatar before it loads.
const avatar = siteImage(site.avatar.img);
</script>

<template>
  <div class="main-avatar-wrapper">
    <div class="avatar-wrapper">
      <img
        class="main-avatar"
        :src="avatar.src"
        :width="avatar.width"
        :height="avatar.height"
        :alt="site.profile.name"
      />
    </div>
    <a
      class="follow-anchor"
      :href="site.avatar.followUrl"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div class="follow-link">
        <span>Follow</span>
      </div>
    </a>
  </div>
</template>

<style scoped>
.main-avatar-wrapper {
  display: flex;
  justify-content: flex-start;
}
.main-avatar {
  width: 35%;
  height: auto;
  border-radius: 9999px;
  border: 4px solid white;
}
.avatar-wrapper {
  width: fit-content;
  margin-top: -13%;
  margin-left: 0.5rem;
}
.follow-anchor {
  margin-left: auto;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  margin-right: 1rem;
  margin-top: 0.5rem;
  color: rgb(29, 161, 242);
  width: fit-content;
  cursor: pointer;
  height: fit-content;
}
.follow-link {
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  border: 1px solid rgb(29, 161, 242);
  transition: 0.5s;
}
.follow-link:hover {
  background-color: var(--theme-base-hover);
  transition: 0.5s;
}
@media (max-width: 520px) {
  .linkedin-profile-svg {
    width: 2rem;
    height: 2rem;
  }
}
@media (max-width: 400px) {
  .main-avatar {
    width: 45%;
  }
}
</style>
