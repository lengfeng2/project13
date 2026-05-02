<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-blur"></div>
    </div>
    
    <div class="login-container">
      <div class="login-logo">
        <span class="logo-icon">♪</span>
        <h1 class="logo-text">Music Player</h1>
        <p class="logo-desc">发现音乐，享受生活</p>
      </div>

      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">账号</label>
          <input 
            type="text" 
            v-model="form.username" 
            class="form-input"
            placeholder="请输入账号"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">密码</label>
          <input 
            type="password" 
            v-model="form.password" 
            class="form-input"
            placeholder="请输入密码"
            required
          />
        </div>

        <div class="form-options">
          <label class="remember-checkbox">
            <input type="checkbox" v-model="form.remember" />
            <span>记住密码</span>
          </label>
        </div>

        <button type="submit" class="login-btn" :disabled="loading">
          <span v-if="!loading">登录</span>
          <span v-else>登录中...</span>
        </button>

        <div class="login-tip">
          <p>测试账号：任意用户名和密码</p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store'
import { login } from '@/mock'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const form = reactive({
  username: '',
  password: '',
  remember: false
})

onMounted(() => {
  userStore.initFromStorage()
  if (userStore.isLoggedIn) {
    router.push('/discover')
  }
})

async function handleLogin() {
  if (!form.username || !form.password) return

  loading.value = true
  try {
    const result = await login(form.username, form.password)
    if (result.success && result.user) {
      userStore.login(result.user)
      router.push('/discover')
    } else {
      alert(result.message || '登录失败')
    }
  } catch (error) {
    alert('登录出错，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);

  .bg-blur {
    position: absolute;
    top: -50%;
    left: -50%;
    right: -50%;
    bottom: -50%;
    background: radial-gradient(circle, rgba(236, 65, 65, 0.3) 0%, transparent 70%);
    animation: rotate-bg 30s linear infinite;
  }
}

@keyframes rotate-bg {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.login-container {
  position: relative;
  z-index: 10;
  width: 420px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.login-logo {
  text-align: center;
  margin-bottom: 40px;

  .logo-icon {
    font-size: 60px;
    color: #ec4141;
    display: block;
    margin-bottom: 10px;
  }

  .logo-text {
    font-size: 32px;
    font-weight: 700;
    background: linear-gradient(135deg, #ec4141, #ff6b6b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 8px;
  }

  .logo-desc {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.login-form {
  .form-group {
    margin-bottom: 24px;

    .form-label {
      display: block;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 8px;
    }

    .form-input {
      width: 100%;
      height: 48px;
      padding: 0 16px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      font-size: 15px;
      color: #fff;
      transition: all 0.3s ease;

      &::placeholder {
        color: rgba(255, 255, 255, 0.3);
      }

      &:focus {
        border-color: rgba(236, 65, 65, 0.5);
        background: rgba(236, 65, 65, 0.05);
      }
    }
  }

  .form-options {
    margin-bottom: 24px;

    .remember-checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;

      input[type="checkbox"] {
        width: 16px;
        height: 16px;
        cursor: pointer;
      }
    }
  }

  .login-btn {
    width: 100%;
    height: 52px;
    background: linear-gradient(135deg, #ec4141, #ff6b6b);
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(236, 65, 65, 0.4);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(236, 65, 65, 0.5);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }
  }

  .login-tip {
    margin-top: 24px;
    text-align: center;

    p {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.4);
    }
  }
}
</style>
