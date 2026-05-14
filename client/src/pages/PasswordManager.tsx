/**
 * Password Vault Page
 * 
 * Design: Playful Modernism
 * - Search with tags
 * - Category filter (Social, Apps, Card)
 * - Password list with detail view
 * - Add new password form
 */

import { useState, useEffect } from 'react';
import { Search, Plus, Eye, EyeOff, Copy, Trash2, ChevronLeft, ChevronRight, Check, Edit2 } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getPasswords, addPassword, deletePassword, initializeVault, type SavedPassword } from '@/lib/passwordVault';
import { analyzePassword } from '@/lib/passwordAnalyzer';
import { toast } from 'sonner';

export default function PasswordManager() {
  const [passwords, setPasswords] = useState<SavedPassword[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPassword, setSelectedPassword] = useState<SavedPassword | null>(null);
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    initializeVault();
    setPasswords(getPasswords());
  }, []);

  const filteredPasswords = passwords.filter(p => {
    const matchesSearch = !searchQuery || 
      p.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !activeCategory || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addPassword({
      service: formData.get('service') as string,
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      website: formData.get('website') as string,
      category: formData.get('category') as string,
    });
    setPasswords(getPasswords());
    setShowAddForm(false);
    toast.success('Password saved!');
    (e.target as HTMLFormElement).reset();
  };

  const handleDeletePassword = (id: string) => {
    if (confirm('Delete this password?')) {
      deletePassword(id);
      setPasswords(getPasswords());
      setSelectedPassword(null);
      toast.success('Password deleted');
    }
  };

  const handleCopyPassword = (id: string, password: string) => {
    navigator.clipboard.writeText(password);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
    toast.success('Copied!');
  };

  const toggleShowPassword = (id: string) => {
    setShowPassword(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const categoryFilters = [
    { name: 'Social', color: '#6C5CE7', bgColor: 'rgba(108, 92, 231, 0.1)' },
    { name: 'Design', color: '#FDCB6E', bgColor: 'rgba(253, 203, 110, 0.1)' },
    { name: 'Generated', color: '#00B894', bgColor: 'rgba(0, 184, 148, 0.1)' },
  ];

  // Detail view
  if (selectedPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-4 md:p-8">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setSelectedPassword(null)}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">Password detail</h1>
            <button
              onClick={() => handleDeletePassword(selectedPassword.id)}
              className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100 transition"
            >
              <Trash2 className="w-5 h-5 text-red-500" />
            </button>
          </div>

          {/* Service icon */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-[#6C5CE7]/10 flex items-center justify-center text-3xl mb-3">
              {selectedPassword.icon || '🔐'}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{selectedPassword.service}</h2>
          </div>

          {/* Details */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Username/email address</label>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-900 font-medium">
                  {selectedPassword.email || 'N/A'}
                </div>
                <button
                  onClick={() => handleCopyPassword(selectedPassword.id + '-email', selectedPassword.email)}
                  className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition"
                >
                  <Copy className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Password</label>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-900 font-mono font-medium">
                  {showPassword[selectedPassword.id] ? selectedPassword.password : '•'.repeat(Math.min(selectedPassword.password.length, 12))}
                </div>
                <button
                  onClick={() => toggleShowPassword(selectedPassword.id)}
                  className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition"
                >
                  {showPassword[selectedPassword.id] ? (
                    <EyeOff className="w-4 h-4 text-gray-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-gray-500" />
                  )}
                </button>
                <button
                  onClick={() => handleCopyPassword(selectedPassword.id, selectedPassword.password)}
                  className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition"
                >
                  {copied === selectedPassword.id ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-500" />
                  )}
                </button>
              </div>
            </div>

            {selectedPassword.connectedAccount && (
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Connected account</label>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-900 font-medium">
                    {selectedPassword.connectedAccount}
                  </div>
                </div>
              </div>
            )}

            {selectedPassword.website && (
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Website address</label>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-900 font-medium">
                    {selectedPassword.website}
                  </div>
                </div>
              </div>
            )}

            {selectedPassword.notes && (
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Notes</label>
                <div className="mt-2 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-700">
                  {selectedPassword.notes}
                </div>
              </div>
            )}

            {selectedPassword.category && (
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Category</label>
                <div className="flex gap-2 mt-2">
                  <span className="px-3 py-1.5 bg-[#6C5CE7]/10 text-[#6C5CE7] text-xs font-semibold rounded-full">
                    {selectedPassword.category}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-4 md:p-8">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Vault</h1>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search your tag"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/20 focus:border-[#6C5CE7] shadow-sm"
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${
              !activeCategory ? 'bg-[#6C5CE7] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {categoryFilters.map(cat => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${
                activeCategory === cat.name ? 'text-white' : 'text-gray-600 hover:bg-gray-200'
              }`}
              style={{
                backgroundColor: activeCategory === cat.name ? cat.color : 'rgb(243, 244, 246)',
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Password list */}
        <div className="space-y-3 mb-6">
          {filteredPasswords.map((pwd) => (
            <div
              key={pwd.id}
              onClick={() => setSelectedPassword(pwd)}
              className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-xl" style={{ backgroundColor: '#6C5CE7' + '15' }}>
                {pwd.icon || '🔐'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-gray-900 text-sm">{pwd.service}</p>
                  {(() => {
                    const analysis = analyzePassword(pwd.password);
                    const strengthColor = analysis.score >= 80 ? '#10b981' : analysis.score >= 60 ? '#eab308' : analysis.score >= 40 ? '#f97316' : '#ef4444';
                    const strengthLabel = analysis.score >= 80 ? 'Safe' : analysis.score >= 60 ? 'Good' : analysis.score >= 40 ? 'Fair' : 'Weak';
                    return (
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ backgroundColor: strengthColor + '20', color: strengthColor }}>
                        {strengthLabel}
                      </span>
                    );
                  })()}
                </div>
                <p className="text-xs text-gray-500 truncate">{pwd.email}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
            </div>
          ))}
          {filteredPasswords.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-sm">No passwords found</p>
            </div>
          )}
        </div>

        {/* Add button */}
        <Button
          onClick={() => setShowAddForm(true)}
          className="w-full bg-[#6C5CE7] hover:bg-[#5A4BD6] text-white rounded-2xl py-3 font-semibold"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add new password
        </Button>

        {/* Add password modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center z-50 p-4">
            <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Add new password</h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleAddPassword} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Service Name</label>
                  <Input
                    name="service"
                    placeholder="e.g., Gmail, Instagram"
                    required
                    className="bg-gray-50 border-gray-200 rounded-xl text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email/Username</label>
                  <Input
                    name="email"
                    placeholder="user@example.com"
                    required
                    className="bg-gray-50 border-gray-200 rounded-xl text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
                  <Input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="bg-gray-50 border-gray-200 rounded-xl text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Website (optional)</label>
                  <Input
                    name="website"
                    placeholder="https://example.com"
                    className="bg-gray-50 border-gray-200 rounded-xl text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
                  <Input
                    name="category"
                    placeholder="e.g., Social, Work"
                    className="bg-gray-50 border-gray-200 rounded-xl text-gray-900"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    variant="outline"
                    className="flex-1 rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-[#6C5CE7] hover:bg-[#5A4BD6] text-white rounded-xl"
                  >
                    Save
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
