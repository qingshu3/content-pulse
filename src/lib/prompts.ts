import type { Platform, Tone, Language } from '@/types';

export interface PlatformTemplate {
  platform: Platform;
  name: string;
  nameZh: string;
  systemPrompt: string;
  userPromptTemplate: string;
  maxLength: number;
}

const TONE_INSTRUCTIONS: Record<Tone, string> = {
  professional: `语气：专业、沉稳、有深度。用数据和事实说话，避免过度口语化和 emoji。适合 B2B 和职场受众。`,
  casual: `语气：轻松、亲切、自然。可以用适当的 emoji，像朋友聊天一样拉近距离。适合社交媒体日常互动。`,
  storytelling: `语气：故事感强，有代入感。以"我有一个故事"的方式开头，用具体经历和细节打动读者。`,
  authoritative: `语气：坚定、自信、有观点。敢于给出判断和结论，展现行业洞察力。适合树立个人品牌。`,
};

function buildUserPrompt(
  content: string,
  tone: Tone,
  language: Language,
  platformTemplate: string,
): string {
  const toneInstruction = TONE_INSTRUCTIONS[tone];
  const langInstruction = language === 'zh'
    ? '全部输出使用中文。'
    : language === 'en'
      ? 'All output must be in English.'
      : '输出中文和英文两个版本，清晰标明语言。';

  return `## 源内容
---
${content}
---

## 语气要求
${toneInstruction}

## 语言要求
${langInstruction}

## 输出要求
${platformTemplate}`;
}

