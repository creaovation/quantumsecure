/**
 * Password Manager Page
 * 
 * Mobile-first password manager with vault, search, and password management.
 * Design: Modern card-based UI with blue/purple gradient background.
 */

import { useState, useEffect } from 'react';
import { Plus, Search, Lock, Eye, EyeOff, Copy, Trash2, Edit2, ChevronRight, Home, Vault, Settings, User } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { getPasswords, addPassword, deletePassword, initializeVault, type SavedPassword } from '@/lib/passwordVault';
import { toast } from 'sonner';

export default function PasswordManager() {
  const [passwords, setPasswords] = useState<SavedPassword[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPassword, setSelectedPassword] = useState<SavedPassword | null>(null);
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    initializeVault();
    setPasswords(getPasswords());
  }, []);

  const filteredPasswords = passwords.filter(p =>
    p.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPassword = addPassword({
      service: formData.get('service') as string,
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      website: formData.get('website') as string,
      category: formData.get('category') as string,
    });
    setPasswords(getPasswords());
    setShowAddForm(false);
    toast.success(`Password for ${newPassword.service} saved!`);
    (e.target as HTMLFormElement).reset();
  };

  const handleDeletePassword = (id: string) => {
    if (confirm('Are you sure you want to delete this password?')) {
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
    toast.success('Copied to clipboard');
  };

  const toggleShowPassword = (id: string) => {
    setShowPassword(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600">
      {/* Mobile-style status bar */}
      <div className="bg-black/20 text-white px-4 py-2 text-xs flex justify-between items-center">
        <span>9:41</span>
        <div className="flex gap-1">
          <span>📶</span>
          <span>📡</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-white">Hello, Nicky</h1>
            <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white/80 text-sm">Keep your passwords safe and secure.</p>
        </div>

        {/* Search bar */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
          <Input
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/20 border border-white/30 text-white placeholder-white/60 focus:border-white/50 focus:ring-white/50 rounded-full"
          />
        </div>

        {/* Manage Password section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-white font-semibold">Manage Password</h2>
            <button className="text-white/80 text-sm hover:text-white">See All</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 flex flex-col items-center gap-2 text-white transition">
              <Lock className="w-6 h-6" />
              <span className="text-xs">Saved</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 flex flex-col items-center gap-2 text-white transition">
              <Eye className="w-6 h-6" />
              <span className="text-xs">Apps</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 flex flex-col items-center gap-2 text-white transition">
              <Vault className="w-6 h-6" />
              <span className="text-xs">Card</span>
            </button>
          </div>
        </div>

        {/* Recently Used section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-white font-semibold">Recently Used</h2>
            <button className="text-white/80 text-sm hover:text-white">Show all</button>
          </div>

          {selectedPassword ? (
            // Password detail view
            <Card className="bg-white rounded-2xl p-6 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setSelectedPassword(null)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <h3 className="text-lg font-semibold text-gray-900">{selectedPassword.service}</h3>
                <button
                  onClick={() => handleDeletePassword(selectedPassword.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium">User id</label>
                  <p className="text-gray-900 font-mono text-sm mt-1">{selectedPassword.email}</p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 font-medium">Password</label>
                  <div className="relative mt-1">
                    <div className="bg-purple-100 rounded-lg p-3 font-mono text-sm text-purple-900 break-all">
                      {showPassword[selectedPassword.id] ? selectedPassword.password : '•'.repeat(selectedPassword.password.length)}
                    </div>
                    <button
                      onClick={() => toggleShowPassword(selectedPassword.id)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-600 hover:text-purple-800"
                    >
                      {showPassword[selectedPassword.id] ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => handleCopyPassword(selectedPassword.id, selectedPassword.password)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 flex items-center justify-center gap-2 font-medium transition"
                >
                  <Copy className="w-4 h-4" />
                  {copied === selectedPassword.id ? 'Copied!' : 'Copy to clipboard'}
                </button>

                {selectedPassword.website && (
                  <div>
                    <label className="text-xs text-gray-500 font-medium">Website</label>
                    <p className="text-gray-900 text-sm mt-1">{selectedPassword.website}</p>
                  </div>
                )}

                {selectedPassword.connectedAccount && (
                  <div>
                    <label className="text-xs text-gray-500 font-medium">Connected account</label>
                    <p className="text-gray-900 text-sm mt-1">{selectedPassword.connectedAccount}</p>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            // Password list view
            <div className="space-y-3">
              {filteredPasswords.slice(0, 3).map(pwd => (
                <Card
                  key={pwd.id}
                  onClick={() => setSelectedPassword(pwd)}
                  className="bg-white rounded-xl p-4 cursor-pointer hover:shadow-lg transition flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-lg">
                      {pwd.icon || '🔐'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{pwd.service}</p>
                      <p className="text-xs text-gray-500">{pwd.email}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Add new password button */}
        <div className="fixed bottom-20 right-4 left-4 max-w-md mx-auto">
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Password
          </Button>
        </div>

        {/* Add password form modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 flex items-end z-50">
            <Card className="w-full bg-white rounded-t-3xl p-6 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Add New Password</h3>
              <form onSubmit={handleAddPassword} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Service Name</label>
                  <Input
                    name="service"
                    placeholder="e.g., Gmail"
                    required
                    className="mt-1 bg-gray-50 border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Email/Username</label>
                  <Input
                    name="email"
                    placeholder="user@example.com"
                    required
                    className="mt-1 bg-gray-50 border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Password</label>
                  <Input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="mt-1 bg-gray-50 border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Website (optional)</label>
                  <Input
                    name="website"
                    placeholder="https://example.com"
                    className="mt-1 bg-gray-50 border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Category (optional)</label>
                  <Input
                    name="category"
                    placeholder="e.g., Social, Work"
                    className="mt-1 bg-gray-50 border border-gray-300 text-gray-900"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Save Password
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </div>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around items-center py-3">
          <Link href="/">
            <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600">
              <Home className="w-5 h-5" />
              <span className="text-xs">Home</span>
            </button>
          </Link>
          <Link href="/manager">
            <button className="flex flex-col items-center gap-1 text-blue-600">
              <Vault className="w-5 h-5" />
              <span className="text-xs">Vault</span>
            </button>
          </Link>
          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600">
            <Settings className="w-5 h-5" />
            <span className="text-xs">Settings</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600">
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
