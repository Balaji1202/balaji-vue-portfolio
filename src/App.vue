<script setup lang="ts">
import ExtrasPanel from './components/extras/ExtrasPanel.vue';
import MainPanel from './components/main/MainPanel.vue';
import NavigationPanel from './components/navigation/NavigationPanel.vue';
</script>

<template>
  <div class="app">
    <nav class="col1" aria-label="Sections"><NavigationPanel /></nav>
    <div id="main-col" class="main-col">
      <main id="col2" class="col2">
        <MainPanel />
      </main>
      <aside class="col3">
        <ExtrasPanel />
      </aside>
    </div>
  </div>
</template>

<style scoped lang="css">
.app {
  display: flex;
  flex-direction: row;
  height: 100vh;
  width: 100vw;
  position: fixed;
}
.col1 {
  flex: 1 0 22.7rem;
  border-right: 1px solid rgba(101, 119, 134, 0.2);
  overflow: auto;
  background-color: var(--theme-base-body);
  transition: 0.5s;
}
.col2 {
  flex: 15 0 27.5rem;
  border-right: 1px solid rgba(101, 119, 134, 0.2);
  background-color: var(--theme-base-body);
  transition: 0.5s;
  overflow: auto;
}
.col3 {
  flex: 15 0 20rem;
  background-color: var(--theme-base-body);
  transition: 0.5s;
  overflow: auto;
  display: block;
}
.main-col {
  display: flex;
}
@media (max-width: 1300px) {
  .col1 {
    flex: 0 0 18rem;
  }
}
@media (max-width: 1050px) {
  .col1 {
    flex: 0 0 5rem;
    align-items: center;
  }
}
@media (max-width: 839px) {
  .main-col {
    flex-wrap: wrap;
    overflow: auto;
  }
  .col2 {
    overflow: initial;
    border: none;
  }
  .col3 {
    overflow: initial;
    display: none;
  }
}
@media (max-width: 520px) {
  .app {
    flex-direction: column-reverse;
  }
  .main-col {
    display: initial;
  }
  .col1 {
    flex: 0 0 3.7rem;
    flex-direction: row;
    border: none;
  }
  .col2 {
    flex-basis: 0;
  }
}
</style>
