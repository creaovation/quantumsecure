/**
 * Password Health Page
 * 
 * Design: Playful Modernism - Gamified security score with donut chart
 * Features: Overall health score, category breakdown (Safe/Weak/Compromised/Refused)
 */

import { useState, useEffect } from 'react';
import { Shield, ChevronLeft, AlertTriangle, CheckCircle, XCircle, AlertOctagon } from 'lucide-react';
import { Link } from 'wouter';
import { getPasswords, type SavedPassword } from '@/lib/passwordVault';
import { analyzePassword } from '@/lib/passwordAnalyzer';

interface HealthCategory {
  label: string;
  count: number;
  color: string;
  icon: typeof CheckCircle;
}

export default function PasswordHealth() {
  const [passwords, setPasswords] = useState<SavedPassword[]>([]);
  const [healthScore, setHealthScore] = useState(0);
  const [categories, setCategories] = useState<HealthCategory[]>([]);

  useEffect(() => {
    const allPasswords = getPasswords();
    setPasswords(allPasswords);

    // Analyze all passwords
    let safeCount = 0;
    let weakCount = 0;
    let compromisedCount = 0;
    let riskCount = 0;

    allPasswords.forEach(pwd => {
      const analysis = analyzePassword(pwd.password);
      if (analysis.score >= 80) safeCount++;
      else if (analysis.score >= 60) riskCount++;
      else if (analysis.score >= 40) weakCount++;
      else compromisedCount++;
    });

    const total = allPasswords.length || 1;
    const score = Math.round((safeCount / total) * 100);
    setHealthScore(score);

    setCategories([
      { label: 'Safe Password', count: safeCount, color: '#00B894', icon: CheckCircle },
      { label: 'Compromised Password', count: compromisedCount, color: '#E17055', icon: XCircle },
      { label: 'Risk Password', count: riskCount, color: '#FDCB6E', icon: AlertTriangle },
      { label: 'Refused Password', count: weakCount, color: '#D63031', icon: AlertOctagon },
    ]);
  }, []);

  // Calculate donut chart segments
  const total = passwords.length || 1;
  const segments = categories.map(cat => ({
    ...cat,
    percentage: (cat.count / total) * 100,
  }));

  // SVG donut chart
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-4 md:p-8">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Password Health</h1>
        </div>

        {/* Donut Chart */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-52 h-52">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
              {segments.map((segment, index) => {
                const dashLength = (segment.percentage / 100) * circumference;
                const dashOffset = -(cumulativeOffset / 100) * circumference;
                cumulativeOffset += segment.percentage;
                return (
                  <circle
                    key={index}
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="20"
                    strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                );
              })}
            </svg>
            {/* Center score */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-gray-900">{healthScore}</span>
              <span className="text-sm text-gray-500">Total score</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {categories.map((cat, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-xs text-gray-600">{cat.label.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Cards */}
        <div className="space-y-3">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${cat.color}20` }}
              >
                <cat.icon className="w-5 h-5" style={{ color: cat.color }} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{cat.label}</p>
                <p className="text-sm text-gray-500">{cat.count} found</p>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
