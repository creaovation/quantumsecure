/**
 * Quantum Threat Simulator
 * 
 * Interactive tool showing password cracking times for classical vs quantum computers.
 * Users can adjust quantum computer power levels and see real-time estimates.
 */

import { useState, useMemo } from 'react';
import { Zap, TrendingDown, Cpu } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface CrackTimeEstimate {
  entropy: number;
  classicalTime: string;
  classicalSeconds: number;
  quantumTime: string;
  quantumSeconds: number;
  quantumSpeedup: number;
}

// Classical cracking: 1 trillion guesses per second (1e12)
const CLASSICAL_GUESSES_PER_SECOND = 1e12;

// Grover's algorithm: sqrt(N) operations to search N items
// So effective entropy is halved
const GROVER_SPEEDUP = (entropy: number) => Math.sqrt(Math.pow(2, entropy));

/**
 * Format seconds into human-readable time
 */
function formatTime(seconds: number): string {
  if (seconds < 1) return 'Instantly';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 86400 * 365) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 86400 * 365 * 1000) return `${Math.round(seconds / (86400 * 365))} years`;
  if (seconds < 86400 * 365 * 1e6) return `${Math.round(seconds / (86400 * 365 * 1000))} millennia`;
  if (seconds < 86400 * 365 * 1e9) return `${Math.round(seconds / (86400 * 365 * 1e6))} million years`;
  return `${Math.round(seconds / (86400 * 365 * 1e9))} billion years`;
}

/**
 * Calculate classical cracking time
 */
function calculateClassicalTime(entropy: number): number {
  // Average case: need to try half the keyspace
  const totalCombinations = Math.pow(2, entropy);
  const averageAttempts = totalCombinations / 2;
  return averageAttempts / CLASSICAL_GUESSES_PER_SECOND;
}

/**
 * Calculate quantum cracking time with Grover's algorithm
 */
function calculateQuantumTime(entropy: number, quantumPower: number): number {
  // Grover's algorithm: sqrt(N) operations
  // Assume quantum computer can do 1e9 operations per second per qubit
  // Quantum power is a multiplier (1 = 1e9 ops/sec, 10 = 1e10 ops/sec, etc)
  const totalCombinations = Math.pow(2, entropy);
  const groverOperations = Math.sqrt(totalCombinations);
  const quantumOpsPerSecond = 1e9 * quantumPower;
  return groverOperations / quantumOpsPerSecond;
}

/**
 * Generate timeline data showing cracking time progression
 */
function generateTimelineData(entropy: number, quantumPower: number) {
  const data = [];
  for (let year = 2024; year <= 2050; year += 2) {
    const yearsSinceNow = year - 2024;
    
    // Classical computers improve ~2x every 2 years (Moore's Law)
    const classicalSpeedup = Math.pow(2, yearsSinceNow / 2);
    const classicalTime = calculateClassicalTime(entropy) / classicalSpeedup;
    
    // Quantum computers: assume they reach target power in 2035
    let quantumTime = calculateQuantumTime(entropy, 1); // Start with minimal quantum
    if (year >= 2035) {
      const yearsAfterQuantum = year - 2035;
      // Quantum power grows exponentially
      const effectiveQuantumPower = Math.pow(quantumPower, yearsAfterQuantum / 10);
      quantumTime = calculateQuantumTime(entropy, Math.max(1, effectiveQuantumPower));
    }
    
    data.push({
      year,
      classical: Math.max(0.001, Math.log10(classicalTime + 1)), // Log scale for visualization
      quantum: Math.max(0.001, Math.log10(quantumTime + 1)),
      classicalSeconds: classicalTime,
      quantumSeconds: quantumTime,
    });
  }
  return data;
}

