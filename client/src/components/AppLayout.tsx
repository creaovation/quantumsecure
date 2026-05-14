/**
 * App Layout Component
 * 
 * Design: Playful Modernism - Mobile-first with bottom navigation
 * Features: Bottom nav with FAB (Floating Action Button), responsive desktop sidebar
 */

import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, Shield, Plus, Key, User, BookOpen, Zap } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/vault', icon: Key, label: 'Vault' },
    { href: '/health', icon: Shield, label: 'Health' },
    { href: '/learn', icon: BookOpen, label: 'Learn' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar - hidden on mobile */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 flex-col p-6 z-40">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#6C5CE7]" />
            Quantum Vault
          </h1>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map(item => (
            <Link key={item.href} href={item.href}>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                location === item.href 
                  ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] font-semibold' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}>
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
            </Link>
          ))}
          <Link href="/generator">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              location === '/generator' 
                ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] font-semibold' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Plus className="w-5 h-5" />
              <span>Generator</span>
            </div>
          </Link>
          <Link href="/simulator">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              location === '/simulator' 
                ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] font-semibold' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Zap className="w-5 h-5" />
              <span>Simulator</span>
            </div>
          </Link>
        </nav>
        <div className="mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3 text-gray-600">
            <User className="w-5 h-5" />
            <span>Profile</span>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <main className="lg:ml-64 pb-24 lg:pb-8">
        {children}
      </main>

      {/* Mobile bottom navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 safe-area-bottom">
        <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto relative">
          {navItems.slice(0, 2).map(item => (
            <Link key={item.href} href={item.href}>
              <button className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                location === item.href 
                  ? 'text-[#6C5CE7]' 
                  : 'text-gray-400'
              }`}>
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            </Link>
          ))}

          {/* FAB - Floating Action Button */}
          <Link href="/generator">
            <button className="w-14 h-14 rounded-full bg-[#6C5CE7] text-white flex items-center justify-center shadow-lg shadow-[#6C5CE7]/30 -mt-6 hover:scale-105 active:scale-95 transition-transform">
              <Plus className="w-6 h-6" />
            </button>
          </Link>

          {navItems.slice(2).map(item => (
            <Link key={item.href} href={item.href}>
              <button className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                location === item.href 
                  ? 'text-[#6C5CE7]' 
                  : 'text-gray-400'
              }`}>
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
