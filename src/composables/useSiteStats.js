// 站点沉淀概览：登录/注册页展示"这里有什么"。
// 数据来自 GET /api/notes?mode=stats（服务端聚合，只含计数，不含任何用户身份字段）。
//
// 设计约束：这是信任凭证，宁可不显示也不能显示错的。
//   - 加载中：不渲染数字（避免布局跳动，也避免"0"被误读成真实值）
//   - 失败/超时：静默隐藏整块，绝不回落到任何写死的数字
import { ref, onMounted } from 'vue'

export function useSiteStats() {
  const stats = ref(null)
  const ready = ref(false)

  onMounted(async () => {
    const controller = new AbortController()
    // 登录页是首屏路径，不能被统计接口拖住：4 秒拿不到就放弃
    const timer = setTimeout(() => controller.abort(), 4000)

    try {
      const response = await fetch('/api/notes?mode=stats', {
        signal: controller.signal
      })
      if (!response.ok) return

      const data = await response.json()
      // 基本形状校验：任何一个关键字段缺失都视为不可信
      if (
        typeof data?.noteCount !== 'number' ||
        typeof data?.totalChars !== 'number' ||
        typeof data?.commentCount !== 'number' ||
        typeof data?.participantCount !== 'number'
      ) {
        return
      }

      stats.value = data
      ready.value = true
    } catch {
      // 超时或网络错误：静默降级，登录页照常可用
    } finally {
      clearTimeout(timer)
    }
  })

  return { stats, ready }
}
