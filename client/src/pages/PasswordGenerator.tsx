/**
 * Password Generator Page
 * 
 * Design: Playful Modernism - Interactive generator with slider and checkboxes
 * Features: Length slider, character type toggles, copy to clipboard, save to vault
 */

import { useState, useCallback } from 'react';
import { ChevronLeft, Copy, RefreshCw, Check, Save } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { addPassword } from '@/lib/passwordVault';
import { toast } from 'sonner';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [serviceName, setServiceName] = useState('');

  const generatePassword = useCallback(() => {
    let chars = '';
    if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) chars += '0123456789';
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (!chars) {
      chars = 'abcdefghijklmnopqrstuvwxyz';
    }

    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    const result = Array.from(array)
      .map(n => chars[n % chars.length])
      .join('');
    setPassword(result);
    setCopied(false);
  }, [length, uppercase, lowercase, numbers, symbols]);

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Password copied!');
  };

  const handleSaveToVault = () => {
    if (!password) {
      toast.error('Generate a password first');
      return;
    }
    if (!serviceName.trim()) {
      toast.error('Enter a service name');
      return;
    }
    addPassword({
      service: serviceName,
      email: '',
      password: password,
      category: 'Generated',
    });
    toast.success(`Saved to vault for ${serviceName}`);
    setServiceName('');
  };

  // Generate initial password
  if (!password) {
    generatePassword();
  }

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
          <h1 className="text-2xl font-bold text-gray-900">Password Generator</h1>
        </div>

        {/* Service card */}
        <div className="bg-[#6C5CE7] rounded-2xl p-5 mb-6">
          <input
            type="text"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            placeholder="Service name (e.g., Snapchat)"
            className="w-full bg-white/20 text-white placeholder-white/60 rounded-xl px-4 py-3 text-sm font-medium border-0 focus:outline-none focus:ring-2 focus:ring-white/30"
          />
          <p className="text-white/70 text-xs mt-2">Enter a service name to save the generated password</p>
        </div>

        {/* Password display */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <label className="text-sm font-medium text-gray-500 mb-2 block">Password</label>
          <div className="bg-gray-50 rounded-xl p-4 font-mono text-lg text-gray-900 break-all mb-4 min-h-[60px] flex items-center">
            {password || 'Click generate...'}
          </div>

          {/* Length slider */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-medium text-gray-700">Length</label>
              <span className="text-sm font-bold text-[#6C5CE7] bg-[#6C5CE7]/10 px-3 py-1 rounded-full">{length}</span>
            </div>
            <Slider
              value={[length]}
              onValueChange={(val) => { setLength(val[0]); generatePassword(); }}
              min={6}
              max={64}
              step={1}
              className="w-full"
            />
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => { setUppercase(e.target.checked); }}
                className="w-5 h-5 rounded-md border-gray-300 text-[#6C5CE7] focus:ring-[#6C5CE7]"
              />
              <span className="text-sm font-medium text-gray-700">Uppercase</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={numbers}
                onChange={(e) => { setNumbers(e.target.checked); }}
                className="w-5 h-5 rounded-md border-gray-300 text-[#6C5CE7] focus:ring-[#6C5CE7]"
              />
              <span className="text-sm font-medium text-gray-700">Numbers</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={lowercase}
                onChange={(e) => { setLowercase(e.target.checked); }}
                className="w-5 h-5 rounded-md border-gray-300 text-[#6C5CE7] focus:ring-[#6C5CE7]"
              />
              <span className="text-sm font-medium text-gray-700">Lowercase</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={symbols}
                onChange={(e) => { setSymbols(e.target.checked); }}
                className="w-5 h-5 rounded-md border-gray-300 text-[#6C5CE7] focus:ring-[#6C5CE7]"
              />
              <span className="text-sm font-medium text-gray-700">Symbol</span>
            </label>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleCopy}
              className="flex-1 bg-[#00B894] hover:bg-[#00A884] text-white rounded-xl py-3 font-semibold"
            >
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? 'Copied!' : 'Copy to clipboard'}
            </Button>
            <Button
              onClick={generatePassword}
              variant="outline"
              className="w-12 h-12 rounded-xl border-gray-200 p-0"
            >
              <RefreshCw className="w-5 h-5 text-gray-600" />
            </Button>
          </div>
        </div>

        {/* Save to vault */}
        <Button
          onClick={handleSaveToVault}
          className="w-full bg-[#6C5CE7] hover:bg-[#5A4BD6] text-white rounded-xl py-3 font-semibold"
        >
          <Save className="w-4 h-4 mr-2" />
          Save to Vault
        </Button>
      </div>
    </div>
  );
}
