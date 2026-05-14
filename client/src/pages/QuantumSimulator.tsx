import { useState } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, Zap } from 'lucide-react';
import { PasswordInput } from '@/components/PasswordInput';
import { analyzePassword } from '@/lib/passwordAnalyzer';

export default function QuantumSimulator() {
  const [password, setPassword] = useState('');
  const [quantumPower, setQuantumPower] = useState(100);
  const [analysis, setAnalysis] = useState<any>(null);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pwd = e.target.value;
    setPassword(pwd);
    if (pwd) {
      const result = analyzePassword(pwd);
      setAnalysis(result);
    } else {
      setAnalysis(null);
    }
  };

  const calculateClassicalTime = (entropy: number) => {
    const exponent = entropy - 1;
    const guessesPerSecond = 1e12;
    const totalGuesses = Math.pow(2, exponent);
    const seconds = totalGuesses / guessesPerSecond;

    if (seconds < 1) return '< 1 second';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    return `${Math.round(seconds / 31536000)} years`;
  };

  const calculateQuantumTime = (entropy: number, powerMultiplier: number) => {
    const effectiveEntropy = entropy - 1;
    const quantumExponent = effectiveEntropy / 2;
    const guessesPerSecond = 1e12 * powerMultiplier;
    const totalGuesses = Math.pow(2, quantumExponent);
    const seconds = totalGuesses / guessesPerSecond;

    if (seconds < 0.001) return 'Instantly';
    if (seconds < 1) return `${(seconds * 1000).toFixed(0)} ms`;
    if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    return `${Math.round(seconds / 31536000)} years`;
  };

  const speedupFactor = analysis ? Math.pow(2, (analysis.entropy - 1) / 2) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/" className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-cyan-purple flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Quantum Threat Simulator</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            See how long it would take to crack your password
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Adjust quantum computer power and watch the timeline change. Understand the difference between classical and quantum attacks.
          </p>
        </div>

        {/* Test Section */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center">
              <Zap className="w-6 h-6 text-cyan-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Test Your Password</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Enter a password to analyze</label>
              <PasswordInput
                value={password}
                onChange={(value) => handlePasswordChange({ target: { value } } as any)}
                placeholder="Type a password to analyze..."
              />
            </div>

            {analysis && (
              <>
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-sm text-gray-600 mb-1">Entropy</p>
                  <p className="text-2xl font-bold text-blue-600">{analysis.entropy.toFixed(1)} bits</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Quantum Computer Power: <span className="text-purple-600">{quantumPower}x</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="1000"
                    value={quantumPower}
                    onChange={(e) => setQuantumPower(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                  />
                  <p className="text-xs text-gray-600 mt-2">Adjust the quantum computer's computational power relative to classical computers</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Comparison */}
        {analysis && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Classical Computer */}
            <div className="bg-white rounded-2xl border-2 border-green-200 p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <span className="text-xl">💻</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Classical Computer</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Cracking Time</p>
                  <p className="text-4xl font-bold text-green-600">{calculateClassicalTime(analysis.entropy)}</p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Threat Level</p>
                  <p className="text-lg font-bold text-green-600">Centuries+</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Assumptions</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 1 trillion guesses/second</li>
                    <li>• Average case (half keyspace)</li>
                    <li>• No optimization</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quantum Computer */}
            <div className="bg-white rounded-2xl border-2 border-purple-200 p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <span className="text-xl">⚛️</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Quantum Computer</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Cracking Time</p>
                  <p className="text-4xl font-bold text-purple-600">{calculateQuantumTime(analysis.entropy, quantumPower)}</p>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Threat Level</p>
                  <p className="text-lg font-bold text-red-600">Instant</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Speedup Factor</p>
                  <p className="text-lg font-bold text-purple-600">{speedupFactor.toExponential(2)}x faster</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security Timeline */}
        {analysis && (
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl border-2 border-purple-300 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">2024-2050 Security Timeline</h3>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg bg-green-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  2024
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Today</p>
                  <p className="text-gray-700">Your password is safe from classical computers. But adversaries are collecting encrypted data now.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg bg-yellow-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  2030s
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Quantum Threat Emerging</p>
                  <p className="text-gray-700">Early quantum computers may break some encryption. NIST post-quantum standards become critical.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg bg-red-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  2040s
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Quantum Advantage</p>
                  <p className="text-gray-700">Powerful quantum computers could decrypt data encrypted today. "Harvest Now, Decrypt Later" attacks become real.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  2050+
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Post-Quantum Era</p>
                  <p className="text-gray-700">Organizations using post-quantum cryptography are secure. Legacy systems remain vulnerable.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
