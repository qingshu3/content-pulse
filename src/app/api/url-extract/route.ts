import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getRateLimitKey } from '@/lib/rate-limit';

const SAFE_DOMAINS_PATTERN = /^https?:\/\/(.+\.)?[\w-]+\.[a-z]{2,}/i;

/** SSRF 防护：禁止内网地址 */
function isInternalIP(hostname: string): boolean {
  const internalPatterns = [
    /^127\./,
    /^10\./,
    /^172\.(1[6-9]|2\d|3[01])\./,
    /^192\.168\./,
    /^0\./,
    /^localhost$/i,
    /^::$/,
    /^::1$/,
  ];
  return internalPatterns.some((p) => p.test(hostname));
}

/** 提取域名 */
function extractHostname(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.hostname;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    // 1. Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    const { allowed, remaining, resetIn } = checkRateLimit(`url-extract:${rateLimitKey}`, {
      windowMs: 60 * 1000,
      max: 30, // 每分钟最多 30 个 URL
    });

    if (!allowed) {
      return NextResponse.json(
        { error: '请求过于频繁，请稍后再试' },
        {
          status: 429,
          headers: { 'Retry-After': String(Math.ceil(resetIn / 1000)) },
        },
      );
    }

    //