/**
 * Quantum Identity Vault - Home Page
 * 
 * Design: Cyberpunk-Minimalist Fusion
 * - Deep navy background with electric cyan accents
 * - Asymmetric split-screen layout
 * - Glassmorphism cards with backdrop blur
 * - Hexagonal progress indicators
 * - Premium, institutional feel
 */

import { useState, useEffect } from 'react';
import { Copy, RefreshCw, Lock, AlertTriangle, CheckCircle, Zap, Shield, History, BookOpen, Eye, EyeOff, Vault } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { PasswordInput } from '@/components/PasswordInput';
import { analyzePassword, getStrengthColor, getStrengthLabel } from '@/lib/passwordAnalyzer';
import { generateMemorablePassword, calculateGeneratedPasswordEntropy } from '@/lib/passwordGenerator';
import { checkBreachStatus } from '@/lib/breachDetector';
import { addToHistory } from '@/lib/passwordHistory';
import { PasswordHistory } from '@/components/PasswordHistory';
import type { PasswordAnalysis } from '@/lib/passwordAnalyzer';
import { toast } from 'sonner';

export default function Home() {
  const [password, setPassword] = useState('');
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showGeneratedPassword, setShowGeneratedPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [checkingBreach, setCheckingBreach] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyRefresh, setHistoryRefresh] = useState(0);

  // Analyze password on input and check for breaches
  useEffect(() => {
    if (password) {
      const result = analyzePassword(password);
      setAnalysis(result);
      
      // Check breach status asynchronously
      setCheckingBreach(true);
      checkBreachStatus(password)
        .then(breachResult => {
          setAnalysis(prev => prev ? {
            ...prev,
            isBreached: breachResult.isBreached,
            breachCount: breachResult.breachCount,
          } : null);
        })
        .catch(err => {
          console.error('Breach check failed:', err);
        })
        .finally(() => {
          setCheckingBreach(false);
        });
    } else {
      setAnalysis(null);
    }
  }, [password]);

  // Save to history when analysis is complete
  const handleSaveToHistory = () => {
    if (!analysis) return;
    
    addToHistory(
      analysis.score,
      analysis.strength,
      analysis.entropy,
      analysis.isBreached || false,
      analysis.breachCount || 0
    );
    
    setHistoryRefresh(prev => prev + 1);
    toast.success('Password analysis saved to history');
  };

  // Generate new memorable password
  const handleGeneratePassword = () => {
    const newPassword = generateMemorablePassword(4);
    setGeneratedPassword(newPassword);
    toast.success('New password generated!');
  };

  // Copy to clipboard
  const handleCopyPassword = async () => {
    try {
      await navigator.clipboard.writeText(generatedPassword);
      setCopied(true);
      toast.success('Password copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy password');
    }
  };

  const strengthColor = analysis ? getStrengthColor(analysis.strength) : '#64748b';
  const strengthLabel = analysis ? getStrengthLabel(analysis.strength) : 'Enter a password';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#0f1419] to-[#1a1f2e]">
      {/* Animated background lattice */}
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
        <div className="w-full max-w-6xl mx-auto">
          {/* Header with history toggle */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-center flex-1">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Lock className="w-8 h-8 text-cyan-400" />
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  Quantum Identity Vault
                </h1>
              </div>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Is your password ready for the quantum era? Check your password privately in your browser and generate a stronger one.
              </p>
            </div>
            <div className="flex gap-2 ml-4 flex-shrink-0 flex-wrap">
              <Link href="/manager">
                <Button
                  variant="outline"
                  className="border-green-400/50 text-green-300 hover:bg-green-400/10"
                >
                  <Vault className="w-4 h-4 mr-2" />
                  Manager
                </Button>
              </Link>
              <Link href="/simulator">
                <Button
                  variant="outline"
                  className="border-orange-400/50 text-orange-300 hover:bg-orange-400/10"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Simulator
                </Button>
              </Link>
              <Link href="/learn">
                <Button
                  variant="outline"
                  className="border-purple-400/50 text-purple-300 hover:bg-purple-400/10"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Learn PQC
                </Button>
              </Link>
              <Button
                onClick={() => setShowHistory(!showHistory)}
                variant="outline"
                className="border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/10"
              >
                <History className="w-4 h-4 mr-2" />
                {showHistory ? 'Hide' : 'History'}
              </Button>
            </div>
          </div>

          {/* History Section */}
          {showHistory && (
            <div className="mb-12">
              <PasswordHistory key={historyRefresh} onHistoryChange={() => setHistoryRefresh(prev => prev + 1)} />
            </div>
          )}

          {/* Main content grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left: Password Scanner */}
            <div className="space-y-6">
              <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl shadow-2xl">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  Password Quantum Readiness Scanner
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Enter your password
                    </label>
                    <PasswordInput
                      placeholder="Type a password to analyze..."
                      value={password}
                      onChange={(e) => setPassword(e)}
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      🔒 Your password never leaves your browser. All analysis happens locally.
                    </p>
                  </div>

                  {analysis && (
                    <div className="space-y-4 pt-4 border-t border-white/10">
                      {/* Strength Score */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-200">Strength Score</span>
                          <span className="text-2xl font-bold" style={{ color: strengthColor }}>
                            {analysis.score}
                          </span>
                        </div>
                        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${analysis.score}%`,
                              backgroundColor: strengthColor,
                              boxShadow: `0 0 10px ${strengthColor}`,
                            }}
                          />
                        </div>
                        <p className="text-sm font-semibold mt-2" style={{ color: strengthColor }}>
                          {strengthLabel}
                        </p>
                      </div>

                      {/* Entropy */}
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <p className="text-xs text-gray-400 mb-1">Entropy</p>
                        <p className="text-lg font-mono font-semibold text-cyan-300">
                          {analysis.entropy.toFixed(1)} bits
                        </p>
                      </div>

                      {/* Crack times */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <p className="text-xs text-gray-400 mb-1">Classical Crack</p>
                          <p className="text-sm font-mono text-green-300 font-semibold">
                            {analysis.classicalCrackTime}
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <p className="text-xs text-gray-400 mb-1">Quantum Crack</p>
                          <p className="text-sm font-mono text-purple-300 font-semibold">
                            {analysis.quantumCrackTime}
                          </p>
                        </div>
                      </div>

                      {/* Breach detection */}
                      {analysis.isBreached !== undefined && (
                        <div className={`rounded-lg p-3 border ${analysis.isBreached ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
                          <p className={`text-xs font-semibold mb-2 flex items-center gap-1 ${analysis.isBreached ? 'text-red-300' : 'text-green-300'}`}>
                            <Shield className="w-4 h-4" />
                            {analysis.isBreached ? 'Found in Breaches' : 'Not in Known Breaches'}
                          </p>
                          <p className={`text-xs ${analysis.isBreached ? 'text-red-200' : 'text-green-200'}`}>
                            {analysis.isBreached 
                              ? `This password has been found in ${analysis.breachCount} known data breaches. You should change it immediately if you've used it anywhere.`
                              : 'This password does not appear in known data breaches (checked against 600M+ breached passwords).'}
                          </p>
                        </div>
                      )}
                      {checkingBreach && (
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                          <p className="text-xs text-blue-300 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse"></div>
                            Checking breach database...
                          </p>
                        </div>
                      )}

                      {/* Risk factors */}
                      {analysis.riskFactors.length > 0 && (
                        <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3">
                          <p className="text-xs font-semibold text-orange-300 mb-2 flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4" />
                            Risk Factors
                          </p>
                          <ul className="text-xs text-orange-200 space-y-1">
                            {analysis.riskFactors.map((factor: string) => (
                              <li key={factor}>• {factor.replace(/_/g, ' ')}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Explanation */}
                      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3">
                        <p className="text-xs text-cyan-200">{analysis.explanation}</p>
                      </div>

                      {/* Recommendations */}
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <p className="text-xs font-semibold text-gray-300 mb-2">Recommendations</p>
                        <ul className="text-xs text-gray-300 space-y-1">
                          {analysis.recommendations.slice(0, 3).map((rec: string, idx: number) => (
                            <li key={idx}>• {rec}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Save to history button */}
                      <Button
                        onClick={handleSaveToHistory}
                        className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-semibold py-2 rounded-lg transition-all duration-200"
                      >
                        <History className="w-4 h-4 mr-2" />
                        Save to History
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Right: Generated Password */}
            <div className="space-y-6">
              <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl shadow-2xl">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-400" />
                  Generated Memorable Password
                </h2>

                <div className="space-y-4">
                  <Button
                    onClick={handleGeneratePassword}
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Generate New Password
                  </Button>

                  {generatedPassword && (
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      {/* Generated password display with toggle */}
                      <div className="relative">
                        <div className="bg-white/5 rounded-lg p-4 border border-cyan-400/30 font-mono text-lg font-bold text-cyan-300 break-all">
                          {showGeneratedPassword ? generatedPassword : '•'.repeat(generatedPassword.length)}
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowGeneratedPassword(!showGeneratedPassword)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-white/10 text-gray-400 hover:text-cyan-300"
                        >
                          {showGeneratedPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </Button>
                      </div>

                      {/* Copy button */}
                      <Button
                        onClick={handleCopyPassword}
                        variant="outline"
                        className="w-full border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/10"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        {copied ? 'Copied!' : 'Copy to Clipboard'}
                      </Button>

                      {/* Password stats */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <p className="text-xs text-gray-400 mb-1">Length</p>
                          <p className="text-lg font-mono text-cyan-300 font-semibold">
                            {generatedPassword.length}
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <p className="text-xs text-gray-400 mb-1">Entropy</p>
                          <p className="text-lg font-mono text-cyan-300 font-semibold">
                            {calculateGeneratedPasswordEntropy(generatedPassword).toFixed(1)} bits
                          </p>
                        </div>
                      </div>

                      {/* Why memorable */}
                      <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3">
                        <p className="text-xs font-semibold text-purple-300 mb-2">Why This Password?</p>
                        <p className="text-xs text-purple-200">
                          This password uses random dictionary words with separators, numbers, and symbols. It's memorable yet extremely difficult to crack with classical or quantum computers.
                        </p>
                      </div>
                    </div>
                  )}

                  {!generatedPassword && (
                    <div className="text-center py-8 text-gray-400">
                      <p className="text-sm">Click "Generate New Password" to create a strong, memorable password</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </div>

          {/* Information sections */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* What Your Score Means */}
            <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-white mb-4">What Your Score Means</h3>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-red-300">0-20: Very Weak</p>
                    <p className="text-gray-300">Extremely vulnerable to brute-force attacks</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-orange-500 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-orange-300">20-40: Weak</p>
                    <p className="text-gray-300">Vulnerable to modern attacks</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-yellow-300">40-60: Moderate</p>
                    <p className="text-gray-300">Basic protection, but vulnerable to quantum attacks</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-green-300">60-80: Strong</p>
                    <p className="text-gray-300">Resistant to classical attacks</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-cyan-300">80-100: Very Strong</p>
                    <p className="text-gray-300">Excellent protection against both classical and quantum attacks</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Why Quantum Changes Security */}
            <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Why Quantum Changes Security</h3>
              <div className="space-y-3 text-sm text-gray-300">
                <p>
                  Quantum computers use <span className="text-cyan-300 font-semibold">Grover's algorithm</span> to accelerate brute-force attacks, effectively halving password entropy.
                </p>
                <p>
                  A password with 128 bits of entropy becomes equivalent to 64 bits against quantum computers—still strong, but no longer impenetrable.
                </p>
                <p>
                  <span className="text-purple-300 font-semibold">Post-quantum cryptography</span> (like NIST's ML-KEM and ML-DSA) uses lattice-based math that resists both classical and quantum attacks.
                </p>
              </div>
            </Card>
          </div>

          {/* Harvest Now, Decrypt Later */}
          <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl mb-12">
            <h3 className="text-lg font-semibold text-white mb-4">Harvest Now, Decrypt Later</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-cyan-400 mb-2">1</div>
                <p className="font-semibold text-white mb-2">Attackers Collect</p>
                <p className="text-sm text-gray-300">Adversaries intercept and store encrypted data today, even though they can't decrypt it yet.</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">2</div>
                <p className="font-semibold text-white mb-2">Quantum Arrives</p>
                <p className="text-sm text-gray-300">In 10-20 years, quantum computers may become powerful enough to break current encryption.</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-400 mb-2">3</div>
                <p className="font-semibold text-white mb-2">Decrypt Later</p>
                <p className="text-sm text-gray-300">Attackers use quantum computers to decrypt the stored data, exposing decades-old secrets.</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-6 border-t border-white/10 pt-6">
              <span className="text-cyan-300 font-semibold">This is why we need quantum-resistant passwords and cryptography now.</span> The time to act is today, before quantum computers become a reality.
            </p>
          </Card>

          {/* Privacy Promise */}
          <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4">🔒 Privacy Promise</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-300">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-white">Never stored</span> — Your password is never saved</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-white">Never sent</span> — No data leaves your browser</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-white">Never logged</span> — Zero server-side tracking</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-white">Fully local</span> — All analysis happens in your browser</p>
              </div>
              <div className="flex gap-3 md:col-span-2">
                <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-white">Breach checks private</span> — HIBP k-anonymity API means your full password hash is never sent</p>
              </div>
              <div className="flex gap-3 md:col-span-2">
                <History className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold text-white">History local only</span> — All password audit history is stored in your browser's localStorage, never sent anywhere</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
