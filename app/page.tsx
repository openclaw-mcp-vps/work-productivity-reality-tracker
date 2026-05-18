export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Privacy-First Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Lying to Yourself About{" "}
          <span className="text-[#58a6ff]">How Much You Work</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Track your actual hours vs reported hours — anonymously. See how you compare to thousands of remote workers without exposing your data.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Tracking — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No account required to start. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">100%</div>
            <div className="text-sm text-[#8b949e] mt-1">Anonymous</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">Local</div>
            <div className="text-sm text-[#8b949e] mt-1">Data Storage</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">Real</div>
            <div className="text-sm text-[#8b949e] mt-1">Benchmarks</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Unlimited time tracking sessions</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Actual vs reported hours dashboard</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Anonymous peer benchmarking</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Optional encrypted cloud sync</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Weekly honest productivity reports</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my data really private?</h3>
            <p className="text-[#8b949e] text-sm">Yes. All tracking data is stored locally on your device by default. If you enable cloud sync, data is encrypted before leaving your device. We never see your individual hours — only anonymous aggregates for benchmarking.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does anonymous benchmarking work?</h3>
            <p className="text-[#8b949e] text-sm">When you opt in, your anonymized productivity ratios (not raw hours) are contributed to our aggregate dataset. You can then see how your actual vs reported hours compare to others in your role — no identifying information is ever shared.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. Cancel with one click from your account dashboard. Your local data remains accessible forever — no lock-in, no data held hostage.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-sm text-[#6e7681]">
        © {new Date().getFullYear()} Work Productivity Reality Tracker. All rights reserved.
      </footer>
    </main>
  );
}
