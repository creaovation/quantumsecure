/**
 * Home Dashboard Page
 * 
 * Design: Playful Modernism
 * - Greeting header with user avatar
 * - Search bar
 * - Manage Password categories (Social, Apps, Card)
 * - Recently Used passwords list
 * - Quick access to all features
 */

import { useState, useEffect } from 'react';
import { Search, Bell, Shield, Key, CreditCard, Users, ChevronRight, Zap, BookOpen } from 'lucide-react';
import { Link } from 'wouter';
import { getPasswords, initializeVault, type SavedPassword } from '@/lib/passwordVault';

export default function Home() {
  const [passwords, setPasswords] = useState<SavedPassword[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    initializeVault();
    setPasswords(getPasswords());
  }, []);

  const filteredPasswords = searchQuery
    ? passwords.filter(p =>
        p.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : passwords;

  const categories = [
    { label: 'Social', icon: Users, color: '#6C5CE7', bgColor: '#6C5CE7/10', count: passwords.filter(p => p.category === 'Social').length },
    { label: 'Apps', icon: Key, color: '#FDCB6E', bgColor: '#FDCB6E/10', count: passwords.filter(p => p.category === 'Design' || p.category === 'Generated').length },
    { label: 'Card', icon: CreditCard, color: '#00B894', bgColor: '#00B894/10', count: 0 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-4 md:p-8">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hello, Nicky</h1>
            <p className="text-sm text-gray-500">Keep your passwords safe</p>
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

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-12 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] shadow-sm"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#6C5CE7] flex items-center justify-center">
            <Search className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Manage Password */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Manage Password</h2>
            <Link href="/vault">
              <button className="text-sm text-[#6C5CE7] font-medium hover:underline">See All</button>
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.label}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${cat.color}15` }}
                >
                  <cat.icon className="w-6 h-6" style={{ color: cat.color }} />
                </div>
                <span className="text-xs font-semibold text-gray-700">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recently Used */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recently Used</h2>
            <Link href="/vault">
              <button className="text-sm text-[#6C5CE7] font-medium hover:underline">Show all</button>
            </Link>
          </div>
          <div className="space-y-3">
            {filteredPasswords.slice(0, 4).map((pwd) => (
              <Link key={pwd.id} href="/vault">
                <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-xl" style={{ backgroundColor: '#6C5CE7' + '15' }}>
                    {pwd.icon || '🔐'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">{pwd.service}</p>
                    <p className="text-xs text-gray-500 truncate">{pwd.email}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link href="/simulator">
            <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <Zap className="w-6 h-6 text-[#FDCB6E] mb-2" />
              <p className="text-sm font-semibold text-gray-900">Quantum Simulator</p>
              <p className="text-xs text-gray-500 mt-1">Test quantum threats</p>
            </div>
          </Link>
          <Link href="/learn">
            <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <BookOpen className="w-6 h-6 text-[#00B894] mb-2" />
              <p className="text-sm font-semibold text-gray-900">Learn PQC</p>
              <p className="text-xs text-gray-500 mt-1">Post-quantum crypto</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
