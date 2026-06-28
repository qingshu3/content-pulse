import OpenAI from 'openai';
import type { Platform, Tone, Language, PlatformOutput } from '@/types';
import { buildPromptForPlatform } from './prompts';

export function getOpenAI(): OpenAI {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
  });
}

export async function convertContent(
  content: string,
  platforms: Platform[],
  tone: Tone,
  language: Language,
): Promise<PlatformOutput[]> {
  const openai = getOpenAI();

  const results = await Promise.allSettled(
    platforms.map(async (platform): Promise<PlatformOutput> => {
      const { systemPrompt, userPrompt } = buildPromptForPlatform(platform, content, tone, language);

      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: platform === 'wechat' ? 2000 : 1200,
      });

      const outputContent = response.choices[0]?.message?.content || '';
      const hashtags = extractHashtags(outputContent);

      return {
        platform,
        title: extractTitle(outputContent, platform),
        content: outputContent,
        hashtags,
      };
    }),
  );

  return results.map((r) => {
    if (r.status === 'fulfilled') return r.value;
    return {
      platform: 'twitter' as Platform,
      title: '生成失败',
      content: '抱歉，AI 生成内容时出错，请稍后重试。',
    };
  });
}

function extractTitle(content: string, platform: Platform): string {
  if (platform === 'xiaohongshu' || platform === 'wechat') {
    const lines = content.split('\n').filter((l) => l.trim());
    const titleLine = lines.find((l) => l.includes('标题') || l.includes('# ') || l.startsWith('##'));
    if (titleLine) return titleLine.replace(/^[#* ]*标题[：:]*/, '').trim();
    return content.slice(0, 50) + '...';
  }
  return '';
}

function extractHashtags(content: string): string[] {
  const tagRegex = /#[^\s#]+/g;
  const tags = content.match(tagRegex);
  return tags ? [...new Set(tags)].slice(0, 15) : [];
}
