<template>
  <div class="auth-field" :class="{ 'is-shaking': shake }">
    <label class="auth-field__label" :for="inputId">{{ label }}</label>

    <div class="auth-field__box">
      <span class="auth-field__icon">
        <AuthIcon :name="icon" />
      </span>

      <input
        :id="inputId"
        class="auth-field__input"
        :type="resolvedType"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :aria-required="true"
        :aria-invalid="shake ? 'true' : 'false'"
        :aria-describedby="hint ? `${inputId}-hint` : undefined"
        required
        @input="$emit('update:modelValue', $event.target.value)"
      >

      <button
        v-if="type === 'password'"
        class="auth-field__toggle"
        type="button"
        :aria-label="visible ? '隐藏密码' : '显示密码'"
        :aria-pressed="visible"
        @click="visible = !visible"
      >
        <AuthIcon :name="visible ? 'eye-off' : 'eye'" />
      </button>
    </div>

    <p v-if="hint" :id="`${inputId}-hint`" class="auth-field__hint">{{ hint }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AuthIcon from './AuthIcon.vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, required: true },
  placeholder: { type: String, default: '' },
  // 'email' | 'password' | 'text'
  type: { type: String, default: 'text' },
  icon: { type: String, default: 'mail' },
  autocomplete: { type: String, default: 'off' },
  inputId: { type: String, required: true },
  shake: { type: Boolean, default: false },
  hint: { type: String, default: '' }
})

defineEmits(['update:modelValue'])

const visible = ref(false)

const resolvedType = computed(() =>
  props.type === 'password' ? (visible.value ? 'text' : 'password') : props.type
)
</script>

<style scoped>
.auth-field {
  margin-bottom: 18px;
}

.auth-field__label {
  display: block;
  margin-bottom: 7px;
  font-size: 14px;
  font-weight: 600;
  color: var(--auth-text);
  letter-spacing: 0.02em;
}

.auth-field__box {
  position: relative;
  display: flex;
  align-items: center;
}

.auth-field__icon {
  position: absolute;
  left: 16px;
  font-size: 20px;
  color: var(--auth-text-muted);
  pointer-events: none;
  transition: color 0.2s ease;
}

.auth-field__input {
  width: 100%;
  height: 52px;
  padding: 0 46px 0 46px;
  font-family: inherit;
  font-size: 15px;
  color: var(--auth-text);
  background: var(--auth-input-bg);
  border: 1.5px solid var(--auth-border);
  border-radius: 14px;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.auth-field__input::placeholder {
  color: var(--auth-text-faint);
}

.auth-field__input:focus {
  outline: none;
  background: var(--auth-input-bg-focus);
  border-color: var(--auth-accent);
  box-shadow: 0 0 0 4px var(--auth-accent-ring);
}

.auth-field__box:focus-within .auth-field__icon {
  color: var(--auth-accent);
}

.auth-field__toggle {
  position: absolute;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  font-size: 19px;
  color: var(--auth-text-muted);
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.auth-field__toggle:hover {
  color: var(--auth-accent);
  background: var(--auth-accent-soft);
}

.auth-field__toggle:focus-visible {
  outline: 2px solid var(--auth-accent);
  outline-offset: 1px;
}

.auth-field__hint {
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--auth-text-muted);
}

.auth-field.is-shaking .auth-field__box {
  animation: auth-shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97);
}

.auth-field.is-shaking .auth-field__input {
  border-color: var(--auth-danger);
}

@keyframes auth-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(7px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(3px); }
}

@media (max-width: 480px) {
  .auth-field__input {
    height: 48px;
    font-size: 16px; /* 防止 iOS 聚焦时自动放大 */
  }

  .auth-field__icon { left: 14px; }
}
</style>
