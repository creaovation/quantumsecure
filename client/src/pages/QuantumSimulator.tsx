/**
 * Quantum Threat Simulator Page
 * 
 * Interactive tool for understanding password security against quantum computers.
 */

import { Zap, Shield, ChevronLeft } from 'lucide-react';
import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { QuantumThreatSimulator } from '@/components/QuantumThreatSimulator';

export default function QuantumSimulator() {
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
        <div className="w-full max-w-4xl mx-auto">
          {/* Back button */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Quantum Simulator</h1>
          </div>
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-[#6C5CE7]" />
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Quantum Threat Simulator
              </h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how long it would take classical and quantum computers to crack your password. Adjust quantum computer power and watch the timeline change.
            </p>
          </div>

          {/* Main Simulator */}
          <QuantumThreatSimulator />

          {/* Additional Context */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {/* Key Insights */}
            <Card className="bg-white border border-gray-200 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#6C5CE7]" />
                Key Insights
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">•</span>
                  <span>Quantum computers don't break passwords instantly—they just need fewer attempts.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">•</span>
                  <span>128+ bits of entropy remains secure even against quantum computers.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">•</span>
                  <span>Passwords collected today could be decrypted by future quantum computers.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">•</span>
                  <span>Post-quantum cryptography is designed to resist both classical and quantum attacks.</span>
                </li>
              </ul>
            </Card>

            {/* Recommendations */}
            <Card className="bg-white border border-gray-200 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#6C5CE7]" />
                Best Practices
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">✓</span>
                  <span>Use 128+ bits of entropy (16+ random characters or 4+ random words)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">✓</span>
                  <span>Use unique passwords for each account</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">✓</span>
                  <span>Enable multi-factor authentication (MFA)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#6C5CE7] flex-shrink-0">✓</span>
                  <span>Use password managers to generate and store strong passwords</span>
                </li>
              </ul>
            </Card>
          </div>

          {/* Timeline Explanation */}
          <Card className="bg-white border border-gray-200 p-6 rounded-xl mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Understanding the Timeline</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <p>
                The security timeline shows how password security evolves from 2024 to 2050 under different assumptions:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 border border-white/10">
                  <p className="font-semibold text-green-300 mb-2">Classical Computers</p>
                  <p>
                    Improve at ~2x every 2 years (Moore's Law). Your password becomes easier to crack over time, but the improvement is gradual.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-white/10">
                  <p className="font-semibold text-purple-300 mb-2">Quantum Computers</p>
                  <p>
                    Assumed to reach practical capability around 2035. Once available, they provide massive speedup for password cracking.
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                These are estimates based on current understanding. Actual timeline may vary based on technological breakthroughs or setbacks.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
