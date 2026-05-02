import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const isLoggedIn = ref(false)

  const avatar = computed(() => user.value?.avatar || '')
  const nickname = computed(() => user.value?.nickname || '未登录')

  function login(userData: User) {
    user.value = userData
    isLoggedIn.value = true
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('isLoggedIn', 'true')
  }

  function logout() {
    user.value = null
    isLoggedIn.value = false
    localStorage.removeItem('user')
    localStorage.removeItem('isLoggedIn')
  }

  function initFromStorage() {
    const storedUser = localStorage.getItem('user')
    const storedIsLoggedIn = localStorage.getItem('isLoggedIn')
    
    if (storedUser && storedIsLoggedIn === 'true') {
      user.value = JSON.parse(storedUser)
      isLoggedIn.value = true
    }
  }

  return {
    user,
    isLoggedIn,
    avatar,
    nickname,
    login,
    logout,
    initFromStorage
  }
})
