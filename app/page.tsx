export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Database Tools
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Visual Database{' '}
          <span className="text-[#58a6ff]">Schema Diffs</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect to any database, take automatic schema snapshots, and get instant visual diffs with impact analysis and one-click rollback scripts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start Tracking — $39/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm overflow-x-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-2 text-[#8b949e] text-xs">schema_diff — 2024-01-15</span>
          </div>
          <div className="space-y-1">
            <p className="text-[#8b949e]">  TABLE users</p>
            <p className="text-[#3fb950]">+ COLUMN email_verified BOOLEAN DEFAULT false</p>
            <p className="text-[#3fb950]">+ INDEX idx_users_email_verified ON users(email_verified)</p>
            <p className="text-[#f85149]">- COLUMN legacy_token VARCHAR(255)</p>
            <p className="text-[#e3b341]">~ COLUMN username VARCHAR(50) → VARCHAR(100)</p>
            <p className="text-[#8b949e] mt-3">  Impact: 3 queries affected · Rollback script ready</p>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ['Multi-DB Support', 'Postgres, MySQL, SQLite'],
            ['Auto Snapshots', 'Scheduled or on-demand'],
            ['Impact Analysis', 'Affected queries flagged'],
            ['Rollback Scripts', 'One-click SQL generation']
          ].map(([title, desc]) => (
            <div key={title}>
              <p className="text-white font-semibold text-sm">{title}</p>
              <p className="text-[#8b949e] text-xs mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$39</p>
          <p className="text-[#8b949e] text-sm mb-8">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Up to 10 database connections',
              'Hourly schema snapshots',
              'Visual diff viewer',
              'Automated impact analysis',
              'Rollback script generation',
              'Email alerts on schema change',
              '90-day schema history'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            [
              'How does it connect to my database?',
              'SchemaDiff connects via secure SSH tunnels or direct TLS connections. Your credentials are encrypted at rest and never stored in plaintext. You can also use read-only database users for extra safety.'
            ],
            [
              'What databases are supported?',
              'PostgreSQL, MySQL, MariaDB, and SQLite are fully supported. Support for MSSQL and Oracle is on the roadmap.'
            ],
            [
              'Can I cancel anytime?',
              'Yes. Cancel from your account dashboard at any time. You keep access until the end of your billing period with no questions asked.'
            ]
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <p className="text-white font-semibold mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} SchemaDiff. All rights reserved.</p>
      </footer>
    </main>
  )
}
