<template>
  <AuthCard
    title="欢迎回来"
    subtitle="大家都在。登录后从上次看到的地方继续。"
  >
    <form @submit.prevent="handleLogin">
      <AuthField
        v-model="email"
        input-id="login-email"
        label="邮箱"
        type="email"
        icon="mail"
        placeholder="注册时用的邮箱"
        autocomplete="email"
        :shake="shakeEmail"
      />

      <AuthField
        v-model="password"
        input-id="login-password"
        label="密码"
        type="password"
        icon="lock"
        placeholder="请输入密码"
        autocomplete="current-password"
        :shake="shakePassword"
      />

      <AuthButton
        class="auth-submit"
        text="登录"
        loading-text="正在登录..."
        success-text="登录成功"
        :disabled="!email || !password"
        :loading="loading"
        :success="loginSuccess"
      />

      <button
        v-if="isTimeout"
        class="auth-retry"
        type="button"
        @click="retryLogin"
      >
        <AuthIcon name="refresh" />
        <span>连接超时，点击重试</span>
      </button>

      <div class="auth-links">
        <router-link to="/register">还没有账号？去注册</router-link>
        <button type="button" class="auth-links__plain" @click="onForgot">
          忘记密码？
        </button>
      </div>
    </form>
  </AuthCard>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { toastError, toastInfo } from '../utils/toast'
import AuthCard from '../components/auth/AuthCard.vue'
import AuthField from '../components/auth/AuthField.vue'
import AuthButton from '../components/auth/AuthButton.vue'
import AuthIcon from '../components/auth/AuthIcon.vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const loginSuccess = ref(false)
const isTimeout = ref(false)

const shakeEmail = ref(false)
const shakePassword = ref(false)

const roleRouteMap = {
  admin: '/admin',
  administrator: '/admin',
  manager: '/admin',
  viewer: '/viewer',
  user: '/viewer',
  guest: '/viewer'
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const shake = (field) => {
  field.value = true
  setTimeout(() => { field.value = false }, 500)
}

const shakeAll = () => {
  shake(shakeEmail)
  shake(shakePassword)
}

const navigateByRole = (role) => {
  const route = roleRouteMap[role]
  if (route) {
    router.push(route)
    return
  }

  if (role && typeof role === 'string') {
    const lowerRole = role.toLowerCase()
    if (lowerRole.includes('admin') || lowerRole.includes('manager')) {
      router.push('/admin')
      return
    }
    if (lowerRole.includes('viewer') || lowerRole.includes('user') || lowerRole.includes('guest')) {
      router.push('/viewer')
      return
    }
  }

  console.warn('未知角色:', role, '，使用默认跳转')
  router.push('/viewer')
}

// 站内没有自助重置流程：说清楚，而不是给一个点了没反应的链接
const onForgot = () => {
  toastInfo('密码重置暂未开放，请联系管理员帮你重置', 4500)
}

const handleLogin = async () => {
  if (!email.value || !password.value) {
    shakeAll()
    toastError('请输入邮箱和密码')
    return
  }

  if (!emailRegex.test(email.value)) {
    shake(shakeEmail)
    toastError('请输入有效的邮箱地址')
    return
  }

  loading.value = true
  loginSuccess.value = false
  isTimeout.value = false

  try {
    const result = await authStore.login(email.value, password.value)

    if (result.success) {
      loading.value = false
      loginSuccess.value = true
      setTimeout(() => navigateByRole(result.role), 900)
      return
    }

    loading.value = false
    // 超时：保留输入，显示可点击的重试按钮（Vercel 实例此时已被激活）
    if (result.code === 'TIMEOUT') {
      isTimeout.value = true
    } else {
      shakeAll()
      toastError(result.message)
    }
  } catch (e) {
    loading.value = false
    shakeAll()
    toastError('登录过程中发生错误，请重试')
  }
}

const retryLogin = () => {
  isTimeout.value = false
  handleLogin()
}

onMounted(() => {
  loginSuccess.value = false
  loading.value = false
  isTimeout.value = false
  email.value = ''
  password.value = ''
})
</script>

<style scoped>
.auth-submit {
  margin-top: 8px;
}

.auth-retry {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 44px;
  margin-top: 10px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--auth-accent-ink);
  background: var(--auth-accent-soft);
  border: 1px solid transparent;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.auth-retry:hover {
  background: var(--auth-accent-ring);
}

.auth-links {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 22px;
  font-size: 14px;
}

.auth-links a {
  font-weight: 600;
  color: var(--auth-accent-ink);
  text-decoration: none;
}

.auth-links a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.auth-links__plain {
  padding: 0;
  font-family: inherit;
  font-size: 14px;
  color: var(--auth-text-muted);
  background: none;
  border: none;
  cursor: pointer;
}

.auth-links__plain:hover {
  color: var(--auth-text);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
