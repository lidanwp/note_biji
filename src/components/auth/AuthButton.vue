<template>
  <button
    class="auth-btn"
    :class="{
      'is-loading': loading,
      'is-success': success
    }"
    type="submit"
    :disabled="disabled || loading || success"
    :aria-busy="loading"
  >
    <span v-if="loading" class="auth-btn__content">
      <span class="auth-btn__spinner" aria-hidden="true"></span>
      <span>{{ loadingText }}</span>
    </span>

    <span v-else-if="success" class="auth-btn__content">
      <AuthIcon name="check" class="auth-btn__glyph" />
      <span>{{ successText }}</span>
    </span>

    <span v-else class="auth-btn__content">
      <span>{{ text }}</span>
    </span>
  </button>
</template>

<script setup>
import AuthIcon from './AuthIcon.vue'

defineProps({
  text: { type: String, required: true },
  loadingText: { type: String, default: '正在处理...' },
  successText: { type: String, default: '完成' },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  success: { type: Boolean, default: false }
})
</script>

<style scoped>
.auth-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 52px;
  padding: 0 20px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #fff;
  background: var(--auth-accent);
  border: none;
  border-radius: 14px;
  cursor: pointer;
  overflow: hidden;
  transition: background-color 0.2s ease, transform 0.12s ease, opacity 0.2s ease;
}

.auth-btn:hover:not(:disabled) {
  background: var(--auth-accent-hover);
}

.auth-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.auth-btn:focus-visible {
  outline: 2px solid var(--auth-accent);
  outline-offset: 3px;
}

.auth-btn:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.auth-btn.is-loading,
.auth-btn.is-success {
  opacity: 1;
  cursor: default;
}

.auth-btn.is-success {
  background: var(--auth-success);
}

.auth-btn__content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  white-space: nowrap;
}

.auth-btn__glyph {
  font-size: 20px;
}

.auth-btn__spinner {
  width: 18px;
  height: 18px;
  border: 2.5px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: auth-spin 0.75s linear infinite;
}

@keyframes auth-spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 480px) {
  .auth-btn {
    height: 48px;
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .auth-btn__spinner {
    animation-duration: 1.6s;
  }
}
</style>