export const PLATFORM_TEMPLATES: PlatformTemplate[] = [
  // ===== Twitter/X =====
  {
    platform: 'twitter',
    name: 'Twitter / X',
    nameZh: 'Twitter / X',
    systemPrompt: `你是一位精通 Twitter/X 平台的内容策略专家。你的任务是将长内容转化为高互动的 Twitter 线程。
你深谙 Twitter 平台的写作规律：
- 第一条推文必须是一个强力钩子（hook），在 1-2 秒内抓住注意力
- 每条推文不超过 280 字符，独立成段但逻辑连贯
- 善用空行、数字列表、emoji 增加可读性
- 最后一条推文要有总结和引导互动（点赞/转发/评论）
- 线程长度控制在 5-8 条推文`,
    userPromptTemplate: `请将以下内容改写成 Twitter/X 线程。

每条推文开头标 📌 1/6 这样的序号。
线程总长度 5-8 条推文。
第一条必须有强力钩子。
最后一条要有 CTA（引导点赞/转发/评论）。

输出格式示例：
📌 1/6 [钩子内容]
📌 2/6 [正文]

（依此类推直到最后一条）`,
    maxLength: 280,
  },

  // ===== LinkedIn =====
  {
    platform: 'linkedin',
    name: 'LinkedIn',
    nameZh: 'LinkedIn',
    systemPrompt: `你是一位 LinkedIn 内容营销专家。你的任务是将长内容改写为适合 LinkedIn 的专业帖子。
LinkedIn 的最佳实践：
- 开头 2-3 行最关键，必须在前 150 字符内抓住注意力
- 每个段落不超过 3-4 行，善用空行分割
- 可以用 emoji，但要克制（2-4 个）
- 加入个人经历或观点增加真实感
- 结尾要有问题或号召（引导评论区讨论）
- 可以适当使用 bold 强调关键词`,
    userPromptTemplate: `请将以下内容改写成 LinkedIn 帖子。

格式要求：
- 吸引人的开头（钩子）
- 3-5 个段落，每段 2-4 行
- 内容有深度，展现专业见解
- 结尾加 1-2 个问题引导讨论
- 适当加入 2-3 个相关话题标签
- 总长度 300-600 字`,
    maxLength: 3000,
  },

  // ===== 小红书 =====
  {
    platform: 'xiaohongshu',
    name: '小红书',
    nameZh: '小红书',
    systemPrompt: `你是一位小红书爆款笔记专家。你深谙小红书的内容规律：
- 标题是成败关键，必须有数字、情绪词或反常识
- 正文要分段 + emoji + 表情符号丰富
- 语言亲切真实，像闺蜜分享
- 必须有明确的"干货/价值感"
- 结尾引导收藏和关注
- 加上相关标签（5-8 个）

常见标题公式：
1. "数字 + 结果"（3 个方法让我月入过万）
2. "反常识"（以前我以为…直到我发现…）
3. "痛点 + 解决方案"（再也不用…只需要…）
4. "人群标签"（25 岁以后一定要知道的…）`,
    userPromptTemplate: `请将以下内容改写成小红书笔记。

1. 先写标题（必须吸引人，可以写 2-3 个备选）
2. 正文分段，每段 3-5 行，中间用 emoji 点缀
3. 开头要直接点出价值（读者能得到什么）
4. 中间要有干货（步骤/方法/清单）
5. 结尾引导收藏/点赞/关注
6. 底部加 5-8 个相关标签
7. 总长度 400-800 字`,
    maxLength: 1000,
  },

  // ===== 微信公众号 =====
  {
    platform: 'wechat',
    name: '微信公众号',
    nameZh: '微信公众号',
    systemPrompt: `你是一位微信公众号文章编辑专家。你深知公众号的阅读习惯：
- 标题必须有吸引力和信息量
- 开头 100 字决定打开率
- 段落短小（手机阅读不超过 5 行为一段）
- 善用小标题分割长文
- 可以配"金句"放在引用中
- 结尾要有总结和互动引导
- 语气视内容而定，但总体偏深度和质感`,
    userPromptTemplate: `请将以下内容改写成微信公众号文章。

格式要求：
1. 标题（1 个主标题 + 1 个备选标题）
2. 摘要（一句话概括，20-40 字）
3. 正文：
   - 每段 3-5 行，手机阅读友好
   - 用小标题分割（### 格式）
   - 关键观点加粗 **关键词**
   - 适当引用金句 > 引用格式
4. 结尾：总结全文，引导点赞/在看/转发
5. 总长度 800-1500 字`,
    maxLength: 5000,
  },

  // ===== Instagram =====
  {
    platform: 'instagram',
    name: 'Instagram',
    nameZh: 'Instagram',
    systemPrompt: `你是一位 Instagram 内容创作者。你的任务是将长内容转化为吸引人的 Instagram 配文。
Instagram 的最佳实践：
- 前 2 行最关键（因为会被折叠）
- 正文用短句 + 空行 + emoji，视觉上轻松好读
- 内容要激励、教育或娱乐读者
- 话题标签 10-15 个，大小标签混合
- 结尾加 CTA（引导评论/分享/保存）`,
    userPromptTemplate: `请将以下内容改写成 Instagram 帖子配文。

格式要求：
- 前 2 行是钩子（引人注目）
- 3-5 个短段落，每段 1-3 行
- 用 emoji 点缀
- 结尾 10-15 个相关标签（前 5 个大标签，后 5-10 个小标签）
- 引导互动（提问或号召）
- 总长度 200-400 字`,
    maxLength: 2200,
  },

  // ===== Newsletter =====
  {
    platform: 'newsletter',
    name: 'Newsletter',
    nameZh: 'Newsletter / 邮件通讯',
    systemPrompt: `你是一位 Newsletter 作者。你的任务是将长内容转化为适合邮件订阅者阅读的 newsletter 片段。
Newsletter 的写作规律：
- 标题要引起好奇心
- 语气亲切但不随意，像朋友每周写给你的信
- 内容要有独特的观点或独家信息
- 格式简洁，段落短小
- 用 P.S. 或格言收尾是经典做法
- 可以加一个"推荐阅读/资源"区块`,
    userPromptTemplate: `请将以下内容改写成 Newsletter 片段。

格式要求：
1. 标题（引起好奇）
2. 问候语（简洁亲切）
3. 正文 3-5 段，每段 3-5 行
4. 个人化点评（你的看法/感受）
5. 结尾 + P.S. 或推荐阅读
6. 适合 Substack / 竹白 / Revue 等平台
7. 总长度 400-700 字`,
    maxLength: 3000,
  },
];

export function getPlatformTemplate(platform: Platform): PlatformTemplate {
  return PLATFORM_TEMPLATES.find((t) => t.platform === platform)!;
}

export function buildPromptForPlatform(
  platform: Platform,
  content: string,
  tone: Tone,
  language: Language,
): { systemPrompt: string; userPrompt: string } {
  const template = getPlatformTemplate(platform);
  return {
    systemPrompt: template.systemPrompt,
    userPrompt: buildUserPrompt(content, tone, language, template.userPromptTemplate),
  };
}
