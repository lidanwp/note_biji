<template>
  <svg
    class="auth-icon"
    :class="`auth-icon--${name}`"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- 邮箱 -->
    <template v-if="name === 'mail'">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3 6.5l9 6.5 9-6.5" />
    </template>

    <!-- 锁 -->
    <template v-else-if="name === 'lock'">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </template>

    <!-- 钥匙（确认密码） -->
    <template v-else-if="name === 'key'">
      <circle cx="8" cy="15.5" r="4" />
      <path d="M11 13l8.5-8.5" />
      <path d="M16.5 7.5l2.5 2.5" />
    </template>

    <!-- 眼睛（显示密码） -->
    <template v-else-if="name === 'eye'">
      <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </template>

    <!-- 闭眼（隐藏密码） -->
    <template v-else-if="name === 'eye-off'">
      <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.8" />
      <path d="M4 4l16 16" />
    </template>

    <!-- 对勾 -->
    <template v-else-if="name === 'check'">
      <path d="M4.5 12.5l5 5 10-11" />
    </template>

    <!-- 重试 -->
    <template v-else-if="name === 'refresh'">
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v5h-5" />
    </template>

    <!-- 邮件已发送 -->
    <template v-else-if="name === 'mail-open'">
      <path d="M2.5 9.5L12 3l9.5 6.5v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" />
      <path d="M2.5 9.5l9.5 6.5 9.5-6.5" />
    </template>

    <!-- 提示 -->
    <template v-else-if="name === 'alert'">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5" />
      <path d="M12 16.3v.2" />
    </template>

    <!-- 箭头 -->
    <template v-else-if="name === 'arrow-right'">
      <path d="M4 12h15" />
      <path d="M13.5 6.5L19 12l-5.5 5.5" />
    </template>
  </svg>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.auth-icon {
  width: 1em;
  height: 1em;
  display: block;
  flex-shrink: 0;
}
</style>
