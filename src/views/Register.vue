<template>
  <AuthCard
    eyebrow="2026 软考集成 · 备考社群"
    title="加入我们"
    subtitle="注册后就能看到全部笔记。资料全部免费，路上有人一起走。"
  >
    <form @submit.prevent="handleRegister">
      <AuthField
        v-model="email"
        input-id="register-email"
        label="邮箱"
        type="email"
        icon="mail"
        placeholder="用来登录和找回密码"
        autocomplete="email"
        :shake="shakeEmail"
      />

      <AuthField
        v-model="password"
        input-id="register-password"
        label="密码"
        type="password"
        icon="lock"
        placeholder="至少 6 位"
        autocomplete="new-password"
        :shake="shakePassword"
      />

      <AuthField
        v-model="confirmPassword"
        input-id="register-confirm"
        label="确认密码"
        type="password"
        icon="key"
        placeholder="再输入一次"
        autocomplete="new-password"
        :shake="shakeConfirm"
      />

      <AuthButton
        class="auth-submit"
        text="注册"
        loading-text="正在创建账号..."
        success-text="注册成功"
        :disabled="!email || !password || !confirmPassword"
        :loading="loading"
        :success="registerSuccess"
      />

      <div class="auth-links">
        <router-link to="/login">已有账号？直接登录</router-link>
      </div>
    </form>
  </AuthCard>

  <!-- 注册成功：遮罩点击不关闭，防误操作 -->
  <Teleport to="body">
    <div v-if="showSuccessModal" class="auth-modal-overlay">
      <div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="register-ok-title">
        <span class="auth-modal__glyph">
          <AuthIcon name="mail-open" />
        </span>

        <h2 id="register-ok-title" class="auth-modal__title">账号已创建</h2>
        <p class="auth-modal__desc">还差一步：到邮箱点一下验证链接，就能登录了。</p>

        <div class="auth-modal__email">
          <span class="auth-modal__email-label">注册邮箱</span>
          <span class="auth-modal__email-value">{{ registeredEmail }}</span>
        </div>

        <ol class="auth-modal__steps">
          <li>
            <span class="auth-modal__step-num">1</span>
            <span>打开你的邮箱</span>
          </li>
          <li>
            <span class="auth-modal__step-num">2</span>
            <span>
              查收验证邮件
              <em class="auth-modal__tip">
                <AuthIcon name="alert" />
                没收到的话，翻一下「垃圾箱」
              </em>
            </span>
          </li>
          <li>
            <span class="auth-modal__step-num">3</span>
            <span>点击邮件里的验证链接</span>
          </li>
        </ol>

        <button class="auth-modal__btn" type="button" @click="goToLogin">
          <span>验证完了，去登录</span>
          <AuthIcon name="arrow-right" />
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { toastError } from '../utils/toast'
import AuthCard from '../components/auth/AuthCard.vue'
import AuthField from '../components/auth/AuthField.vue'
import AuthButton from '../components/auth/AuthButton.vue'
import AuthIcon from '../components/auth/AuthIcon.vue'

const router = useRouter()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const registerSuccess = ref(false)

const shakeEmail = ref(false)
const shakePassword = ref(false)
const shakeConfirm = ref(false)

const showSuccessModal = ref(false)
const registeredEmail = ref('')

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const shake = (field) => {
  field.value = true
  setTimeout(() => { field.value = false }, 500)
}

const shakeAll = () => {
  shake(shakeEmail)
  shake(shakePassword)
  shake(shakeConfirm)
}

const goToLogin = () => {
  showSuccessModal.value = false
  router.push('/login')
}

const handleRegister = async () => {
  registerSuccess.value = false

  if (!email.value) {
    shake(shakeEmail)
    toastError('请输入邮箱地址')
    return
  }

  if (!emailRegex.test(email.value)) {
    shake(shakeEmail)
    toastError('请输入有效的邮箱地址')
    return
  }

  if (password.value.length < 6) {
    shake(shakePassword)
    toastError('密码至少需要 6 位')
    return
  }

  if (password.value !== confirmPassword.value) {
    shake(shakeConfirm)
    toastError('两次输入的密码不一致')
    return
  }

  loading.value = true

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || '注册失败')
    }

    loading.value = false
    registerSuccess.value = true

    registeredEmail.value = email.value
    showSuccessModal.value = true

    email.value = ''
    password.value = ''
    confirmPassword.value = ''
  } catch (error) {
    loading.value = false
    shakeAll()
    toastError(error.message || '注册失败，请重试')
  }
}

onMounted(() => {
  registerSuccess.value = false
  loading.value = false
  email.value = ''
  password.value = ''
  confirmPassword.value = ''
  showSuccessModal.value = false
  registeredEmail.value = ''
})
</script>

<style scoped>
.auth-submit {
  margin-top: 8px;
}

.auth-links {
  display: flex;
  justify-content: center;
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

/* ===== 注册成功弹窗 ===== */
.auth-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(46, 33, 26, 0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

.auth-modal {
  width: min(92vw, 400px);
  padding: 30px 26px 26px;
  background: var(--auth-card-bg);
  border: 1px solid var(--auth-border);
  border-radius: 20px;
  box-shadow: 0 24px 56px -16px rgba(46, 33, 26, 0.4);
  animation: auth-modal-in 0.2s ease-out;
}

@keyframes auth-modal-in {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.97);
  }
}

.auth-modal__glyph {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  font-size: 24px;
  color: var(--auth-accent-ink);
  background: var(--auth-accent-soft);
  border-radius: 14px;
}

.auth-modal__title {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 700;
  color: var(--auth-text);
}

.auth-modal__desc {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--auth-text-muted);
}

.auth-modal__email {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px 14px;
  margin-bottom: 18px;
  background: var(--auth-input-bg);
  border: 1px solid var(--auth-border);
  border-radius: 12px;
}

.auth-modal__email-label {
  font-size: 12px;
  color: var(--auth-text-muted);
}

.auth-modal__email-value {
  font-size: 15px;
  font-weight: 600;
  color: var(--auth-text);
  word-break: break-all;
}

.auth-modal__steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
  font-size: 14px;
  color: var(--auth-text);
}

.auth-modal__steps li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.auth-modal__step-num {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  font-size: 12px;
  font-weight: 700;
  color: var(--auth-accent-ink);
  background: var(--auth-accent-soft);
  border-radius: 50%;
}

.auth-modal__tip {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 4px;
  font-size: 12.5px;
  font-style: normal;
  color: var(--auth-text-muted);
}

.auth-modal__tip .auth-icon {
  font-size: 14px;
}

.auth-modal__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 48px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: var(--auth-accent);
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.auth-modal__btn:hover {
  background: var(--auth-accent-hover);
}

.auth-modal__btn .auth-icon {
  font-size: 18px;
}

@media (prefers-reduced-motion: reduce) {
  .auth-modal {
    animation: none;
  }
}
</style>
