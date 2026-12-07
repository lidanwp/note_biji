<template>
  <div class="auth-shell">
    <div class="auth-card">
      <!-- 社群在场信号：这些是站点真实的承诺，不是装饰文案 -->
      <p class="auth-card__eyebrow">
        <span class="auth-card__dot" aria-hidden="true"></span>
        {{ eyebrow }}
      </p>

      <h1 class="auth-card__title">{{ title }}</h1>
      <p class="auth-card__subtitle">{{ subtitle }}</p>

      <slot />
    </div>

    <!-- 沉淀数据：真实计数，取不到就整块不渲染（宁可不显示，也不能显示错的） -->
    <div v-if="ready" class="auth-shell__stats">
      <dl class="auth-stats">
        <div class="auth-stats__item">
          <dt>篇笔记</dt>
          <dd>{{ formatCount(stats.noteCount) }}</dd>
        </div>
        <div class="auth-stats__item">
          <dt>万字干货</dt>
          <dd>{{ formatChars(stats.totalChars) }}</dd>
        </div>
        <div class="auth-stats__item">
          <dt>位同学参与讨论</dt>
          <dd>{{ formatCount(stats.participantCount) }}</dd>
        </div>
      </dl>
      <p v-if="stats.commentCount > 0" class="auth-shell__stats-note">
        已有 {{ formatCount(stats.commentCount) }} 条真实提问和讨论
      </p>
    </div>

    <ul class="auth-shell__promises">
      <li v-for="item in promises" :key="item">{{ item }}</li>
    </ul>
  </div>
</template>

<script setup>
import { useSiteStats } from '../../composables/useSiteStats.js'

defineProps({
  eyebrow: { type: String, default: '2026 软考集成 · 备考社群' },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  promises: {
    type: Array,
    default: () => ['非盈利', '纯干货', '抱团取暖']
  }
})

const { stats, ready } = useSiteStats()

// 过千加千分位，避免 1083 这种数字读起来吃力
const formatCount = (n) => Number(n || 0).toLocaleString('en-US')

// 字数保留一位小数：90217 -> "9.0"，整万时不带小数
const formatChars = (chars) => {
  const wan = Number(chars || 0) / 10000
  if (wan >= 10) return String(Math.round(wan))
  return wan.toFixed(1)
}
</script>

<style scoped>
.auth-shell {
  position: relative;
  /* 建立独立层叠上下文，让 ::before 的 z-index:-1 落在内容之下、背景之上 */
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 100vh;
  padding: 32px 16px;
  /* 暖色底 + 对角双光：区别于站内冷紫，传达"回到人群中"的温度。
     两团光一上一下制造轻微的明暗变化，避免大面积平涂带来的未完成感。 */
  background:
    radial-gradient(920px 460px at 50% -6%, var(--auth-glow), transparent 60%),
    radial-gradient(760px 480px at 88% 108%, var(--auth-glow-2), transparent 62%),
    var(--auth-bg);
  font-family: var(--font-family-base);
}

/* 点阵纸纹理：呼应"笔记站"的物理形态，属语义而非装饰。
   必须用径向渐隐 —— 否则点阵铺满大屏会变成"贴墙纸"，比平涂更糟。 */
.auth-shell::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: radial-gradient(circle, var(--auth-grid) 1.1px, transparent 1.2px);
  background-size: 22px 22px;
  -webkit-mask-image: radial-gradient(ellipse 64% 58% at 50% 46%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 64% 58% at 50% 46%, #000 30%, transparent 100%);
  pointer-events: none;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 36px 34px 32px;
  background: var(--auth-card-bg);
  border: 1px solid var(--auth-border);
  border-radius: 20px;
  box-shadow: 0 1px 2px rgba(60, 38, 22, 0.04), 0 12px 32px -12px rgba(60, 38, 22, 0.16);
}

.auth-card__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 18px;
  padding: 5px 12px 5px 10px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--auth-accent-ink);
  background: var(--auth-accent-soft);
  border-radius: 999px;
}

.auth-card__dot {
  width: 6px;
  height: 6px;
  background: var(--auth-accent);
  border-radius: 50%;
}

.auth-card__title {
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--auth-text);
  letter-spacing: 0.01em;
}

.auth-card__subtitle {
  margin: 0 0 28px;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--auth-text-muted);
}

.auth-shell__promises {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  color: var(--auth-text-muted);
}

.auth-shell__promises li + li::before {
  content: '·';
  margin: 0 10px;
  color: var(--auth-text-faint);
}

/* ===== 沉淀数据 ===== */
.auth-shell__stats {
  width: 100%;
  max-width: 400px;
}

.auth-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0;
  padding: 16px 8px;
  background: var(--auth-card-bg);
  border: 1px solid var(--auth-border);
  border-radius: 16px;
}

.auth-stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0 6px;
  text-align: center;
}

.auth-stats__item + .auth-stats__item {
  border-left: 1px solid var(--auth-border);
}

.auth-stats__item dt {
  order: 2;
  font-size: 12px;
  line-height: 1.4;
  color: var(--auth-text-muted);
}

.auth-stats__item dd {
  order: 1;
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--auth-text);
  font-variant-numeric: tabular-nums;
}

.auth-shell__stats-note {
  margin: 10px 0 0;
  font-size: 12.5px;
  text-align: center;
  color: var(--auth-text-muted);
}

@media (max-width: 480px) {
  .auth-card {
    padding: 28px 22px 26px;
    border-radius: 18px;
  }

  .auth-card__title {
    font-size: 23px;
  }

  .auth-card__subtitle {
    margin-bottom: 24px;
  }
}
</style>
