/**
 * Quantum Threat Simulator
 * 
 * Design: Editorial warmth, Instrument Serif headings, warm cream bg.
 * Shows classical vs quantum cracking time side-by-side.
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { analyzePassword } from '@/lib/passwordAnalyzer';

export default function QuantumSimulator() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [quantumPower, setQuantumPower] = useState(100);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleChange = (val: string) => {
    setPassword(val);
    if (val) setAnalysis(analyzePassword(val));
    else setAnalysis(null);
  };

  const calcClassical = (entropy: number) => {
    const seconds = Math.pow(2, entropy - 1) / 1e12;
    if (seconds < 1) return '< 1 second';
    if (seconds < 60) return `${Math.round(seconds)}s`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} min`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    const years = seconds / 31536000;
    if (years > 1e12) return '> 1 trillion years';
    if (years > 1e9) return `${(years / 1e9).toFixed(1)} billion years`;
    if (years > 1e6) return `${(years / 1e6).toFixed(1)} million years`;
    return `${Math.round(years)} years`;
  };

  const calcQuantum = (entropy: number, power: number) => {
    const seconds = Math.pow(2, (entropy - 1) / 2) / (1e12 * power);
    if (seconds < 0.001) return 'Instantly';
    if (seconds < 1) return `${(seconds * 1000).toFixed(0)} ms`;
    if (seconds < 60) return `${seconds.toFixed(1)}s`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} min`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    const years = seconds / 31536000;
    if (years > 1e9) return `${(years / 1e9).toFixed(1)} billion years`;
    if (years > 1e6) return `${(years / 1e6).toFixed(1)} million years`;
    return `${Math.round(years)} years`;
  };

  const speedup = analysis ? Math.pow(2, (analysis.entropy - 1) / 2) : 0;
  const speedupStr = speedup > 1e9 ? `${(speedup / 1e9).toFixed(1)}B` : speedup > 1e6 ? `${(speedup / 1e6).toFixed(1)}M` : speedup > 1000 ? `${(speedup / 1000).toFixed(1)}K` : `${Math.round(speedup)}`;

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.003 80)' }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'oklch(0.985 0.003 80 / 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid oklch(0.92 0.005 80)' }}>
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center gap-4">
          <Link href="/" className="transition-colors" style={{ color: 'oklch(0.55 0.015 260)' }}>
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <span className="text-[14px] font-semibold tracking-tight" style={{ color: 'oklch(0.18 0.02 260)' }}>Quantum Threat Simulator</span>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-[800px] mx-auto">
          {/* Header */}
          <div className="mb-14">
            <h1 className="leading-[1.05] tracking-tight" style={{ fontFamily: '"Instrument Serif", Georgia, serif', color: 'oklch(0.15 0.02 260)', fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}>
              Classical <em style={{ fontStyle: 'italic', color: 'oklch(0.65 0.18 145)' }}>vs.</em> Quantum
            </h1>
            <p className="mt-4 text-[15px] leading-[1.7] max-w-[520px]" style={{ color: 'oklch(0.45 0.015 260)' }}>
              See how long it takes to crack your password with brute-force versus a quantum computer running Grover's algorithm.
            </p>
          </div>

          {/* Input */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.55 0.15 260)' }} />
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>Test Password</span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => handleChange(e.target.value)}
                placeholder="Enter a password"
                className="w-full h-14 px-4 pr-12 text-[15px] rounded-xl transition-all focus:outline-none"
                style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.90 0.005 80)', color: 'oklch(0.18 0.02 260)' }}
              />
              <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors" style={{ color: 'oklch(0.55 0.015 260)' }}>
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {analysis && (
            <>
              {/* Entropy + Slider */}
              <div className="mb-10 p-6 rounded-2xl" style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}>
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>Entropy</span>
                  <span className="text-[18px] font-bold tabular-nums" style={{ color: 'oklch(0.25 0.02 260)' }}>{analysis.entropy.toFixed(1)} bits</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>Quantum Power</span>
                    <span className="text-[14px] font-bold tabular-nums" style={{ color: 'oklch(0.55 0.15 260)' }}>{quantumPower}x</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="1000"
                    value={quantumPower}
                    onChange={(e) => setQuantumPower(parseInt(e.target.value))}
                    className="w-full"
                  />
                  <p className="mt-2 text-[11px]" style={{ color: 'oklch(0.60 0.015 260)' }}>Relative computational power of the quantum computer</p>
                </div>
              </div>

              {/* Comparison Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
                <div className="p-6 rounded-2xl" style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.65 0.18 145)' }} />
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>Classical</span>
                  </div>
                  <p className="text-[28px] font-bold tabular-nums leading-tight" style={{ color: 'oklch(0.65 0.18 145)' }}>{calcClassical(analysis.entropy)}</p>
                  <div className="mt-5 space-y-1">
                    <p className="text-[11px]" style={{ color: 'oklch(0.55 0.015 260)' }}>1 trillion guesses/second</p>
                    <p className="text-[11px]" style={{ color: 'oklch(0.55 0.015 260)' }}>Average case (half keyspace)</p>
                  </div>
                </div>
                <div className="p-6 rounded-2xl" style={{ background: 'oklch(0.18 0.02 260)' }}>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.55 0.15 260)' }} />
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.55 0.15 260)' }}>Quantum</span>
                  </div>
                  <p className="text-[28px] font-bold tabular-nums leading-tight" style={{ color: 'oklch(0.95 0 0)' }}>{calcQuantum(analysis.entropy, quantumPower)}</p>
                  <div className="mt-5 space-y-1">
                    <p className="text-[11px]" style={{ color: 'oklch(0.60 0.015 260)' }}>Grover's algorithm (√N speedup)</p>
                    <p className="text-[11px]" style={{ color: 'oklch(0.55 0.15 260)' }}>Speedup: <span className="font-bold">{speedupStr}x faster</span></p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.72 0.16 50)' }} />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>Security Timeline</span>
                </div>
                <div className="space-y-0">
                  {[
                    { year: '2024', label: 'Today', desc: 'Your password is safe from classical attacks. Adversaries are collecting encrypted data.', color: 'oklch(0.65 0.18 145)' },
                    { year: '2030s', label: 'Emerging Threat', desc: 'Early quantum computers may break weaker encryption. NIST standards become critical.', color: 'oklch(0.72 0.16 50)' },
                    { year: '2040s', label: 'Quantum Advantage', desc: '"Harvest Now, Decrypt Later" attacks become real. Data encrypted today is decrypted.', color: 'oklch(0.58 0.22 25)' },
                    { year: '2050+', label: 'Post-Quantum Era', desc: 'Organizations using PQC are secure. Legacy systems remain vulnerable.', color: 'oklch(0.55 0.15 260)' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5 py-5" style={{ borderTop: i > 0 ? '1px solid oklch(0.92 0.005 80)' : 'none' }}>
                      <div className="w-14 flex-shrink-0">
                        <span className="text-[13px] font-bold" style={{ color: item.color }}>{item.year}</span>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold" style={{ color: 'oklch(0.18 0.02 260)' }}>{item.label}</p>
                        <p className="text-[12px] mt-0.5 leading-relaxed" style={{ color: 'oklch(0.50 0.015 260)' }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
