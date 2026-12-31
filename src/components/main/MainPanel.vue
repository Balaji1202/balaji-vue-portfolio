<script setup lang="ts">
import { site, siteImage } from '@/site';
import ExtrasPanel from '../extras/ExtrasPanel.vue';
import TweetCard from '../tweet/TweetCard.vue';
import HeaderPanel from './HeaderPanel.vue';
import MainProfileInfo from './MainProfileInfo.vue';
import ProfileMainAvatar from './ProfileMainAvatar.vue';

// Width and height let the browser reserve the banner's space before it loads.
const banner = siteImage(site.header.background);
</script>

<template>
  <div class="main-panel">
    <HeaderPanel />
    <div class="main-content">
      <div id="home" class="header-banner">
        <img
          class="header-image"
          :src="banner.src"
          :width="banner.width"
          :height="banner.height"
          alt=""
        />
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
  height: auto;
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
