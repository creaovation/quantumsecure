/**
 * Learn PQC — NIST Post-Quantum Standards
 * 
 * Design: Editorial warmth, Instrument Serif headings, warm cream bg.
 * Expandable algorithm cards, comparison table, key insight.
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';

interface Algorithm {
  name: string;
  fips: string;
  fullName: string;
  type: string;
  color: string;
  description: string;
  keySize: string;
  signatureSize: string;
  speed: string;
  useCases: string[];
  advantages: string[];
  disadvantages: string[];
}

const algorithms: Algorithm[] = [
  {
    name: 'ML-KEM',
    fips: 'FIPS 203',
    fullName: 'Module-Lattice-Based Key-Encapsulation Mechanism',
    type: 'Key Exchange',
    color: 'oklch(0.55 0.15 260)',
    description: 'Replaces RSA and Elliptic Curve Diffie-Hellman for establishing shared secrets between parties.',
    keySize: '768 bytes (public), 2400 bytes (private)',
    signatureSize: 'N/A (KEM)',
    speed: '~1-2ms',
    useCases: ['TLS/SSL handshakes', 'VPN key exchange', 'Secure messaging', 'Hybrid encryption'],
    advantages: ['Relatively small key sizes', 'Fast key generation', 'Well-studied lattice math', 'Quantum-resistant'],
    disadvantages: ['Larger keys than classical RSA', 'Relatively new (2024)', 'Careful implementation needed'],
  },
  {
    name: 'ML-DSA',
    fips: 'FIPS 204',
    fullName: 'Module-Lattice-Based Digital Signature Algorithm',
    type: 'Digital Signatures',
    color: 'oklch(0.65 0.18 145)',
    description: 'Replaces RSA signatures and ECDSA for authentication and non-repudiation.',
    keySize: '1312 bytes (public), 2560 bytes (private)',
    signatureSize: '2420 bytes',
    speed: '~5-10ms',
    useCases: ['Code signing', 'Certificate authorities', 'Document authentication', 'Blockchain'],
    advantages: ['Deterministic signatures', 'Strong security guarantees', 'Suitable for archival', 'Lattice-based'],
    disadvantages: ['Larger signatures than RSA-2048', 'Slower verification', 'More computational resources'],
  },
  {
    name: 'SLH-DSA',
    fips: 'FIPS 205',
    fullName: 'Stateless Hash-Based Digital Signature Algorithm',
    type: 'Digital Signatures (Conservative)',
    color: 'oklch(0.72 0.16 50)',
    description: 'Uses only cryptographic hash functions, providing the highest security confidence with minimal assumptions.',
    keySize: '32 bytes (public), 64 bytes (private)',
    signatureSize: '2144 bytes',
    speed: '~100-200ms',
    useCases: ['High-security applications', 'Government/military', 'Long-term archival', 'Post-quantum CAs'],
    advantages: ['Provably secure (hash-only)', 'Smallest key size', 'Highest confidence', 'No new math assumptions'],
    disadvantages: ['Largest signatures', 'Slowest generation', 'Not practical for high-volume', 'Careful RNG needed'],
  },
];

const comparisonData = [
  { name: 'RSA-2048', pubKey: 294, privKey: 1704, sig: 256, safe: false },
  { name: 'ECDSA-256', pubKey: 65, privKey: 32, sig: 64, safe: false },
  { name: 'ML-KEM-768', pubKey: 1184, privKey: 2400, sig: 0, safe: true },
  { name: 'ML-DSA-65', pubKey: 1312, privKey: 2560, sig: 2420, safe: true },
  { name: 'SLH-DSA', pubKey: 32, privKey: 64, sig: 2144, safe: true },
];

export default function LearnPQC() {
  const [expanded, setExpanded] = useState<string>('ML-KEM');

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.003 80)' }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'oklch(0.985 0.003 80 / 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid oklch(0.92 0.005 80)' }}>
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center gap-4">
          <Link href="/" className="transition-colors" style={{ color: 'oklch(0.55 0.015 260)' }}>
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <span className="text-[14px] font-semibold tracking-tight" style={{ color: 'oklch(0.18 0.02 260)' }}>NIST Post-Quantum Standards</span>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-[900px] mx-auto">
          {/* Header */}
          <div className="mb-16">
            <p className="text-[13px] font-medium tracking-wide mb-4" style={{ color: 'oklch(0.55 0.15 260)' }}>FIPS 203 · 204 · 205</p>
            <h1 className="leading-[1.05] tracking-tight" style={{ fontFamily: '"Instrument Serif", Georgia, serif', color: 'oklch(0.15 0.02 260)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Post-Quantum <em style={{ fontStyle: 'italic', color: 'oklch(0.55 0.15 260)' }}>Cryptography</em>
            </h1>
            <p className="mt-5 text-[15px] leading-[1.7] max-w-[600px]" style={{ color: 'oklch(0.45 0.015 260)' }}>
              In August 2024, NIST released three finalized standards designed to withstand attacks from quantum computers. These algorithms protect against the "Harvest Now, Decrypt Later" threat.
            </p>
          </div>

          {/* Algorithms */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.55 0.15 260)' }} />
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>The Three Standards</span>
            </div>
            <div className="space-y-3">
              {algorithms.map(algo => (
                <div key={algo.name} className="rounded-2xl overflow-hidden" style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}>
                  <button
                    onClick={() => setExpanded(expanded === algo.name ? '' : algo.name)}
                    className="w-full flex items-center justify-between p-6 text-left transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: algo.color }} />
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-[16px] font-bold" style={{ color: 'oklch(0.18 0.02 260)' }}>{algo.name}</span>
                          <span className="text-[11px] font-medium" style={{ color: 'oklch(0.55 0.015 260)' }}>{algo.fips}</span>
                        </div>
                        <p className="text-[12px] mt-0.5" style={{ color: 'oklch(0.50 0.015 260)' }}>{algo.type}</p>
                      </div>
                    </div>
                    {expanded === algo.name
                      ? <ChevronUp className="w-4 h-4" style={{ color: 'oklch(0.55 0.015 260)' }} />
                      : <ChevronDown className="w-4 h-4" style={{ color: 'oklch(0.55 0.015 260)' }} />
                    }
                  </button>

                  {expanded === algo.name && (
                    <div className="px-6 pb-6 pt-2" style={{ borderTop: '1px solid oklch(0.94 0.005 80)' }}>
                      <p className="text-[13px] leading-[1.7] mb-6" style={{ color: 'oklch(0.40 0.015 260)' }}>{algo.description}</p>

                      {/* Specs */}
                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {[
                          { label: 'Key Size', value: algo.keySize },
                          { label: 'Signature', value: algo.signatureSize },
                          { label: 'Speed', value: algo.speed },
                        ].map(spec => (
                          <div key={spec.label} className="p-3.5 rounded-xl" style={{ background: 'oklch(0.96 0.005 80)' }}>
                            <p className="text-[10px] font-medium uppercase tracking-[0.1em]" style={{ color: 'oklch(0.55 0.015 260)' }}>{spec.label}</p>
                            <p className="text-[12px] font-semibold mt-1.5" style={{ color: 'oklch(0.25 0.02 260)' }}>{spec.value}</p>
                          </div>
                        ))}
                      </div>

                      {/* Use cases */}
                      <div className="mb-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] mb-2.5" style={{ color: 'oklch(0.55 0.015 260)' }}>Use Cases</p>
                        <div className="flex flex-wrap gap-1.5">
                          {algo.useCases.map(uc => (
                            <span key={uc} className="text-[11px] font-medium px-2.5 py-1 rounded-lg" style={{ background: 'oklch(0.96 0.005 80)', color: 'oklch(0.40 0.015 260)' }}>{uc}</span>
                          ))}
                        </div>
                      </div>

                      {/* Pros/Cons */}
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] mb-2.5" style={{ color: 'oklch(0.65 0.18 145)' }}>Advantages</p>
                          {algo.advantages.map(a => (
                            <p key={a} className="text-[12px] pl-3 mb-1.5 leading-relaxed" style={{ color: 'oklch(0.40 0.015 260)', borderLeft: '2px solid oklch(0.65 0.18 145 / 0.3)' }}>{a}</p>
                          ))}
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] mb-2.5" style={{ color: 'oklch(0.72 0.16 50)' }}>Tradeoffs</p>
                          {algo.disadvantages.map(d => (
                            <p key={d} className="text-[12px] pl-3 mb-1.5 leading-relaxed" style={{ color: 'oklch(0.40 0.015 260)', borderLeft: '2px solid oklch(0.72 0.16 50 / 0.3)' }}>{d}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Size Comparison Table */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full" style={{ background: 'oklch(0.72 0.16 50)' }} />
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'oklch(0.50 0.015 260)' }}>Size Comparison (bytes)</span>
            </div>
            <div className="overflow-x-auto rounded-2xl" style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}>
              <table className="w-full text-[13px]">
                <thead>
                  <tr style={{ borderBottom: '1px solid oklch(0.92 0.005 80)' }}>
                    <th className="text-left py-4 px-5 font-semibold" style={{ color: 'oklch(0.45 0.015 260)' }}>Algorithm</th>
                    <th className="text-right py-4 px-5 font-semibold" style={{ color: 'oklch(0.45 0.015 260)' }}>Public Key</th>
                    <th className="text-right py-4 px-5 font-semibold" style={{ color: 'oklch(0.45 0.015 260)' }}>Private Key</th>
                    <th className="text-right py-4 px-5 font-semibold" style={{ color: 'oklch(0.45 0.015 260)' }}>Signature</th>
                    <th className="text-right py-4 px-5 font-semibold" style={{ color: 'oklch(0.45 0.015 260)' }}>Quantum-Safe</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={row.name} style={{ borderBottom: i < comparisonData.length - 1 ? '1px solid oklch(0.95 0.003 80)' : 'none' }}>
                      <td className="py-3.5 px-5 font-semibold" style={{ color: 'oklch(0.25 0.02 260)' }}>{row.name}</td>
                      <td className="py-3.5 px-5 text-right tabular-nums" style={{ color: 'oklch(0.45 0.015 260)' }}>{row.pubKey.toLocaleString()}</td>
                      <td className="py-3.5 px-5 text-right tabular-nums" style={{ color: 'oklch(0.45 0.015 260)' }}>{row.privKey.toLocaleString()}</td>
                      <td className="py-3.5 px-5 text-right tabular-nums" style={{ color: 'oklch(0.45 0.015 260)' }}>{row.sig || '—'}</td>
                      <td className="py-3.5 px-5 text-right">
                        <span className="text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-1 rounded-md" style={{
                          color: row.safe ? 'oklch(0.65 0.18 145)' : 'oklch(0.58 0.22 25)',
                          background: row.safe ? 'oklch(0.65 0.18 145 / 0.1)' : 'oklch(0.58 0.22 25 / 0.1)',
                        }}>
                          {row.safe ? 'Yes' : 'No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Insight */}
          <div className="p-7 rounded-2xl" style={{ background: 'oklch(0.18 0.02 260)' }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] mb-3" style={{ color: 'oklch(0.55 0.15 260)' }}>Key Insight</p>
            <h3 className="text-[18px] font-bold mb-3" style={{ fontFamily: '"Instrument Serif", serif', color: 'oklch(0.95 0 0)' }}>
              Hybrid Cryptography is the Transition Path
            </h3>
            <p className="text-[13px] leading-[1.7]" style={{ color: 'oklch(0.65 0.015 260)' }}>
              During the transition period, organizations are recommended to use hybrid approaches that combine classical algorithms (RSA, ECDSA) with post-quantum algorithms (ML-KEM, ML-DSA). This ensures security even if one algorithm is broken, while maintaining backward compatibility with existing systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
