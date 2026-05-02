<template>
  <div class="app-container">
    <Layout v-if="!isLoginPage" />
    <router-view v-else />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Layout from '@/components/Layout/index.vue'

const route = useRoute()

const isLoginPage = computed(() => route.path === '/login')
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  overflow: hidden;
}
</style>
