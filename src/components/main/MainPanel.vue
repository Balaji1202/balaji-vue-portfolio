<script setup lang="ts">
import { imageUrl, site } from '@/site';
import ExtrasPanel from '../extras/ExtrasPanel.vue';
import TweetCard from '../tweet/TweetCard.vue';
import HeaderPanel from './HeaderPanel.vue';
import MainProfileInfo from './MainProfileInfo.vue';
import ProfileMainAvatar from './ProfileMainAvatar.vue';
</script>

<template>
  <div class="main-panel">
    <HeaderPanel />
    <div class="main-content">
      <div id="home" class="header-banner">
        <img class="header-image" :src="imageUrl(site.header.background)" alt="" />
      </div>
      <ProfileMainAvatar />
      <MainProfileInfo id="explore" />
      <TweetCard
        v-for="(tweet, index) in site.tweets"
        :id="tweet.id"
        :key="tweet.id ?? index"
        :tweet="tweet"
      />
    </div>
    <ExtrasPanel class="main-col-wrap" />
  </div>
</template>

<style scoped>
.main-panel {
  display: flex;
  flex-direction: column;
}
.main-content {
  background-color: var(--theme-base-body);
  transition: 0.5s;
  margin-bottom: 5rem;
}
.header-image {
  width: 100%;
}
.main-col-wrap {
  display: none;
}
@media (max-width: 839px) {
  .main-col-wrap {
    display: block;
  }
  .main-content {
    margin-bottom: 3rem;
  }
}
</style>
