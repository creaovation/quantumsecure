/**
 * Password Vault
 * 
 * Design: Editorial warmth, Instrument Serif headings, warm cream bg.
 * Colored category pills, strength badges on each entry.
 */

import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Plus, Search, Eye, EyeOff, Copy, Trash2, X } from 'lucide-react';
import { getPasswords, addPassword, deletePassword, initializeVault, type SavedPassword } from '@/lib/passwordVault';
import { analyzePassword } from '@/lib/passwordAnalyzer';
import { toast } from 'sonner';

const CATEGORIES = [
  { id: 'all', label: 'All', color: 'oklch(0.55 0.15 260)' },
  { id: 'Social', label: 'Social', color: 'oklch(0.55 0.15 260)' },
  { id: 'Finance', label: 'Finance', color: 'oklch(0.65 0.18 145)' },
  { id: 'Work', label: 'Work', color: 'oklch(0.72 0.16 50)' },
  { id: 'Design', label: 'Design', color: 'oklch(0.58 0.22 25)' },
];

export default function PasswordManager() {
  const [passwords, setPasswords] = useState<SavedPassword[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<SavedPassword | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newEntry, setNewEntry] = useState({ service: '', email: '', password: '', website: '', category: 'Social' });

  useEffect(() => {
    initializeVault();
    setPasswords(getPasswords());
  }, []);

  const filtered = passwords.filter(entry => {
    const matchSearch = entry.service.toLowerCase().includes(search.toLowerCase()) ||
      entry.email.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || entry.category === category;
    return matchSearch && matchCategory;
  });

  const getStrengthBadge = (pw: string) => {
    const a = analyzePassword(pw);
    if (a.score >= 80) return { label: 'Strong', color: 'oklch(0.65 0.18 145)' };
    if (a.score >= 60) return { label: 'Good', color: 'oklch(0.55 0.15 260)' };
    if (a.score >= 40) return { label: 'Fair', color: 'oklch(0.72 0.16 50)' };
    return { label: 'Weak', color: 'oklch(0.58 0.22 25)' };
  };

  const handleAdd = () => {
    if (!newEntry.service || !newEntry.password) {
      toast.error('Service name and password are required');
      return;
    }
    addPassword({ service: newEntry.service, email: newEntry.email, password: newEntry.password, website: newEntry.website, category: newEntry.category });
    setPasswords(getPasswords());
    setNewEntry({ service: '', email: '', password: '', website: '', category: 'Social' });
    setShowAdd(false);
    toast.success('Password saved');
  };

  const handleDelete = (id: string) => {
    deletePassword(id);
    setPasswords(getPasswords());
    setSelected(null);
    toast.success('Removed');
  };

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.003 80)' }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'oklch(0.985 0.003 80 / 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid oklch(0.92 0.005 80)' }}>
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="transition-colors" style={{ color: 'oklch(0.55 0.015 260)' }}>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-[14px] font-semibold tracking-tight" style={{ color: 'oklch(0.18 0.02 260)' }}>Password Vault</span>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-1.5 h-9 px-4 text-[12px] font-semibold rounded-lg transition-all active:scale-[0.97]"
            style={{ background: 'oklch(0.55 0.15 260)', color: 'oklch(0.98 0 0)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </nav>

      <div className="pt-28 pb-20 px-6">
        <div className="max-w-[800px] mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h1 className="leading-[1.05] tracking-tight" style={{ fontFamily: '"Instrument Serif", Georgia, serif', color: 'oklch(0.15 0.02 260)', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
              Your <em style={{ fontStyle: 'italic', color: 'oklch(0.55 0.15 260)' }}>saved</em> passwords
            </h1>
            <p className="mt-2 text-[14px]" style={{ color: 'oklch(0.50 0.015 260)' }}>
              {passwords.length} passwords stored locally in your browser.
            </p>
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'oklch(0.55 0.015 260)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search passwords..."
              className="w-full h-12 pl-11 pr-4 text-[14px] rounded-xl transition-all focus:outline-none"
              style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.90 0.005 80)', color: 'oklch(0.18 0.02 260)' }}
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className="h-8 px-3.5 text-[12px] font-semibold rounded-lg transition-all active:scale-[0.97]"
                style={{
                  background: category === cat.id ? cat.color : 'oklch(1 0 0)',
                  color: category === cat.id ? 'oklch(0.98 0 0)' : 'oklch(0.45 0.015 260)',
                  border: category === cat.id ? 'none' : '1px solid oklch(0.90 0.005 80)',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="space-y-2">
            {filtered.map(entry => {
              const badge = getStrengthBadge(entry.password);
              return (
                <button
                  key={entry.id}
                  onClick={() => { setSelected(entry); setShowPassword(false); }}
                  className="w-full flex items-center justify-between p-4 rounded-xl transition-all text-left group"
                  style={{ background: 'oklch(1 0 0)', border: '1px solid oklch(0.92 0.005 80)' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'oklch(0.96 0.005 80)' }}>
                      <span className="text-[15px]">{entry.icon || '🔐'}</span>
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold" style={{ color: 'oklch(0.18 0.02 260)' }}>{entry.service}</p>
                      <p className="text-[11px]" style={{ color: 'oklch(0.55 0.015 260)' }}>{entry.email}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-1 rounded-md" style={{ color: badge.color, background: `color-mix(in oklch, ${badge.color} 10%, oklch(1 0 0))` }}>
                    {badge.label}
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center py-16">
                <p className="text-[14px]" style={{ color: 'oklch(0.55 0.015 260)' }}>No passwords found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'oklch(0 0 0 / 0.15)', backdropFilter: 'blur(8px)' }} onClick={() => setSelected(null)}>
          <div className="w-full max-w-md mx-6 p-7 rounded-2xl shadow-xl" style={{ background: 'oklch(1 0 0)' }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-7">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'oklch(0.96 0.005 80)' }}>
                  <span className="text-[18px]">{selected.icon || '🔐'}</span>
                </div>
                <div>
                  <p className="text-[15px] font-bold" style={{ color: 'oklch(0.18 0.02 260)' }}>{selected.service}</p>
                  <p className="text-[11px] font-medium" style={{ color: 'oklch(0.55 0.015 260)' }}>{selected.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => handleDelete(selected.id)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'oklch(0.60 0.015 260)' }}>
                  <Trash2 className="w-4 h-4" />
                </button>
                <button onClick={() => setSelected(null)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'oklch(0.60 0.015 260)' }}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] block mb-1.5" style={{ color: 'oklch(0.55 0.015 260)' }}>Username / Email</label>
                <p className="text-[14px] font-medium" style={{ color: 'oklch(0.25 0.02 260)' }}>{selected.email}</p>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] block mb-1.5" style={{ color: 'oklch(0.55 0.015 260)' }}>Password</label>
                <div className="flex items-center gap-2">
                  <p className="text-[14px] font-mono font-medium flex-1" style={{ color: 'oklch(0.25 0.02 260)' }}>
                    {showPassword ? selected.password : '•'.repeat(Math.min(selected.password.length, 20))}
                  </p>
                  <button onClick={() => setShowPassword(!showPassword)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'oklch(0.55 0.015 260)' }}>
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button onClick={() => { navigator.clipboard.writeText(selected.password); toast.success('Copied'); }} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'oklch(0.55 0.015 260)' }}>
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              {selected.website && (
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.12em] block mb-1.5" style={{ color: 'oklch(0.55 0.015 260)' }}>Website</label>
                  <p className="text-[14px] font-medium" style={{ color: 'oklch(0.25 0.02 260)' }}>{selected.website}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'oklch(0 0 0 / 0.15)', backdropFilter: 'blur(8px)' }} onClick={() => setShowAdd(false)}>
          <div className="w-full max-w-md mx-6 p-7 rounded-2xl shadow-xl" style={{ background: 'oklch(1 0 0)' }} onClick={e => e.stopPropagation()}>
            <h3 className="text-[16px] font-bold mb-6" style={{ fontFamily: '"Instrument Serif", serif', color: 'oklch(0.18 0.02 260)' }}>Add Password</h3>
            <div className="space-y-4">
              {[
                { label: 'Service Name', key: 'service', placeholder: 'e.g. Google' },
                { label: 'Username / Email', key: 'email', placeholder: 'user@email.com' },
                { label: 'Password', key: 'password', placeholder: 'Enter password' },
                { label: 'Website URL', key: 'website', placeholder: 'https://...' },
              ].map(field => (
                <div key={field.key}>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.12em] block mb-1.5" style={{ color: 'oklch(0.55 0.015 260)' }}>{field.label}</label>
                  <input
                    type="text"
                    value={(newEntry as any)[field.key]}
                    onChange={e => setNewEntry({ ...newEntry, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="w-full h-11 px-3.5 text-[13px] rounded-xl transition-all focus:outline-none"
                    style={{ background: 'oklch(0.96 0.005 80)', border: '1px solid oklch(0.90 0.005 80)', color: 'oklch(0.18 0.02 260)' }}
                  />
                </div>
              ))}
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.12em] block mb-1.5" style={{ color: 'oklch(0.55 0.015 260)' }}>Category</label>
                <select
                  value={newEntry.category}
                  onChange={e => setNewEntry({ ...newEntry, category: e.target.value })}
                  className="w-full h-11 px-3.5 text-[13px] rounded-xl transition-all focus:outline-none"
                  style={{ background: 'oklch(0.96 0.005 80)', border: '1px solid oklch(0.90 0.005 80)', color: 'oklch(0.18 0.02 260)' }}
                >
                  <option value="Social">Social</option>
                  <option value="Finance">Finance</option>
                  <option value="Work">Work</option>
                  <option value="Design">Design</option>
                </select>
              </div>
            </div>
            <div className="mt-7 flex gap-2">
              <button
                onClick={handleAdd}
                className="flex-1 h-10 text-[13px] font-semibold rounded-lg transition-all active:scale-[0.97]"
                style={{ background: 'oklch(0.55 0.15 260)', color: 'oklch(0.98 0 0)' }}
              >
                Save
              </button>
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 h-10 text-[13px] font-semibold rounded-lg transition-all active:scale-[0.97]"
                style={{ background: 'oklch(0.96 0.005 80)', color: 'oklch(0.45 0.015 260)' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
