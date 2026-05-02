import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/discover'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/discover',
    name: 'Discover',
    component: () => import('@/views/discover/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/playlist/:id',
    name: 'Playlist',
    component: () => import('@/views/playlist/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/album/:id',
    name: 'Album',
    component: () => import('@/views/album/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/artist/:id',
    name: 'Artist',
    component: () => import('@/views/artist/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('@/views/search/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/player',
    name: 'Player',
    component: () => import('@/views/player/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/mv/:id',
    name: 'MV',
    component: () => import('@/views/mv/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/daily',
    name: 'Daily',
    component: () => import('@/views/daily/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/fm',
    name: 'FM',
    component: () => import('@/views/fm/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/cloud',
    name: 'Cloud',
    component: () => import('@/views/cloud/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/favorite',
    name: 'Favorite',
    component: () => import('@/views/favorite/index.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  if (to.meta.requiresAuth !== false && !isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && isLoggedIn) {
    next('/discover')
  } else {
    next()
  }
})

export default router
