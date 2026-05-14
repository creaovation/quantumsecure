/**
 * Home Dashboard Page - Redesigned for Jobs to be Done
 * 
 * Design: Playful Modernism
 * Primary focus: Password Checker & Generator (the selling points)
 * Secondary: Vault access, Recently Used passwords
 */

import { useState, useEffect } from 'react';
import { Search, Bell, Shield, Key, CreditCard, Users, ChevronRight, Zap, BookOpen, Copy, RefreshCw } from 'lucide-react';
import { Link } from 'wouter';
import { getPasswords, initializeVault, type SavedPassword } from '@/lib/passwordVault';
import { analyzePassword, type PasswordAnalysis } from '@/lib/passwordAnalyzer';
import { generateMemorablePassword } from '@/lib/passwordGenerator';
import { toast } from 'sonner';

export default function Home() {
  const [passwords, setPasswords] = useState<SavedPassword[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Password Checker State
  const [checkerPassword, setCheckerPassword] = useState('');
  const [checkerAnalysis, setCheckerAnalysis] = useState<PasswordAnalysis | null>(null);
  const [showCheckerPassword, setShowCheckerPassword] = useState(false);
  
  // Password Generator State
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showGeneratedPassword, setShowGeneratedPassword] = useState(false);

  useEffect(() => {
    initializeVault();
    setPasswords(getPasswords());
    // Generate initial password
    setGeneratedPassword(generateMemorablePassword());
  }, []);

  // Analyze password as user types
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

  const filteredPasswords = searchQuery
    ? passwords.filter(p =>
        p.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : passwords.slice(0, 3); // Show only 3 recently used

  const getStrengthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-500';
    if (score >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  const getStrengthLabel = (score: number) => {
    if (score >= 80) return 'Strong';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Weak';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hello, Nicky</h1>
            <p className="text-sm text-gray-500">Keep your passwords safe and secure</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-10 h-10 rounded-full bg-[#6C5CE7] flex items-center justify-center text-white font-bold text-sm">
              N
            </div>
          </div>
        </div>

        {/* PRIMARY: Password Checker */}
        <div className="mb-8 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-[#6C5CE7]" />
            <h2 className="text-lg font-bold text-gray-900">Password Health</h2>
          </div>
          
          {/* Input */}
          <div className="relative mb-4">
            <input
              type={showCheckerPassword ? 'text' : 'password'}
              placeholder="Paste your password here"
              value={checkerPassword}
              onChange={(e) => setCheckerPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7]"
            />
            <button
              onClick={() => setShowCheckerPassword(!showCheckerPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showCheckerPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>

          {/* Analysis Results */}
          {checkerAnalysis && (
            <div className="space-y-4">
              {/* Score Circle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-24">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={checkerAnalysis.score >= 80 ? '#10b981' : checkerAnalysis.score >= 60 ? '#eab308' : checkerAnalysis.score >= 40 ? '#f97316' : '#ef4444'}
                        strokeWidth="8"
                        strokeDasharray={`${(checkerAnalysis.score / 100) * 282.7} 282.7`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getStrengthColor(checkerAnalysis.score)}`}>
                          {checkerAnalysis.score}
                        </div>
                        <div className="text-xs text-gray-500">Score</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className={`text-sm font-semibold ${getStrengthColor(checkerAnalysis.score)}`}>
                      {getStrengthLabel(checkerAnalysis.score)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Entropy: {checkerAnalysis.entropy.toFixed(1)} bits
                    </div>
                    <div className="text-xs text-gray-500">
                      Crack time: {checkerAnalysis.classicalCrackTime}
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              {checkerAnalysis.riskFactors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <div className="text-xs font-semibold text-red-700 mb-2">Risk Factors:</div>
                  <ul className="space-y-1">
                    {checkerAnalysis.riskFactors.map((factor: string, i: number) => (
                      <li key={i} className="text-xs text-red-600">• {factor}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations */}
              {checkerAnalysis.recommendations.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="text-xs font-semibold text-blue-700 mb-2">Recommendations:</div>
                  <ul className="space-y-1">
                    {checkerAnalysis.recommendations.map((rec, i) => (
                      <li key={i} className="text-xs text-blue-600">• {rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {!checkerPassword && (
            <div className="text-center py-8 text-gray-500">
              <Shield className="w-12 h-12 mx-auto mb-2 opacity-20" />
              <p className="text-sm">Enter a password to check its strength</p>
            </div>
          )}
        </div>

        {/* PRIMARY: Password Generator */}
        <div className="mb-8 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Key className="w-5 h-5 text-[#FDCB6E]" />
            <h2 className="text-lg font-bold text-gray-900">Password Generator</h2>
          </div>

          {/* Generated Password Display */}
          <div className="relative mb-4">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-sm text-gray-900 break-all">
              {showGeneratedPassword ? generatedPassword : '•'.repeat(generatedPassword.length)}
            </div>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
              <button
                onClick={() => setShowGeneratedPassword(!showGeneratedPassword)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showGeneratedPassword ? '👁️' : '👁️‍🗨️'}
              </button>
              <button
                onClick={handleCopyGenerated}
                className="text-gray-400 hover:text-gray-600"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerateNew}
            className="w-full bg-[#FDCB6E] hover:bg-[#f5c94d] text-gray-900 font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Generate New
          </button>
        </div>

        {/* SECONDARY: Recently Used Passwords */}
        {filteredPasswords.length > 0 && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900">Recently Used</h2>
              <Link href="/vault">
                <button className="text-sm text-[#6C5CE7] font-medium hover:underline">View All</button>
              </Link>
            </div>
            <div className="space-y-3">
              {filteredPasswords.map((password) => (
                <Link key={password.id} href={`/vault/${password.id}`}>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-[#6C5CE7] transition cursor-pointer flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                        {password.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{password.service}</div>
                        <div className="text-xs text-gray-500">{password.email}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Quick Access to Features */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/vault">
            <button className="bg-white border border-gray-200 rounded-xl p-4 hover:border-[#6C5CE7] transition text-center">
              <div className="w-8 h-8 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center mx-auto mb-2">
                <Shield className="w-4 h-4 text-[#6C5CE7]" />
              </div>
              <div className="text-sm font-semibold text-gray-900">Vault</div>
              <div className="text-xs text-gray-500">{passwords.length} saved</div>
            </button>
          </Link>
          
          <Link href="/health">
            <button className="bg-white border border-gray-200 rounded-xl p-4 hover:border-[#6C5CE7] transition text-center">
              <div className="w-8 h-8 rounded-lg bg-[#FDCB6E]/10 flex items-center justify-center mx-auto mb-2">
                <Zap className="w-4 h-4 text-[#FDCB6E]" />
              </div>
              <div className="text-sm font-semibold text-gray-900">Health</div>
              <div className="text-xs text-gray-500">Analyze all</div>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
