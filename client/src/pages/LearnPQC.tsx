/**
 * Learn Post-Quantum Cryptography
 * 
 * Interactive educational section explaining NIST's finalized post-quantum
 * cryptography algorithms with visual comparisons to classical RSA.
 */

import { useState } from 'react';
import { ChevronDown, ChevronUp, ChevronLeft, Zap, Shield, Lock, TrendingDown, TrendingUp } from 'lucide-react';
import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AlgorithmDetail {
  name: string;
  category: 'encryption' | 'signature' | 'signature_stateless';
  nistName: string;
  fullName: string;
  description: string;
  keySize: string;
  signatureSize: string;
  speed: string;
  security: string;
  useCases: string[];
  advantages: string[];
  disadvantages: string[];
}

const algorithms: AlgorithmDetail[] = [
  {
    name: 'ML-KEM',
    category: 'encryption',
    nistName: 'FIPS 203',
    fullName: 'Module-Lattice-Based Key-Encapsulation Mechanism',
    description: 'A key encapsulation mechanism (KEM) for establishing shared secrets between parties. Replaces RSA and Elliptic Curve Diffie-Hellman for key exchange.',
    keySize: '768 bytes (public), 2400 bytes (private)',
    signatureSize: 'N/A (KEM)',
    speed: 'Fast (~1-2ms)',
    security: '256-bit post-quantum security',
    useCases: [
      'TLS/SSL handshakes',
      'VPN key exchange',
      'Secure messaging',
      'Hybrid encryption systems',
    ],
    advantages: [
      'Quantum-resistant based on lattice problems',
      'Relatively small key sizes compared to other PQC',
      'Fast key generation and encapsulation',
      'Well-studied mathematical foundation',
    ],
    disadvantages: [
      'Larger keys than classical RSA',
      'Relatively new (standardized 2024)',
      'Requires careful implementation',
    ],
  },
  {
    name: 'ML-DSA',
    category: 'signature',
    nistName: 'FIPS 204',
    fullName: 'Module-Lattice-Based Digital Signature Algorithm',
    description: 'A digital signature algorithm for authentication and non-repudiation. Replaces RSA signatures and ECDSA for signing documents and messages.',
    keySize: '1312 bytes (public), 2560 bytes (private)',
    signatureSize: '2420 bytes',
    speed: 'Moderate (~5-10ms)',
    security: '256-bit post-quantum security',
    useCases: [
      'Code signing',
      'Certificate authorities',
      'Document authentication',
      'Blockchain transactions',
    ],
    advantages: [
      'Deterministic signatures (no randomness needed)',
      'Strong security guarantees',
      'Suitable for long-term archival',
      'Lattice-based resistance to quantum attacks',
    ],
    disadvantages: [
      'Larger signatures than RSA-2048',
      'Slower than RSA for verification',
      'Requires more computational resources',
    ],
  },
  {
    name: 'SLH-DSA',
    category: 'signature_stateless',
    nistName: 'FIPS 205',
    fullName: 'Stateless Hash-Based Digital Signature Algorithm',
    description: 'A stateless hash-based signature algorithm providing the highest security guarantees. Uses only cryptographic hash functions, making it extremely conservative.',
    keySize: '32 bytes (public), 64 bytes (private)',
    signatureSize: '2144 bytes (SHA-256)',
    speed: 'Slow (~100-200ms)',
    security: '256-bit security (hash-based)',
    useCases: [
      'High-security applications',
      'Government/military use',
      'Long-term archival',
      'Post-quantum certificate authorities',
    ],
    advantages: [
      'Provably secure (only depends on hash functions)',
      'Smallest private key size',
      'Highest security confidence',
      'No new mathematical assumptions',
    ],
    disadvantages: [
      'Largest signatures (2144 bytes)',
      'Slowest signature generation',
      'Not practical for high-volume signing',
      'Requires careful random number generation',
    ],
  },
];

const comparisonData = [
  {
    algorithm: 'RSA-2048',
    publicKey: 294,
    privateKey: 1704,
    signature: 256,
    quantumSafe: false,
  },
  {
    algorithm: 'ECDSA-256',
    publicKey: 65,
    privateKey: 32,
    signature: 64,
    quantumSafe: false,
  },
  {
    algorithm: 'ML-KEM-768',
    publicKey: 1184,
    privateKey: 2400,
    signature: 0,
    quantumSafe: true,
  },
  {
    algorithm: 'ML-DSA-65',
    publicKey: 1312,
    privateKey: 2560,
    signature: 2420,
    quantumSafe: true,
  },
  {
    algorithm: 'SLH-DSA-SHA256',
    publicKey: 32,
    privateKey: 64,
    signature: 2144,
    quantumSafe: true,
  },
];