export function QuantumThreatSimulator() {
  const [password, setPassword] = useState('MyP@ssw0rd!');
  const [quantumPower, setQuantumPower] = useState(100); // 1-1000x speedup
  const [showTimeline, setShowTimeline] = useState(false);

  // Calculate entropy from password
  const calculateEntropy = (pwd: string): number => {
    let charSpace = 0;
    if (/[a-z]/.test(pwd)) charSpace += 26;
    if (/[A-Z]/.test(pwd)) charSpace += 26;
    if (/[0-9]/.test(pwd)) charSpace += 10;
    if (/[^a-zA-Z0-9]/.test(pwd)) charSpace += 32;
    
    const entropy = pwd.length * Math.log2(charSpace);
    return Math.max(0, entropy);
  };

  const entropy = calculateEntropy(password);
  const classicalSeconds = calculateClassicalTime(entropy);
  const quantumSeconds = calculateQuantumTime(entropy, quantumPower);

  const crackTimes: CrackTimeEstimate = {
    entropy,
    classicalTime: formatTime(classicalSeconds),
    classicalSeconds,
    quantumTime: formatTime(quantumSeconds),
    quantumSeconds,
    quantumSpeedup: classicalSeconds / Math.max(0.001, quantumSeconds),
  };

  const timelineData = useMemo(
    () => generateTimelineData(entropy, quantumPower),
    [entropy, quantumPower]
  );

  // Determine threat level
  const getThreatLevel = (seconds: number): { level: string; color: string; icon: string } => {
    if (seconds < 1) return { level: 'Instant', color: 'text-red-400', icon: '⚡' };
    if (seconds < 60) return { level: 'Minutes', color: 'text-red-400', icon: '🔴' };
    if (seconds < 3600) return { level: 'Hours', color: 'text-orange-400', icon: '🟠' };
    if (seconds < 86400) return { level: 'Days', color: 'text-yellow-400', icon: '🟡' };
    if (seconds < 86400 * 365) return { level: 'Years', color: 'text-green-400', icon: '🟢' };
    return { level: 'Centuries+', color: 'text-cyan-400', icon: '🔵' };
  };

  const classicalThreat = getThreatLevel(classicalSeconds);
  const quantumThreat = getThreatLevel(quantumSeconds);

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          Test Your Password
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Enter a password to analyze
            </label>
            <Input
              type="password"
              placeholder="Type a password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-cyan-400/50"
            />
            <p className="text-xs text-gray-400 mt-2">
              Entropy: <span className="text-cyan-300 font-mono">{entropy.toFixed(1)} bits</span>
            </p>
          </div>

          {/* Quantum Power Slider */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-3">
              Quantum Computer Power: <span className="text-purple-300 font-mono">{quantumPower}x</span>
            </label>
            <Slider
              value={[quantumPower]}
              onValueChange={(value) => setQuantumPower(value[0])}
              min={1}
              max={1000}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-400 mt-2">
              Adjust the quantum computer's computational power relative to classical computers
            </p>
          </div>
        </div>
      </Card>

      {/* Results Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Classical Computer */}
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-green-400" />
            Classical Computer
          </h4>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">Cracking Time</p>
              <p className="text-3xl font-bold text-green-300">{crackTimes.classicalTime}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Threat Level</p>
              <div className="flex items-center gap-2">
                <span className={`text-2xl ${classicalThreat.icon}`}></span>
                <p className={`text-lg font-semibold ${classicalThreat.color}`}>
                  {classicalThreat.level}
                </p>
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Assumptions</p>
              <ul className="text-xs text-gray-300 space-y-1">
                <li>• 1 trillion guesses/second</li>
                <li>• Average case (half keyspace)</li>
                <li>• No optimization</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Quantum Computer */}
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-400" />
            Quantum Computer
          </h4>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">Cracking Time</p>
              <p className="text-3xl font-bold text-purple-300">{crackTimes.quantumTime}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Threat Level</p>
              <div className="flex items-center gap-2">
                <span className={`text-2xl ${quantumThreat.icon}`}></span>
                <p className={`text-lg font-semibold ${quantumThreat.color}`}>
                  {quantumThreat.level}
                </p>
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Speedup Factor</p>
              <p className="text-2xl font-bold text-cyan-300">
                {crackTimes.quantumSpeedup.toFixed(0)}x faster
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Comparison Card */}
      <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
        <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-orange-400" />
          Security Impact
        </h4>
        <div className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-xs text-gray-400 mb-2">Classical Advantage</p>
              <p className="text-2xl font-bold text-green-300">Safe</p>
              <p className="text-xs text-gray-300 mt-2">
                {entropy >= 128 ? 'Strong protection' : entropy >= 80 ? 'Moderate protection' : 'Weak protection'}
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-xs text-gray-400 mb-2">Quantum Advantage</p>
              <p className={`text-2xl font-bold ${quantumSeconds < 86400 ? 'text-red-300' : 'text-yellow-300'}`}>
                {quantumSeconds < 86400 ? 'At Risk' : 'Vulnerable'}
              </p>
              <p className="text-xs text-gray-300 mt-2">
                {quantumSeconds < 86400 ? 'Could be broken in hours' : 'Could be broken in days'}
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-xs text-gray-400 mb-2">Recommendation</p>
              <p className="text-2xl font-bold text-cyan-300">
                {entropy >= 128 ? '✓ Good' : entropy >= 80 ? '⚠ Fair' : '✗ Weak'}
              </p>
              <p className="text-xs text-gray-300 mt-2">
                {entropy >= 128 ? 'Post-quantum ready' : 'Needs improvement'}
              </p>
            </div>
          </div>

          {/* Harvest Now, Decrypt Later Warning */}
          {entropy < 128 && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <p className="text-sm font-semibold text-red-300 mb-2">⚠️ Harvest Now, Decrypt Later Risk</p>
              <p className="text-xs text-red-200">
                If adversaries collect encrypted data today using this password, they could decrypt it with a future quantum computer. Use passwords with 128+ bits of entropy for long-term security.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Timeline Toggle */}
      <Button
        onClick={() => setShowTimeline(!showTimeline)}
        className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold py-2 rounded-lg transition-all duration-200"
      >
        {showTimeline ? 'Hide' : 'Show'} Security Timeline (2024-2050)
      </Button>

      {/* Timeline Chart */}
      {showTimeline && (
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
          <h4 className="text-lg font-semibold text-white mb-4">Security Timeline</h4>
          <p className="text-sm text-gray-300 mb-4">
            How password security changes as computing power advances. Log scale shows relative cracking difficulty.
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="year" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" label={{ value: 'Log(Seconds)', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid rgba(255,255,255,0.2)' }}
                labelStyle={{ color: '#e5e7eb' }}
                formatter={(value: number, name: string) => {
                  if (name === 'classical') {
                    const seconds = Math.pow(10, value);
                    return [formatTime(seconds), 'Classical'];
                  } else if (name === 'quantum') {
                    const seconds = Math.pow(10, value);
                    return [formatTime(seconds), 'Quantum'];
                  }
                  return [value, name];
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="classical"
                stroke="#10b981"
                name="Classical Computer"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="quantum"
                stroke="#a855f7"
                name="Quantum Computer"
                strokeWidth={2}
                dot={false}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-400 mt-4">
            Note: Timeline assumes Moore's Law continues for classical computers and quantum computers reach practical capability by 2035.
          </p>
        </Card>
      )}

      {/* Educational Info */}
      <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
        <h4 className="text-lg font-semibold text-white mb-4">How This Works</h4>
        <div className="space-y-4 text-sm text-gray-300">
          <div>
            <p className="font-semibold text-cyan-300 mb-1">Classical Computers</p>
            <p>
              Use brute-force search: try every possible password combination. With 1 trillion guesses per second, a 64-bit password takes ~9 seconds on average.
            </p>
          </div>
          <div>
            <p className="font-semibold text-purple-300 mb-1">Quantum Computers (Grover's Algorithm)</p>
            <p>
              Use quantum superposition to search the keyspace in √N operations instead of N. This effectively halves password entropy. A 128-bit password becomes equivalent to 64-bit against quantum computers.
            </p>
          </div>
          <div>
            <p className="font-semibold text-orange-300 mb-1">Why 128+ Bits?</p>
            <p>
              Even with quantum computers, 128 bits of entropy means √2^128 = 2^64 quantum operations. At 1 billion quantum operations per second, this takes ~585 billion years—still secure.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
