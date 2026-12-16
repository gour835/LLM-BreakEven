import Link from "next/link";
import "./glitches.css";
export default function Home() {
  return (
    <main className="w-full py-2">
      <section className="max-w-6xl mx-auto px-6 py-28 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-12 md:col-span-7 relative">
          <div className="glitch neon" data-text="LLM-BREAKEVEN">LLM-BREAKEVEN</div>
          <div className="mt-6 text-gray-300 text-lg leading-relaxed " id="desc">
            <strong className="text-white">Stop burning frontier-model budgets on simple prompts.</strong>
            <p className="mt-3">Audit your workload for cheaper model swaps, prompt caching, and batch pricing — and see your exact savings in seconds.</p>
          </div>
          <div className="mt-8 flex gap-4 items-center">
            <Link 
            href={'/breakeven'} 
            className="px-6 py-3 rounded-lg text-black font-bold bg-gradient-to-r from-[#ff0061] to-[#00f5ff] transform-gpu hover:scale-[1.03] active:scale-95 transition-all"
            >
              Get Started
            </Link>
            <button className="px-4 py-2 border border-white/8 rounded-md text-sm text-gray-200 hover:border-white/50 transition-all">Watch demo</button>
          </div>
          <div className="mt-6 text-xs text-gray-400">Features: Model routing • Prompt caching • Batch pricing • Quality-tier matching • Committed-use math</div>
        </div>

        <div className="col-span-12 md:col-span-5 relative">
          <div className="card-agg rounded-2xl p-6 relative overflow-hidden shadow-2xl transform-gpu scale-[1.02]">
            <svg viewBox="0 0 400 300" className="w-full h-44 object-cover rounded-xl" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#ff0061" />
                  <stop offset="100%" stopColor="#00f5ff" />
                </linearGradient>
                <filter id="f1"><feGaussianBlur stdDeviation="10" /></filter>
              </defs>
              <rect width="100%" height="100%" fill="#06060b" />
              <g filter="url(#f1)">
                <ellipse cx="320" cy="40" rx="220" ry="120" fill="url(#g1)" opacity="0.18" />
                <ellipse cx="60" cy="260" rx="200" ry="80" fill="url(#g1)" opacity="0.09" />
              </g>
            </svg>

            <div className="mt-6 grid grid-cols-1 gap-4">
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-gradient-to-br from-pink-500 to-cyan-400 rounded-full mt-2"></div>
                <div>
                  <div className="text-sm font-semibold">Task-Aware Model Routing</div>
                  <div className="text-xs text-gray-300">Match classification, extraction & chat jobs to the cheapest capable model.</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-gradient-to-br from-pink-500 to-cyan-400 rounded-full mt-2"></div>
                <div>
                  <div className="text-sm font-semibold">Prompt Caching & Batch Math</div>
                  <div className="text-xs text-gray-300">Simulate prefix-cache hit rates and 24-hour batch discounts on real token volume.</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-gradient-to-br from-pink-500 to-cyan-400 rounded-full mt-2"></div>
                <div>
                  <div className="text-sm font-semibold">Committed-Use Break-Even</div>
                  <div className="text-xs text-gray-300">See the exact monthly spend where reserved capacity beats pay-as-you-go rates.</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 stripes rounded-lg h-12"></div>
        </div>
      </section>
    </main>

  );
}
