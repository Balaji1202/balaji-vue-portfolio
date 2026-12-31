<script setup lang="ts">
import type { Tweet } from '../../../sites/schema';
import LinkedImage from '../common/LinkedImage.vue';
import LinkList from '../common/LinkList.vue';
import CoffeeCard from './CoffeeCard.vue';
import ContactLinks from './ContactLinks.vue';
import PinnedLabel from './PinnedLabel.vue';
import TweetActions from './TweetActions.vue';
import TweetAuthorLine from './TweetAuthorLine.vue';
import TweetAvatar from './TweetAvatar.vue';

defineProps<{ tweet: Tweet }>();
</script>

<template>
  <article class="tweet-container-wrapper">
    <PinnedLabel v-if="tweet.pinnedMsg" :pinned-message="tweet.pinnedMsg" />
    <div class="tweet-container">
      <TweetAvatar />
      <div class="event-container">
        <TweetAuthorLine :event-date="tweet.eventDate" />
        <!-- Content is trusted HTML written by the site owner in the site config. -->
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="event-description" v-html="tweet.content"></div>
        <div v-if="tweet.extra" class="event-description">
          <LinkList v-if="tweet.extra.type === 'project'" :links="tweet.extra.links" />
          <CoffeeCard v-else-if="tweet.extra.type === 'coffee'" />
          <ContactLinks v-else-if="tweet.extra.type === 'contact'" />
        </div>
        <LinkedImage v-if="tweet.eventImg" :image="tweet.eventImg" :href="tweet.tweetImgHref" />
        <TweetActions />
      </div>
    </div>
  </article>
</template>
<style scoped>
.tweet-container-wrapper {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: 0.5s;
  border-bottom: 1px solid rgba(101, 119, 134, 0.3);
}
.tweet-container-wrapper:hover {
  background-color: var(--tweet-theme-hover);
  transition: 0.5s;
}
.tweet-container {
  padding: 1rem 0.5rem;
  color: var(--theme-base-text);
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
}
.event-container {
  padding: 0 0.8rem;
  width: 100%;
}
.event-description {
  font-size: 16px;
  line-height: 1.5rem;
}
</style>
