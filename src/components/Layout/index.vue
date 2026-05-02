<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="logo">
        <span class="logo-icon">♪</span>
        <span class="logo-text">Music Player</span>
      </div>
      
      <nav class="nav-menu">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path" 
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-text">{{ item.name }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <div class="user-info" v-if="userStore.isLoggedIn">
          <img :src="userStore.avatar" class="user-avatar" />
          <span class="user-name">{{ userStore.nickname }}</span>
        </div>
        <button class="logout-btn" v-if="userStore.isLoggedIn" @click="handleLogout">
          退出登录
        </button>
      </div>
    </aside>

    <main class="main-content">
      <header class="header">
        <div class="header-left">
          <button class="nav-btn" @click="goBack">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
          </button>
          <button class="nav-btn" @click="goForward">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
          </button>
        </div>
        
        <div class="search-box" @click="goToSearch">
          <svg class="search-icon" viewBox="0 0 24 24" width="20" height="20">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input 
            type="text" 
            v-model="searchKeyword" 
            placeholder="搜索音乐、歌手、歌单..."
            @keyup.enter="handleSearch"
            @click.stop
          />
        </div>

        <div class="header-right">
          <router-link to="/favorite" class="header-btn">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </router-link>
        </div>
      </header>

      <div class="content-scroll">
        <router-view />
      </div>
    </main>

    <PlayerBar />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/store'
import PlayerBar from '@/components/PlayerBar/index.vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const searchKeyword = ref('')

const menuItems = [
  { path: '/discover', name: '发现音乐', icon: '🎵' },
  { path: '/daily', name: '每日推荐', icon: '📅' },
  { path: '/fm', name: '私人FM', icon: '📻' },
  { path: '/cloud', name: '云盘音乐', icon: '☁️' }
]

function isActive(path: string) {
  return route.path === path || route.path.startsWith(path + '/')
}

function goBack() {
  router.back()
}

function goForward() {
  router.forward()
}

function goToSearch() {
  if (route.path !== '/search') {
    router.push('/search')
  }
}

function handleSearch() {
  if (searchKeyword.value.trim()) {
    router.push(`/search?keyword=${encodeURIComponent(searchKeyword.value.trim())}`)
  }
}

function handleLogout() {
  userStore.logout()
  router.push('/login')
}
</script>

<style lang="scss" scoped>
.layout {
  display: flex;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: 220px;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  height: 70px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .logo-icon {
    font-size: 28px;
    margin-right: 10px;
    color: #ec4141;
  }

  .logo-text {
    font-size: 18px;
    font-weight: 600;
    background: linear-gradient(135deg, #ec4141, #ff6b6b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.nav-menu {
  flex: 1;
  padding: 20px 0;

  .nav-item {
    display: flex;
    align-items: center;
    padding: 12px 20px;
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.3s ease;

    &:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.05);
    }

    &.active {
      color: #ec4141;
      background: rgba(236, 65, 65, 0.1);
      border-right: 3px solid #ec4141;
    }

    .nav-icon {
      font-size: 18px;
      margin-right: 12px;
    }

    .nav-text {
      font-size: 14px;
    }
  }
}

.sidebar-footer {
  padding: 15px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  .user-info {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      margin-right: 10px;
      object-fit: cover;
    }

    .user-name {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.9);
    }
  }

  .logout-btn {
    width: 100%;
    padding: 8px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.6);
    border-radius: 4px;
    transition: all 0.3s ease;

    &:hover {
      color: #ec4141;
      background: rgba(236, 65, 65, 0.1);
    }
  }
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header-left {
  display: flex;
  gap: 10px;

  .nav-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    svg {
      fill: rgba(255, 255, 255, 0.8);
    }
  }
}

.search-box {
  display: flex;
  align-items: center;
  width: 400px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 0 16px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  .search-icon {
    fill: rgba(255, 255, 255, 0.6);
    margin-right: 10px;
  }

  input {
    flex: 1;
    height: 100%;
    font-size: 14px;
    color: #fff;

    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }
  }
}

.header-right {
  display: flex;
  align-items: center;

  .header-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(236, 65, 65, 0.2);
    }

    svg {
      fill: rgba(255, 255, 255, 0.8);
    }
  }
}

.content-scroll {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 20px 30px;
  padding-bottom: 100px;
}
</style>
