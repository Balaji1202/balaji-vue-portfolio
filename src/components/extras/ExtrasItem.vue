<script setup lang="ts">
import type { ExtraContent } from '../../../sites/schema';
import LinkedImage from '../common/LinkedImage.vue';
import ExtrasContent from './ExtrasContent.vue';

defineProps<{
  item: ExtraContent;
  /** Blog cards show the image above the text, project cards below it. */
  imagePosition: 'top' | 'bottom';
}>();
</script>

<template>
  <div class="content-container-wrapper">
    <div class="content-container">
      <div class="event-container">
        <LinkedImage
          v-if="imagePosition === 'top'"
          :image="item.image"
          :href="item.imageHref"
          position="top"
        />
        <div class="event-description">
          <ExtrasContent
            :content="item.content"
            :links="item.links"
            :tags="item.tags"
            :title="item.title"
          />
        </div>
        <LinkedImage v-if="imagePosition === 'bottom'" :image="item.image" :href="item.imageHref" />
        <div v-if="item.date" class="event-date">
          <span>{{ item.date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.content-container-wrapper {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: 0.5s;
  background-color: var(--extras-theme-content);
  border: 1px solid var(--theme-base-body);
}
.content-container-wrapper:hover {
  transition: 0.5s;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgb(29, 161, 242);
  border-radius: 1rem;
}
.content-container {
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
.event-date {
  color: rgb(101, 119, 134);
  font-size: 15px;
  margin-top: 1rem;
}
</style>
