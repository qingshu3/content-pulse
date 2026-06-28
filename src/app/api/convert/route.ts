import { NextRequest, NextResponse } from 'next/server';
import { convertContent } from '@/lib/openai';
import { checkRateLimit, getRateLimitKey } from '@/lib/rate-limit';
import type { Platform, Tone, Language } from '@/types';

const VALID_PLATFORMS: Platform[] = [
  'twitter', 'linkedin', 'xiaohongshu', 'wechat', 'instagram', 'newsletter',
];

const VALID_TONES: Tone[] = ['professional', 'casual', 'storytelling', 'authoritative'];

const VALID_LANGUAGES: Language[] = ['zh', 'en', 'both'];

const MAX_CONTENT_LENGTH = 50000;
const MAX_PLATFORMS = 6;
const MAX_FILE_SIZE = 1024 * 100; // 100KB

interface RequestBody {
  content?: string;
  sourceType?: string;
  platforms?: string[];
  tone?: string;
  language?: string;
}

export async function POST(request: NextRequest) {
  try {
    // 1. Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const { allowed, remaining, resetIn } = checkRateLimit(`convert:${rateLimitKey}`, {
      windowMs: 60 * 1000,
      max: 20, // 每分钟最多 20 次
    });

    if (!allowed) {
      return NextResponse.json(
        { error: '请求过于频繁，请稍后再试', remaining, resetIn },
        {
          status: 429,
          headers: