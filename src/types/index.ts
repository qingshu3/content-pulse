export type Platform =
  | 'twitter'
  | 'linkedin'
  | 'xiaohongshu'
  | 'wechat'
  | 'instagram'
  | 'newsletter';

export type Tone = 'professional' | 'casual' | 'storytelling' | 'authoritative';

export type Language = 'zh' | 'en' | 'both';

export interface ConvertRequest {
  content: string;
  sourceType: 'text' | 'url' | 'file';
  platforms: Platform[];
  tone: Tone;
  language: Language;
  url?: string;
}

export interface PlatformOutput {
  platform: Platform;
  title: string;
  content: string;
  hashtags?: string[];
}

export interface ConvertResponse {
  id: string;
  originalContent: string;
  outputs: PlatformOutput[];
  language: Language;
  tone: Tone;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  plan: 'free' | 'starter' | 'pro';
  convertCount: number;
  monthlyLimit: number;
}

export interface ConversionRecord {
  id: string;
  userId: string;
  inputContent: string;
  platforms: Platform[];
  tone: Tone;
  language: Language;
  outputs: PlatformOutput[];
  createdAt: string;
}
