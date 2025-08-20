<template>
  <div id="app">
    <div class="app-container">
      <Header />
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import Header from '@/components/layout/Header.vue';

export default {
  name: 'App',
  components: {
    Header
  }
};
</script>

<style>
@import '@/assets/styles/global.css';
</style>
