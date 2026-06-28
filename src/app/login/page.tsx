'use client';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg" />
          <span className="font-bold text-xl text-gray-900">ContentPulse</span>
        </a>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">开始使用</h1>
          <p className="text-sm text-gray-500 text-center mb-8">
            注册或登录以管理你的内容转换
          </p>

          <div className="space-y-4">
            <button
              disabled
              className="w-full py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-400 bg-gray-50 cursor-not-allowed"
            >
              💬 微信登录（即将开放）
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-400">或</span>
              </div>
            </div>

            <div className="p-6 bg-purple-50 rounded-xl border border-purple-100 text-center">
              <p className="text-sm text-purple-700 font-medium mb-2">🔧 正在集成认证系统</p>
              <p className="text-xs text-purple-500">
                将接入 Supabase Auth，支持邮箱 + 社交登录<br />
                目前你可以直接前往转换页体验
              </p>
            </div>

            <a
              href="/convert"
              className="block w-full py-3 bg-gray-900 text-white rounded-xl font-medium text-center hover:bg-gray-800 transition"
            >
              直接体验转换 →
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          免费转换 3 次，无需登录
        </p>
      </div>
    </div>
  );
}
