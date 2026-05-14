/**
 * Home Page — Quantum Identity Vault
 * 
 * Design: Editorial warmth meets technical precision.
 * Typography: Instrument Serif for display, Space Grotesk for body.
 * Layout: Asymmetric, left-heavy hero → scanner/generator bento grid.
 */

import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Eye, EyeOff, RefreshCw, Copy, ArrowUpRight } from 'lucide-react';
import { analyzePassword } from '@/lib/passwordAnalyzer';
import { generateMemorablePassword, calculateGeneratedPasswordEntropy } from '@/lib/passwordGenerator';
import { toast } from 'sonner';

export default function Home() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [generated, setGenerated] = useState('');
  const [showGenerated, setShowGenerated] = useState(true);
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    setGenerated(generateMemorablePassword());
  }, []);

  useEffect(() => {
    if (password) {
      setAnalysis(analyzePassword(password));
    } else {
      setAnalysis(null);
    }
  }, [password]);

  const regenerate = () => {
    setGenerated(generateMemorablePassword());
    toast.success('New passphrase generated');
  };

  const copyGenerated = () => {
    navigator.clipboard.writeText(generated);
    toast.success('Copied to clipboard');
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'oklch(0.65 0.18 145)';
    if (score >= 60) return 'oklch(0.55 0.15 260)';
    if (score >= 40) return 'oklch(0.72 0.16 50)';
    return 'oklch(0.58 0.22 25)';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Strong';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Weak';
  };

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.003 80)' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'oklch(0.985 0.003 80 / 0.85)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full" style={{ background: 'oklch(0.55 0.15 260)' }} />
            <span className="text-[14px] font-semibold tracking-tight" style={{ color: 'oklch(0.18 0.02 260)' }}>Quantum Identity Vault</span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: '/simulator', label: 'Simulator' },
              { href: '/vault', label: 'Vault' },
              { href: '/learn', label: 'Standards' },
            ].map(link => (
              <Link key={link.href} href={link.href} className="px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors hover:bg-black/[0.04]" style={{ color: 'oklch(0.45 0.015 260)' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-8 px-6">
        <div className="max-w-[1120px] mx-auto">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium tracking-wide mb-5" style={{ color: 'oklch(0.55 0.15 260)' }}>
              Post-Quantum Password Security
            </p>
            <h1 className="leading-[1.05] tracking-tight" style={{ fontFamily: '"Instrument Serif", Georgia, serif', color: 'oklch(0.15 0.02 260)', fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)' }}>
              Is your password ready for the{' '}
              <em style={{ fontStyle: 'italic', color: 'oklch(0.55 0.15 260)' }}>quantum era</em>?
            </h1>
            <p className="mt-6 text-[16px] leading-[1.7] max-w-[520px]" style={{ color: 'oklch(0.45 0.015 260)' }}>
              Quantum computers will break today's encryption. Test your passwords against Grover's algorithm, generate quantum-resistant passphrases, and learn the NIST standards protecting the future.
            </p>
            <div className="mt-8 flex items-center gap-3 flex-wrap">
              <Link href="/simulator" className="inline-flex items-center gap-2 text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-all hover:opacity-90 active:scale-[0.97]" style={{ background: 'oklch(0.55 0.15 260)', color: 'oklch(0.98 0 0)' }}>
                Try Simulator
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/learn" className="inline-flex items-center gap-2 text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-all hover:bg-black/[0.04] active:scale-[0.97]" style={{ color: 'oklch(0.35 0.02 260)', border: '1px solid oklch(0.88 0.005 80)' }}>
                NIST Standards
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Scanner + Generator */}
      <section className="py-12 px-6">
        <div className="max-w-[1120px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Password Scanner — 7 cols */}
            <div className="lg:col-span-7 p-7 rounded-2xl" style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.65 0.18 145)' }} />
                <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>Password Scanner</span>
              </div>
              
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a password to analyze"
                  className="w-full h-13 px-4 pr-12 text-[15px] rounded-xl transition-all focus:outline-none"
                  style={{ background: 'oklch(0.96 0.005 80)', border: '1px solid oklch(0.90 0.005 80)', color: 'oklch(0.18 0.02 260)' }}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: 'oklch(0.55 0.015 260)' }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="mt-2.5 text-[11px]" style={{ color: 'oklch(0.60 0.015 260)' }}>
                Everything runs locally. Your password never leaves this device.
              </p>

              {/* Results */}
              {analysis && (
                <div className="mt-7">
                  {/* Score */}
                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>Strength</p>
                      <p className="text-[11px] font-semibold mt-0.5" style={{ color: getScoreColor(analysis.score) }}>{getScoreLabel(analysis.score)}</p>
                    </div>
                    <span className="text-[36px] font-bold tabular-nums leading-none" style={{ color: getScoreColor(analysis.score), fontFamily: '"Space Grotesk", sans-serif' }}>
                      {analysis.score}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'oklch(0.94 0.005 80)' }}>
                    <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${analysis.score}%`, background: getScoreColor(analysis.score) }} />
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    <div className="p-3.5 rounded-xl" style={{ background: 'oklch(0.96 0.005 80)' }}>
                      <p className="text-[10px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>Entropy</p>
                      <p className="mt-1.5 text-[20px] font-bold tabular-nums leading-none" style={{ color: 'oklch(0.25 0.02 260)' }}>
                        {analysis.entropy.toFixed(1)}
                        <span className="text-[11px] font-medium ml-0.5" style={{ color: 'oklch(0.55 0.015 260)' }}>bits</span>
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl" style={{ background: 'oklch(0.96 0.005 80)' }}>
                      <p className="text-[10px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>Classical</p>
                      <p className="mt-1.5 text-[13px] font-semibold leading-tight" style={{ color: 'oklch(0.65 0.18 145)' }}>{analysis.classicalCrackTime}</p>
                    </div>
                    <div className="p-3.5 rounded-xl" style={{ background: 'oklch(0.96 0.005 80)' }}>
                      <p className="text-[10px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>Quantum</p>
                      <p className="mt-1.5 text-[13px] font-semibold leading-tight" style={{ color: 'oklch(0.58 0.22 25)' }}>{analysis.quantumCrackTime}</p>
                    </div>
                  </div>

                  {/* Issues */}
                  {analysis.riskFactors.length > 0 && (
                    <div className="mt-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] mb-3" style={{ color: 'oklch(0.58 0.22 25)' }}>Issues</p>
                      <div className="space-y-1.5">
                        {analysis.riskFactors.map((f: string, i: number) => (
                          <p key={i} className="text-[12px] pl-3 leading-relaxed" style={{ color: 'oklch(0.40 0.015 260)', borderLeft: '2px solid oklch(0.58 0.22 25 / 0.3)' }}>{f}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommendations */}
                  {analysis.recommendations.length > 0 && (
                    <div className="mt-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] mb-3" style={{ color: 'oklch(0.65 0.18 145)' }}>Recommendations</p>
                      <div className="space-y-1.5">
                        {analysis.recommendations.map((r: string, i: number) => (
                          <p key={i} className="text-[12px] pl-3 leading-relaxed" style={{ color: 'oklch(0.40 0.015 260)', borderLeft: '2px solid oklch(0.65 0.18 145 / 0.3)' }}>{r}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column — 5 cols */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Generator */}
              <div className="p-7 rounded-2xl flex-1" style={{ background: 'oklch(0.55 0.15 260)', color: 'oklch(0.98 0 0)' }}>
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.75 0.12 260)' }} />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.85 0.05 260)' }}>Passphrase Generator</span>
                </div>

                <div className="p-4 rounded-xl mb-3" style={{ background: 'oklch(0.48 0.14 260)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-[0.1em]" style={{ color: 'oklch(0.78 0.06 260)' }}>Generated</span>
                    <button onClick={() => setShowGenerated(!showGenerated)} className="transition-colors" style={{ color: 'oklch(0.78 0.06 260)' }}>
                      {showGenerated ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <p className="text-[14px] font-mono font-medium break-all leading-relaxed min-h-[40px]" style={{ color: 'oklch(0.98 0 0)' }}>
                    {showGenerated ? generated : '•'.repeat(Math.min(generated.length, 30))}
                  </p>
                </div>

                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] tabular-nums" style={{ color: 'oklch(0.78 0.06 260)' }}>
                    {calculateGeneratedPasswordEntropy(generated).toFixed(0)} bits entropy
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={regenerate}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 text-[12px] font-semibold rounded-lg transition-all active:scale-[0.97]"
                    style={{ background: 'oklch(0.98 0 0)', color: 'oklch(0.55 0.15 260)' }}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Regenerate
                  </button>
                  <button
                    onClick={copyGenerated}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 text-[12px] font-semibold rounded-lg transition-all active:scale-[0.97]"
                    style={{ background: 'oklch(0.48 0.14 260)', color: 'oklch(0.92 0.03 260)' }}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { href: '/simulator', label: 'Threat Simulator', desc: 'Classical vs. Quantum', color: 'oklch(0.72 0.16 50)' },
                  { href: '/vault', label: 'Password Vault', desc: 'Store & manage', color: 'oklch(0.65 0.18 145)' },
                ].map(item => (
                  <Link key={item.href} href={item.href} className="group p-5 rounded-2xl transition-all hover:translate-y-[-1px]" style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}>
                    <div className="w-7 h-7 rounded-lg mb-3 flex items-center justify-center" style={{ background: `${item.color}` }}>
                      <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'oklch(0.98 0 0)' }} />
                    </div>
                    <p className="text-[13px] font-semibold" style={{ color: 'oklch(0.18 0.02 260)' }}>{item.label}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: 'oklch(0.55 0.015 260)' }}>{item.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Context Section */}
      <section className="py-20 px-6">
        <div className="max-w-[1120px] mx-auto">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.72 0.16 50)' }} />
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>Why this matters</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Harvest Now, Decrypt Later',
                body: 'Adversaries are collecting encrypted data today, waiting for quantum computers powerful enough to break current encryption. Your sensitive data is already at risk.',
              },
              {
                num: '02',
                title: 'NIST Standards Finalized',
                body: 'In August 2024, NIST released three post-quantum cryptography standards — ML-KEM, ML-DSA, and SLH-DSA — designed to withstand quantum attacks.',
              },
              {
                num: '03',
                title: 'Privacy-First Analysis',
                body: 'All password analysis runs locally in your browser. Nothing is stored, sent, or logged. Breach checks use k-anonymity so your full hash is never transmitted.',
              },
            ].map(item => (
              <div key={item.num}>
                <span className="text-[32px] font-bold leading-none" style={{ fontFamily: '"Instrument Serif", serif', color: 'oklch(0.85 0.005 80)' }}>{item.num}</span>
                <h3 className="text-[15px] font-semibold mt-3 mb-2" style={{ color: 'oklch(0.18 0.02 260)' }}>{item.title}</h3>
                <p className="text-[13px] leading-[1.7]" style={{ color: 'oklch(0.50 0.015 260)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NIST Banner */}
      <section className="px-6 pb-20">
        <div className="max-w-[1120px] mx-auto">
          <Link href="/learn" className="group block p-8 rounded-2xl transition-all hover:translate-y-[-1px]" style={{ background: 'oklch(0.18 0.02 260)' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-2" style={{ color: 'oklch(0.55 0.15 260)' }}>FIPS 203 · 204 · 205</p>
                <h3 className="text-[22px] font-bold" style={{ fontFamily: '"Instrument Serif", serif', color: 'oklch(0.95 0 0)' }}>
                  Explore the NIST Post-Quantum Standards
                </h3>
                <p className="text-[13px] mt-2 max-w-[480px]" style={{ color: 'oklch(0.60 0.015 260)' }}>
                  Understand ML-KEM, ML-DSA, and SLH-DSA — the three algorithms protecting the future of encryption.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" style={{ color: 'oklch(0.55 0.15 260)' }} />
            </div>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6" style={{ borderTop: '1px solid oklch(0.92 0.005 80)' }}>
        <div className="max-w-[1120px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ background: 'oklch(0.55 0.15 260)' }} />
            <span className="text-[12px] font-medium" style={{ color: 'oklch(0.45 0.015 260)' }}>Quantum Identity Vault</span>
          </div>
          <p className="text-[11px]" style={{ color: 'oklch(0.60 0.015 260)' }}>All analysis happens locally in your browser. Zero server communication.</p>
        </div>
      </footer>
    </div>
  );
}
