'use client';

import { useState } from 'react';
import type { Platform, Tone, Language, PlatformOutput } from '@/types';

export default function ConvertPage() {
  const [content, setContent] = useState('');
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [tone, setTone] = useState<Tone>('casual');
  const [language, setLanguage] = useState<Language>('zh');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<PlatformOutput[] | null>(null);
  const [error, setError] = useState('');

  const allPlatforms: { id: Platform; label: string; icon: string }[] = [
    { id: 'twitter', label: 'Twitter / X', icon: '𝕏' },
    { id: 'linkedin', label: 'LinkedIn', icon: '💼' },
    { id: 'xiaohongshu', label: '小红书', icon: '📕' },
    { id: 'wechat', label: '微信公众号', icon: '📰' },
    { id: 'instagram', label: 'Instagram', icon: '📸' },
    { id: 'newsletter', label: 'Newsletter', icon: '✉️' },
  ];

  const togglePlatform = (id: Platform) => {
    setPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const handleConvert = async () => {
    if (!content.trim() || content.trim().length < 10) {
      setError('请输入至少 10 个字符的内容');
      return;
    }
    if (platforms.length === 0) {
      setError('请至少选择一个输出平台');
      return;
    }

    setError('');
    setIsLoading(true);
    setResults(null);

    try {
      const res = await fetch('/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, platforms, tone, language }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || '生成失败');
      }

      setResults(data.outputs);
    } catch (e) {
      setError(e instanceof Error ? e.message : '网络错误，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg" />
            <span className="font-bold text-gray-900">ContentPulse</span>
          </a>
          <a href="/" className="text-sm text-gray-500 hover:text-gray-700">← 返回首页</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Input */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">内容矩阵转换</h1>
            <p className="text-sm text-gray-500 mb-6">
              输入一篇长内容，自动生成适配各平台的帖子
            </p>

            {/* Content Input */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                源内容
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="粘贴你的博客文章、播客文字稿、Newsletter 或任何长内容..."
                className="w-full h-48 p-3 border border-gray-200 rounded-lg resize-none text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-400">
                  {content.length} 字
                  {content.length > 50 && content.length < 100 && '（短了，建议更完整的内容）'}
                </span>
              </div>
            </div>

            {/* Options */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 space-y-4">
              {/* Language */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">输出语言</label>
                <div className="flex gap-2">
                  {[
                    { id: 'zh' as Language, label: '中文' },
                    { id: 'en' as Language, label: 'English' },
                    { id: 'both' as Language, label: '双语' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setLanguage(l.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        language === l.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">语气风格</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'professional' as Tone, label: '专业' },
                    { id: 'casual' as Tone, label: '轻松' },
                    { id: 'storytelling' as Tone, label: '故事感' },
                    { id: 'authoritative' as Tone, label: '权威' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTone(t.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        tone === t.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Platforms */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  输出平台
                  <span className="text-gray-400 font-normal ml-1">
                    （至少选一个）
                  </span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {allPlatforms.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => togglePlatform(p.id)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-medium transition ${
                        platforms.includes(p.id)
                          ? 'border-purple-300 bg-purple-50 text-purple-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <span>{p.icon}</span>
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Convert Button */}
            <button
              onClick={handleConvert}
              disabled={isLoading}
              className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {isLoading ? 'AI 生成中...' : '一键生成 →'}
            </button>

            {error && (
              <p className="mt-3 text-sm text-red-500">{error}</p>
            )}
          </div>

          {/* Right: Results */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                生成结果
              </h2>
              {results && (
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                  {results.length} 个平台
                </span>
              )}
            </div>

            {isLoading && (
              <div className="bg-white rounded-xl border border-gray-200 p-12 flex flex-col items-center justify-center">
                <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-sm text-gray-500">AI 正在为每个平台优化内容...</p>
                <p className="text-xs text-gray-400 mt-1">
                  根据内容长度，通常需要 15-30 秒
                </p>
              </div>
            )}

            {!isLoading && !results && (
              <div className="bg-white rounded-xl border border-gray-200 p-12 flex flex-col items-center justify-center text-center">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="font-medium text-gray-900 mb-1">等待你的输入</h3>
                <p className="text-sm text-gray-500">
                  在左侧输入内容并选择平台，点击生成即可看到结果
                </p>
              </div>
            )}

            {results && (
              <div className="space-y-4">
                {results.map((output, i) => {
                  const platform = allPlatforms.find((p) => p.id === output.platform);
                  return (
                    <div
                      key={`${output.platform}-${i}`}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{platform?.icon || '📄'}</span>
                          <span className="font-semibold text-gray-900 text-sm">
                            {platform?.label || output.platform}
                          </span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(output.content)}
                          className="text-xs text-gray-400 hover:text-gray-600 px-2 py-1 rounded hover:bg-gray-200 transition"
                          title="复制内容"
                        >
                          📋 复制
                        </button>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        {output.title && (
                          <h4 className="font-medium text-gray-900 mb-2">{output.title}</h4>
                        )}
                        <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                          {output.content}
                        </pre>
                        {output.hashtags && output.hashtags.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1">
                            {output.hashtags.slice(0, 10).map((tag) => (
                              <span
                                key={tag}
                                className="text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
