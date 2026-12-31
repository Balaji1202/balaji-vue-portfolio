<script setup lang="ts">
import { site } from '@/site';
</script>

<template>
  <div class="disclaimer-text">
    <s>Designed and</s>
    Developed with &hearts; by
    <a
      class="disclaimer-anchor"
      target="_blank"
      rel="noopener noreferrer"
      href="https://twitter.com/heybalajisv"
      >Balaji</a
    >.
    <p>
      This is a design inspired from
      <a
        href="https://twitter.com"
        class="disclaimer-anchor"
        target="_blank"
        rel="noopener noreferrer"
      >
        Twitter's
      </a>
      user profile page.
    </p>
    <p v-if="site.footerNote" class="footer-note">{{ site.footerNote }}</p>
  </div>
</template>

<style lang="css" scoped>
.disclaimer-text {
  font-size: 13px;
  color: rgb(101, 119, 134);
  padding: 1rem 0 0 0.5rem;
  line-height: 1.3rem;
  width: 100%;
}
.footer-note {
  margin-top: 0.5rem;
}
.disclaimer-anchor {
  text-decoration: none;
  color: rgb(29, 161, 242);
}
</style>
