export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg" />
            <span className="font-bold text-xl text-gray-900">ContentPulse</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900">功能</a>
            <a href="#pricing" className="hover:text-gray-900">定价</a>
            <a href="/login" className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition">开始使用</a>
          </nav>
        </div>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 border border-purple-200 rounded-full text-sm text-purple-700 mb-8">AI 内容矩阵工具</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight max-w-3xl leading-[1.1] text-gray-900">
          写一次内容<br />
          <span className="bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent">适配所有平台</span>
        </h1>
        <p className="mt-6 text-xl text-gray-500 max-w-2xl leading-relaxed">
          把一篇博客、播客文字稿或任何长内容，一键转化为 Twitter/X 线程、LinkedIn 帖子、小红书笔记、公众号文章、Instagram 配文和 Newsletter 片段。
          <span className="font-semibold text-gray-700">支持中英文双语。</span>
        </p>
        <div className="mt-10 flex items-center gap-4">
          <a href="/convert" className="px-8 py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition text-lg shadow-lg shadow-gray-900/10">免费试用</a>
          <a href="#features" className="px-8 py-4 border border-gray-200 rounded-xl font-medium text-gray-700 hover:border-gray-300 transition text-lg">了解更多</a>
        </div>
        <p className="mt-4 text-sm text-gray-400">免费转换 3 次，无需信用卡</p>
      </section>

      <section id="features" className="max-w-6xl mx-auto px-4 py-20 w-full">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">覆盖主流平台</h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">每个平台的内容都按照该平台的最佳实践重新组织和优化</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { name: 'Twitter / X', icon: 'X', desc: '高互动线程，带钩子和 CTA' },
            { name: 'LinkedIn', icon: 'Li', desc: '专业长帖，展现行业洞察' },
            { name: '小红书', icon: '书', desc: '爆款笔记，标题+正文+标签' },
            { name: '微信公众号', icon: '信', desc: '完整文章，标题摘要正文' },
            { name: 'Instagram', icon: 'IG', desc: '视觉配文+话题标签' },
            { name: 'Newsletter', icon: 'NL', desc: '邮件订阅友好的片段' },
          ].map((p) => (
            <div key={p.name} className="p-6 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition">
              <div className="text-2xl mb-3">{p.icon}</div>
              <h3 className="font-semibold text-gray-900">{p.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-20 w-full border-t border-gray-50">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">三步完成</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '1', title: '粘贴内容', desc: '将你的博客、文章或播客文字稿粘贴到编辑器' },
            { step: '2', title: '选择平台', desc: '勾选你想要输出的平台，选择语气和语言' },
            { step: '3', title: '一键生成', desc: 'AI 自动为每个平台生成适配的高质量内容' },
          ].map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">{s.step}</div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="max-w-4xl mx-auto px-4 py-20 w-full border-t border-gray-50">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">简单透明的定价</h2>
        <p className="text-center text-gray-500 mb-12">从免费开始，按需升级</p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: '免费', price: '$0', period: '', features: ['3 次转换', '单语言', '所有平台'], cta: '开始免费使用', popular: false },
            { name: 'Starter', price: '$9', period: '/月', features: ['30 次转换/月', '单语言', '所有平台', '转换历史'], cta: '订阅 Starter', popular: false },
            { name: 'Pro', price: '$19', period: '/月', features: ['100 次转换/月', '双语模式', '所有平台', '转换历史', '品牌声音记忆'], cta: '订阅 Pro', popular: true },
          ].map((plan) => (
            <div key={plan.name} className={`p-6 rounded-xl border ${plan.popular ? 'border-purple-300 bg-purple-50/50 ring-1 ring-purple-300' : 'border-gray-100'}`}>
              {plan.popular && <span className="text-xs font-medium text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full mb-3 inline-block">最受欢迎</span>}
              <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-3 mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-gray-600 flex items-center gap-2"><span className="text-green-500">✓</span> {f}</li>
                ))}
              </ul>
              <a href="/login" className={`block text-center py-3 rounded-lg font-medium transition ${plan.popular ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>{plan.cta}</a>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        <p>ContentPulse 2026 用 AI 释放你的内容潜力</p>
      </footer>
    </div>
  );
}