const securityTimeline = [
  { year: 2024, rsa: 100, mlkem: 100, mlkemQuantum: 0 },
  { year: 2030, rsa: 100, mlkem: 100, mlkemQuantum: 0 },
  { year: 2040, rsa: 0, mlkem: 100, mlkemQuantum: 100 },
  { year: 2050, rsa: 0, mlkem: 100, mlkemQuantum: 100 },
];

export default function LearnPQC() {
  const [expandedAlgo, setExpandedAlgo] = useState<string | null>('ML-KEM');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'encryption' | 'signature' | 'signature_stateless'>('all');

  const filteredAlgorithms = selectedCategory === 'all' 
    ? algorithms 
    : algorithms.filter(algo => algo.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Background lattice */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="lattice" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 0 0 L 100 100 M 100 0 L 0 100" stroke="#00d9ff" strokeWidth="1" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#lattice)" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col p-4 md:p-8">
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Learn Post-Quantum Crypto</h1>
          </div>
        </div>
        <div className="w-full max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-[#6C5CE7]" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Post-Quantum Cryptography
              </h1>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Understand NIST's finalized post-quantum cryptography algorithms and how they protect against quantum computers. Learn the difference between ML-KEM, ML-DSA, and SLH-DSA.
            </p>
          </div>

          {/* Introduction */}
          <Card className="bg-white border border-gray-200 p-8 rounded-xl shadow-2xl mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#6C5CE7]" />
              Why Post-Quantum Cryptography?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-[#6C5CE7] mb-3">The Quantum Threat</h3>
                <p className="text-gray-600 mb-4">
                  Quantum computers can break RSA and ECDSA encryption by solving the integer factorization and discrete logarithm problems in polynomial time using Shor's algorithm.
                </p>
                <p className="text-gray-600">
                  A 2048-bit RSA key that would take classical computers billions of years to break could be compromised by a sufficiently powerful quantum computer in hours.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#6C5CE7] mb-3">The PQC Solution</h3>
                <p className="text-gray-600 mb-4">
                  Post-quantum cryptography algorithms are based on mathematical problems that are believed to be hard for both classical and quantum computers to solve.
                </p>
                <p className="text-gray-600">
                  NIST standardized three families: lattice-based (ML-KEM, ML-DSA) and hash-based (SLH-DSA) algorithms in 2024.
                </p>
              </div>
            </div>
          </Card>

          {/* Security Timeline */}
          <Card className="bg-white border border-gray-200 p-8 rounded-xl shadow-2xl mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Security Timeline</h2>
            <p className="text-gray-600 mb-6">
              RSA security is expected to degrade as quantum computers advance. Post-quantum algorithms remain secure.
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={securityTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="year" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" label={{ value: 'Security Level (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid rgba(255,255,255,0.2)' }}
                  labelStyle={{ color: '#e5e7eb' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="rsa" 
                  stroke="#ff3b30" 
                  name="RSA-2048 (Classical)"
                  strokeWidth={2}
                  dot={{ fill: '#ff3b30' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="mlkem" 
                  stroke="#00d9ff" 
                  name="ML-KEM (Classical)"
                  strokeWidth={2}
                  dot={{ fill: '#00d9ff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="mlkemQuantum" 
                  stroke="#7c3aed" 
                  name="ML-KEM (vs Quantum)"
                  strokeWidth={2}
                  dot={{ fill: '#7c3aed' }}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Algorithm Comparison */}
          <Card className="bg-white border border-gray-200 p-8 rounded-xl shadow-2xl mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Size Comparison</h2>
            <p className="text-gray-600 mb-6">
              Post-quantum algorithms require larger keys than classical cryptography, but offer quantum resistance.
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="algorithm" stroke="#9ca3af" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#9ca3af" label={{ value: 'Size (bytes)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid rgba(255,255,255,0.2)' }}
                  labelStyle={{ color: '#e5e7eb' }}
                />
                <Legend />
                <Bar dataKey="publicKey" fill="#00d9ff" name="Public Key" />
                <Bar dataKey="privateKey" fill="#7c3aed" name="Private Key" />
                <Bar dataKey="signature" fill="#ff9500" name="Signature" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Algorithm Details */}
          <div className="mb-12">
            <div className="flex gap-3 mb-6 flex-wrap">
              <Button
                onClick={() => setSelectedCategory('all')}
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                className={selectedCategory === 'all' ? 'bg-cyan-500 hover:bg-cyan-600' : 'border-cyan-400/50 text-[#6C5CE7]'}
              >
                All Algorithms
              </Button>
              <Button
                onClick={() => setSelectedCategory('encryption')}
                variant={selectedCategory === 'encryption' ? 'default' : 'outline'}
                className={selectedCategory === 'encryption' ? 'bg-cyan-500 hover:bg-cyan-600' : 'border-cyan-400/50 text-[#6C5CE7]'}
              >
                Key Encapsulation (KEM)
              </Button>
              <Button
                onClick={() => setSelectedCategory('signature')}
                variant={selectedCategory === 'signature' ? 'default' : 'outline'}
                className={selectedCategory === 'signature' ? 'bg-cyan-500 hover:bg-cyan-600' : 'border-cyan-400/50 text-[#6C5CE7]'}
              >
                Digital Signatures
              </Button>
              <Button
                onClick={() => setSelectedCategory('signature_stateless')}
                variant={selectedCategory === 'signature_stateless' ? 'default' : 'outline'}
                className={selectedCategory === 'signature_stateless' ? 'bg-cyan-500 hover:bg-cyan-600' : 'border-cyan-400/50 text-[#6C5CE7]'}
              >
                Hash-Based Signatures
              </Button>
            </div>

            <div className="space-y-4">
              {filteredAlgorithms.map((algo) => (
                <Card
                  key={algo.name}
                  className="bg-white border border-gray-200 p-6 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedAlgo(expandedAlgo === algo.name ? null : algo.name)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-[#6C5CE7]">{algo.name}</h3>
                        <span className="text-xs px-2 py-1 bg-purple-500/20 text-[#6C5CE7] rounded border border-purple-500/30">
                          {algo.nistName}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{algo.fullName}</p>
                      <p className="text-sm text-gray-500">{algo.description}</p>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {expandedAlgo === algo.name ? (
                        <ChevronUp className="w-6 h-6 text-[#6C5CE7]" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-gray-500" />
                      )}
                    </div>
                  </div>

                  {/* Expanded details */}
                  {expandedAlgo === algo.name && (
                    <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
                      {/* Key specs */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Public Key Size</p>
                          <p className="text-lg font-mono font-semibold text-[#6C5CE7]">{algo.keySize.split(',')[0]}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Speed</p>
                          <p className="text-lg font-semibold text-green-300">{algo.speed}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Security Level</p>
                          <p className="text-lg font-semibold text-[#6C5CE7]">{algo.security}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Signature Size</p>
                          <p className="text-lg font-mono font-semibold text-orange-300">{algo.signatureSize}</p>
                        </div>
                      </div>

                      {/* Use cases */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Lock className="w-4 h-4 text-[#6C5CE7]" />
                          Use Cases
                        </h4>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {algo.useCases.map((useCase) => (
                            <li key={useCase} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="text-[#6C5CE7] mt-1">•</span>
                              {useCase}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Advantages and disadvantages */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-green-300 mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Advantages
                          </h4>
                          <ul className="space-y-2">
                            {algo.advantages.map((adv) => (
                              <li key={adv} className="text-sm text-gray-600 flex items-start gap-2">
                                <span className="text-green-400 mt-1">✓</span>
                                {adv}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-orange-300 mb-3 flex items-center gap-2">
                            <TrendingDown className="w-4 h-4" />
                            Disadvantages
                          </h4>
                          <ul className="space-y-2">
                            {algo.disadvantages.map((dis) => (
                              <li key={dis} className="text-sm text-gray-600 flex items-start gap-2">
                                <span className="text-orange-400 mt-1">✗</span>
                                {dis}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Hybrid Approach */}
          <Card className="bg-white border border-gray-200 p-8 rounded-xl shadow-2xl mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Hybrid Cryptography Approach</h2>
            <div className="space-y-6">
              <p className="text-gray-600">
                During the transition period, many systems use <span className="text-[#6C5CE7] font-semibold">hybrid cryptography</span>—combining classical and post-quantum algorithms to ensure security regardless of which algorithm might be broken first.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Classical (RSA/ECDSA)</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Proven, widely deployed, but vulnerable to future quantum computers.
                  </p>
                  <p className="text-xs text-gray-500">Current standard</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Post-Quantum (ML-KEM/ML-DSA)</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Quantum-resistant, newly standardized, still being deployed.
                  </p>
                  <p className="text-xs text-gray-500">Future standard</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Hybrid Approach</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Use both simultaneously for maximum security during transition.
                  </p>
                  <p className="text-xs text-gray-500">Best practice now</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Implementation Guide */}
          <Card className="bg-white border border-gray-200 p-8 rounded-xl shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Implementation Roadmap</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center">
                  <span className="text-[#6C5CE7] font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">2024-2025: Hybrid Deployment</h3>
                  <p className="text-gray-600 text-sm">
                    Organizations begin deploying ML-KEM and ML-DSA alongside RSA/ECDSA in hybrid configurations.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500 flex items-center justify-center">
                  <span className="text-[#6C5CE7] font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">2025-2030: Transition Period</h3>
                  <p className="text-gray-600 text-sm">
                    Post-quantum algorithms become mainstream. Legacy systems begin migration. Harvest Now, Decrypt Later attacks become a concern.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
                  <span className="text-green-300 font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">2030+: Post-Quantum Era</h3>
                  <p className="text-gray-600 text-sm">
                    Post-quantum cryptography becomes the standard. Classical algorithms deprecated for sensitive applications.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
