/**
 * 简单内存限流器
 * 生产环境应替换为 Redis (Upstash/Vercel KV)
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

// 每 5 分钟清理过期条目
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt < now) store.delete(key);
  }
}, 5 * 60 * 1000);

export interface RateLimitConfig {
  /** 时间窗口（毫秒） */
  windowMs: number;
  /** 窗口内最大请求数 */
  max: number;
  /** 限流时返回的消息 */
  message?: string;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 分钟
  max: 10,             // 最多 10 次
  message: '请求过于频繁，请稍后再试',
};

/**
 * 获取限流结果
 * @param key 限流 key（如 IP + 路由）
 * @param config 限流配置
 * @returns 是否允许通过及剩余次数
 */
export function checkRateLimit(
  key: string,
  config: Partial<RateLimitConfig> = {},
): { allowed: boolean; remaining: number; resetIn: number } {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + cfg.windowMs });
    return { allowed: true, remaining: cfg.max - 1, resetIn: cfg.windowMs };
  }

  entry.count += 1;
  const allowed = entry.count <= cfg.max;
  const remaining = Math.max(0, cfg.max - entry.count);
  const resetIn = entry.resetAt - now;

  return { allowed, remaining, resetIn };
}

/**
 * 提取请求的唯一标识（IP + 路径）
 */
export function getRateLimitKey(request: Request): string {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    '127.0.0.1';

  const url = new URL(request.url);
  return `${ip}:${url.pathname}`;
}
