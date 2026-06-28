import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const PLATFORM_LABELS: Record<string, string> = {
  twitter: 'Twitter / X',
  linkedin: 'LinkedIn',
  xiaohongshu: '小红书',
  wechat: '微信公众号',
  instagram: 'Instagram',
  newsletter: 'Newsletter',
};

export const TONE_LABELS: Record<string, string> = {
  professional: '专业',
  casual: '轻松',
  storytelling: '故事感',
  authoritative: '权威',
};

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
