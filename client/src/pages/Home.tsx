import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Zap, Key, BookOpen, Lock, Copy, Eye, EyeOff, RefreshCw, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { analyzePassword } from '@/lib/passwordAnalyzer';
import { generateMemorablePassword, calculateGeneratedPasswordEntropy } from '@/lib/passwordGenerator';
import { toast } from 'sonner';

export default function Home() {
  const [checkerPassword, setCheckerPassword] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showChecker, setShowChecker] = useState(false);
  const [showGenerated, setShowGenerated] = useState(false);
  const [checkerAnalysis, setCheckerAnalysis] = useState<any>(null);

  useEffect(() => {
    setGeneratedPassword(generateMemorablePassword());
  }, []);

  useEffect(() => {
    if (checkerPassword) {
      const analysis = analyzePassword(checkerPassword);
      setCheckerAnalysis(analysis);
    } else {
      setCheckerAnalysis(null);
    }
  }, [checkerPassword]);

  const handleGenerateNew = () => {
    const newPassword = generateMemorablePassword();
    setGeneratedPassword(newPassword);
    toast.success('New password generated!');
  };

  const handleCopyGenerated = () => {
    navigator.clipboard.writeText(generatedPassword);
    toast.success('Copied to clipboard!');
  };

  const getStrengthColor = (score: number) => {
    if (score >= 80) return '#3A86FF';
    if (score >= 60) return '#FFD60A';
    if (score >= 40) return '#FF8C42';
    return '#FF006E';
  };

  const getStrengthLabel = (score: number) => {
    if (score >= 80) return 'Very Strong';
    if (score >= 60) return 'Strong';
    if (score >= 40) return 'Moderate';
    return 'Weak';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-cyan-purple flex items-center justify-center">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Quantum Identity Vault</h1>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/vault" className="text-gray-600 hover:text-purple-600 font-medium transition">
              Vault
            </Link>
            <Link href="/simulator" className="text-gray-600 hover:text-purple-600 font-medium transition">
              <Zap className="w-5 h-5 inline mr-1" />
              Simulator
            </Link>
            <Link href="/learn" className="text-gray-600 hover:text-purple-600 font-medium transition">
              <BookOpen className="w-5 h-5 inline mr-1" />
              Learn
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Is your password ready for the <span className="bg-gradient-cyan-purple bg-clip-text text-transparent">quantum era?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Check your password privately in your browser and generate a stronger one. All analysis happens locally—your passwords never leave your device.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Password Quantum Readiness Scanner */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Password Quantum Readiness Scanner</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Enter your password</label>
                <div className="relative">
                  <input
                    type={showChecker ? 'text' : 'password'}
                    value={checkerPassword}
                    onChange={(e) => setCheckerPassword(e.target.value)}
                    placeholder="Type a password to analyze..."
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition"
                  />
                  <button
                    onClick={() => setShowChecker(!showChecker)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showChecker ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">🔒 Your password never leaves your browser. All analysis happens locally.</p>
              </div>

              {checkerAnalysis && (
                <div className="space-y-4 pt-4 border-t-2 border-gray-100">
                  {/* Strength Score */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">Strength Score</span>
                      <span className="text-2xl font-bold" style={{ color: getStrengthColor(checkerAnalysis.score) }}>
                        {checkerAnalysis.score}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${checkerAnalysis.score}%`,
                          backgroundColor: getStrengthColor(checkerAnalysis.score),
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-2" style={{ color: getStrengthColor(checkerAnalysis.score) }}>
                      {getStrengthLabel(checkerAnalysis.score)}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600">Entropy</p>
                      <p className="text-lg font-bold text-blue-600">{checkerAnalysis.entropy.toFixed(1)} bits</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600">Classical Crack Time</p>
                      <p className="text-lg font-bold text-green-600">{checkerAnalysis.classicalCrackTime}</p>
                    </div>
                  </div>

                  {/* Quantum Risk */}
                  <div className="bg-purple-50 rounded-lg p-3 border-l-4 border-purple-500">
                    <p className="text-xs text-gray-600 mb-1">Quantum Attack Time (Grover's Algorithm)</p>
                    <p className="text-lg font-bold text-purple-600">{checkerAnalysis.quantumCrackTime}</p>
                    <p className="text-xs text-gray-600 mt-1">⚠️ Quantum computers would be ~2^(entropy/2) times faster</p>
                  </div>

                  {/* Risk Factors */}
                  {checkerAnalysis.riskFactors.length > 0 && (
                    <div className="bg-red-50 rounded-lg p-3 border-l-4 border-red-500">
                      <p className="text-xs font-semibold text-red-700 mb-2">Risk Factors:</p>
                      <ul className="space-y-1">
                        {checkerAnalysis.riskFactors.map((factor: string, i: number) => (
                          <li key={i} className="text-xs text-red-600">• {factor}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendations */}
                  {checkerAnalysis.recommendations.length > 0 && (
                    <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-500">
                      <p className="text-xs font-semibold text-green-700 mb-2">Recommendations:</p>
                      <ul className="space-y-1">
                        {checkerAnalysis.recommendations.map((rec: string, i: number) => (
                          <li key={i} className="text-xs text-green-600">✓ {rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Password Generator */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                <Key className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Generated Memorable Password</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Password</label>
                <div className="relative">
                  <input
                    type={showGenerated ? 'text' : 'password'}
                    value={generatedPassword}
                    readOnly
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 bg-gray-50 font-mono text-center"
                  />
                  <button
                    onClick={() => setShowGenerated(!showGenerated)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showGenerated ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-3">
                  Click "Generate New Password" to create a strong, memorable passphrase using random words and numbers.
                </p>
                <Button
                  onClick={handleGenerateNew}
                  className="w-full bg-gradient-yellow-orange hover:opacity-90 text-gray-900 font-semibold py-3 rounded-lg transition"
                >
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Generate New Password
                </Button>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCopyGenerated}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>

              {generatedPassword && (
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Entropy</p>
                  <p className="text-lg font-bold text-blue-600">{calculateGeneratedPasswordEntropy(generatedPassword).toFixed(1)} bits</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Harvest Now, Decrypt Later Section */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl border-2 border-purple-300 p-8 mb-16">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Harvest Now, Decrypt Later</h3>
              <p className="text-gray-700 mb-3">
                Adversaries are collecting and storing encrypted data today, waiting for quantum computers to become powerful enough to decrypt it. This means your passwords and sensitive data could be at risk in the future, even if they're encrypted today.
              </p>
              <p className="text-gray-700 font-semibold">
                That's why quantum-resistant cryptography matters now. Start using strong passwords today to protect your future.
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Promise */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border-2 border-green-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h4 className="text-lg font-bold text-gray-900">Privacy Promise</h4>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Never stored:</strong> Your passwords are never saved or sent anywhere</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Zero server-side tracking:</strong> No data leaves your browser</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Breach checks private:</strong> HIBP k-anonymity API ensures your full password hash is never sent</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>History local only:</strong> All password audit history is stored in your browser's localStorage</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border-2 border-cyan-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-cyan-600" />
              <h4 className="text-lg font-bold text-gray-900">Why This Matters</h4>
            </div>
            <p className="text-gray-700 mb-4">
              Quantum computers will break today's encryption. NIST has finalized post-quantum cryptography standards (ML-KEM, ML-DSA, SLH-DSA) to protect against quantum attacks.
            </p>
            <p className="text-gray-700">
              This tool helps you understand password strength against both classical and quantum threats, so you can make informed decisions about your digital security.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/50 backdrop-blur-sm mt-24 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
          <p>Quantum Identity Vault • Built for the quantum era • All analysis happens locally in your browser</p>
        </div>
      </footer>
    </div>
  );
}
