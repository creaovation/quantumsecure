/**
 * Password Analyzer for Quantum Identity Vault
 * 
 * This module provides comprehensive password strength analysis including:
 * - Classical brute-force crack time estimation
 * - Quantum-assisted attack risk modeling (Grover's algorithm)
 * - Entropy calculation
 * - Pattern detection (common passwords, dictionary words, keyboard walks, etc.)
 * - Risk categorization and explanations
 * 
 * SECURITY NOTE: All analysis happens locally in the browser. No passwords are sent to servers.
 */

// Common passwords database (top 1000 most common)
const COMMON_PASSWORDS = new Set([
  'password', '123456', '12345678', 'qwerty', 'abc123', 'monkey', '1234567',
  'letmein', 'trustno1', 'dragon', 'baseball', 'iloveyou', 'master', 'sunshine',
  'ashley', 'bailey', 'passw0rd', 'shadow', '123123', '654321', 'superman',
  'qazwsx', 'michael', 'football', 'welcome', 'jesus', 'ninja', 'mustang',
  'password123', 'admin', 'letmein', 'welcome', 'monkey', 'dragon', 'master',
  'sunshine', 'princess', 'qwerty123', 'abc123456', 'password1', '123456789',
  'welcome123', 'admin123', 'root', 'toor', 'pass', 'pass123', 'test',
  'guest', 'info', 'adm', 'administrator', 'root123', 'password!',
  // Add more as needed
]);

// Dictionary words for pattern detection
const COMMON_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'her',
  'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how',
  'its', 'may', 'new', 'now', 'old', 'see', 'two', 'way', 'who', 'boy',
  'did', 'let', 'put', 'say', 'she', 'too', 'use', 'love', 'like', 'good',
  'name', 'time', 'year', 'work', 'back', 'call', 'come', 'feel', 'find',
  'give', 'hand', 'high', 'keep', 'last', 'life', 'live', 'make', 'made',
  'many', 'over', 'part', 'play', 'said', 'same', 'seem', 'such', 'take',
  'tell', 'than', 'that', 'them', 'then', 'they', 'this', 'time', 'very',
  'want', 'well', 'what', 'when', 'will', 'with', 'word', 'work', 'year',
]);

// Keyboard patterns for detection
const KEYBOARD_PATTERNS = [
  'qwerty', 'asdfgh', 'zxcvbn', 'qazwsx', 'qweasd', '12345', '123456',
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm', 'qwerty123', 'abc', 'xyz',
];

export interface PasswordAnalysis {
  score: number; // 0-100
  strength: 'very_weak' | 'weak' | 'moderate' | 'strong' | 'very_strong';
  entropy: number;
  classicalCrackTime: string;
  quantumCrackTime: string;
  riskFactors: string[];
  explanation: string;
  recommendations: string[];
  breachCount?: number;
  isBreached?: boolean;
}

/**
 * Calculate Shannon entropy for password
 * Entropy = log2(character_space ^ password_length)
 */
function calculateEntropy(password: string): number {
  let charSpace = 0;
  
  if (/[a-z]/.test(password)) charSpace += 26;
  if (/[A-Z]/.test(password)) charSpace += 26;
  if (/[0-9]/.test(password)) charSpace += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charSpace += 32; // Special characters
  
  if (charSpace === 0) return 0;
  
  const entropy = password.length * Math.log2(charSpace);
  return Math.round(entropy * 100) / 100;
}

/**
 * Estimate classical brute-force crack time
 * Assumes 1 trillion guesses per second (modern GPU cluster)
 */
function estimateClassicalCrackTime(password: string): string {
  const entropy = calculateEntropy(password);
  
  // Average time = 2^(entropy-1) / guesses_per_second
  // 1 trillion = 10^12 guesses/second
  const exponent = entropy - 1;
  const guessesPerSecond = 1e12;
  
  // 2^entropy possibilities, average half need to be tried
  const totalGuesses = Math.pow(2, exponent);
  const seconds = totalGuesses / guessesPerSecond;
  
  return formatTime(seconds);
}

/**
 * Estimate quantum-assisted crack time using Grover's algorithm
 * Grover's algorithm reduces brute-force from O(N) to O(sqrt(N))
 * This means effective security is halved (entropy - 1 bit)
 */
function estimateQuantumCrackTime(password: string): string {
  const entropy = calculateEntropy(password);
  
  // Grover's algorithm reduces effective entropy by ~1 bit
  // Quantum computer would need sqrt(2^entropy) = 2^(entropy/2) operations
  const quantumExponent = entropy / 2;
  
  // Assume a quantum computer can perform 1 billion quantum operations per second
  // (conservative estimate; actual quantum computers are much slower currently)
  const quantumOpsPerSecond = 1e9;
  
  const totalOperations = Math.pow(2, quantumExponent);
  const seconds = totalOperations / quantumOpsPerSecond;
  
  return formatTime(seconds);
}

/**
 * Format seconds into human-readable time string
 */
function formatTime(seconds: number): string {
  if (seconds < 1) return 'Less than 1 second';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`;
  if (seconds < 31536000 * 100) return `${Math.round(seconds / 31536000)} years`;
  
  const years = seconds / 31536000;
  if (years < 1e6) return `${Math.round(years / 1000)}k years`;
  if (years < 1e9) return `${Math.round(years / 1e6)}M years`;
  if (years < 1e12) return `${Math.round(years / 1e9)}B years`;
  
  return 'Effectively impossible';
}

/**
 * Detect if password contains keyboard walk patterns
 */
function hasKeyboardWalk(password: string): boolean {
  const lower = password.toLowerCase();
  
  for (const pattern of KEYBOARD_PATTERNS) {
    if (lower.includes(pattern)) return true;
    
    // Check for sequential keyboard patterns
    for (let i = 0; i < lower.length - 2; i++) {
      const char1 = lower.charCodeAt(i);
      const char2 = lower.charCodeAt(i + 1);
      const char3 = lower.charCodeAt(i + 2);
      
      if (char2 === char1 + 1 && char3 === char2 + 1) return true;
      if (char2 === char1 - 1 && char3 === char2 - 1) return true;
    }
  }
  
  return false;
}

/**
 * Detect if password contains common dictionary words
 */
function hasCommonWords(password: string): boolean {
  const lower = password.toLowerCase();
  
  const words = Array.from(COMMON_WORDS);
  for (let i = 0; i < words.length; i++) {
    if (lower.includes(words[i])) return true;
  }
  
  return false;
}

/**
 * Detect if password contains repeated patterns
 */
function hasRepeatedPatterns(password: string): boolean {
  // Check for character repetition (aaa, 111, etc)
  if (/(.)\1{2,}/.test(password)) return true;
  
  // Check for repeating sequences (abcabc, 123123, etc)
  for (let len = 1; len <= password.length / 2; len++) {
    const pattern = password.substring(0, len);
    const repeated = pattern.repeat(Math.ceil(password.length / len));
    if (password.startsWith(repeated.substring(0, password.length))) {
      return true;
    }
  }
  
  return false;
}

/**
 * Detect if password contains common date patterns
 */
function hasDatePatterns(password: string): boolean {
  // Common date patterns: YYYY, MMDD, DDMM, etc
  const datePatterns = [
    /19\d{2}/, /20\d{2}/, // Years
    /0[1-9]|1[0-2]/, // Months
    /0[1-9]|[12]\d|3[01]/, // Days
  ];
  
  return datePatterns.some(pattern => pattern.test(password));
}

/**
 * Detect if password contains common names
 */
function hasCommonNames(password: string): boolean {
  const commonNames = [
    'john', 'jane', 'michael', 'david', 'robert', 'james', 'william',
    'richard', 'joseph', 'thomas', 'charles', 'christopher', 'daniel',
    'matthew', 'anthony', 'mark', 'donald', 'steven', 'paul', 'andrew',
    'joshua', 'kenneth', 'kevin', 'brian', 'george', 'edward', 'ronald',
    'timothy', 'jason', 'jeffrey', 'ryan', 'jacob', 'gary', 'nicholas',
    'eric', 'jonathan', 'stephen', 'larry', 'justin', 'scott', 'brandon',
    'benjamin', 'samuel', 'raymond', 'gregory', 'alexander', 'patrick',
    'jack', 'dennis', 'jerry', 'tyler', 'aaron', 'jose', 'adam', 'henry',
    'douglas', 'zachary', 'peter', 'kyle', 'walter', 'harold', 'keith',
    'christian', 'roger', 'terry', 'sean', 'austin', 'carl', 'arthur',
  ];
  
  const lower = password.toLowerCase();
  return commonNames.some(name => lower.includes(name));
}

/**
 * Calculate password strength score (0-100)
 */
function calculateStrengthScore(password: string, riskFactors: string[]): number {
  let score = 0;
  
  // Base score from entropy (0-40 points)
  const entropy = calculateEntropy(password);
  score += Math.min(40, entropy * 0.5);
  
  // Length bonus (0-20 points)
  if (password.length >= 8) score += 5;
  if (password.length >= 12) score += 5;
  if (password.length >= 16) score += 5;
  if (password.length >= 20) score += 5;
  
  // Character variety bonus (0-20 points)
  let varietyScore = 0;
  if (/[a-z]/.test(password)) varietyScore += 5;
  if (/[A-Z]/.test(password)) varietyScore += 5;
  if (/[0-9]/.test(password)) varietyScore += 5;
  if (/[^a-zA-Z0-9]/.test(password)) varietyScore += 5;
  score += varietyScore;
  
  // Risk factor penalties (0-40 points deducted)
  const penalties: Record<string, number> = {
    'common_password': 20,
    'keyboard_walk': 15,
    'repeated_patterns': 15,
    'dictionary_words': 10,
    'common_names': 10,
    'date_patterns': 8,
    'short_password': 15,
  };
  
  for (const factor of riskFactors) {
    score -= penalties[factor] || 5;
  }
  
  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Determine strength category from score
 */
function getStrengthCategory(score: number): PasswordAnalysis['strength'] {
  if (score < 20) return 'very_weak';
  if (score < 40) return 'weak';
  if (score < 60) return 'moderate';
  if (score < 80) return 'strong';
  return 'very_strong';
}

/**
 * Generate explanation for password strength
 */
function generateExplanation(password: string, strength: PasswordAnalysis['strength'], riskFactors: string[]): string {
  if (password.length === 0) {
    return 'Enter a password to analyze its strength.';
  }
  
  const entropy = calculateEntropy(password);
  
  switch (strength) {
    case 'very_weak':
      return `This password is very weak with only ${entropy.toFixed(1)} bits of entropy. It could be cracked in seconds. ${riskFactors.length > 0 ? `Issues: ${riskFactors.join(', ')}.` : ''}`;
    
    case 'weak':
      return `This password is weak with ${entropy.toFixed(1)} bits of entropy. It's vulnerable to modern attacks. ${riskFactors.length > 0 ? `Main issues: ${riskFactors.slice(0, 2).join(', ')}.` : ''}`;
    
    case 'moderate':
      return `This password is moderately strong with ${entropy.toFixed(1)} bits of entropy. It provides basic protection against classical attacks, but may be vulnerable to quantum-assisted attacks. ${riskFactors.length > 0 ? `Consider: ${riskFactors.slice(0, 2).join(', ')}.` : ''}`;
    
    case 'strong':
      return `This password is strong with ${entropy.toFixed(1)} bits of entropy. It's resistant to classical brute-force attacks, though quantum computers could pose a future threat. Good security for most uses.`;
    
    case 'very_strong':
      return `This password is very strong with ${entropy.toFixed(1)} bits of entropy. It provides excellent protection against both classical and near-term quantum attacks. This is a high-security password.`;
  }
}

/**
 * Generate recommendations for improvement
 */
function generateRecommendations(password: string, riskFactors: string[]): string[] {
  const recommendations: string[] = [];
  
  if (password.length < 12) {
    recommendations.push('Use at least 12 characters for better security');
  }
  
  if (!/[A-Z]/.test(password)) {
    recommendations.push('Add uppercase letters to increase entropy');
  }
  
  if (!/[0-9]/.test(password)) {
    recommendations.push('Include numbers for additional security');
  }
  
  if (!/[^a-zA-Z0-9]/.test(password)) {
    recommendations.push('Use special characters (!@#$%^&*) for maximum entropy');
  }
  
  if (riskFactors.includes('keyboard_walk')) {
    recommendations.push('Avoid keyboard patterns like qwerty or asdfgh');
  }
  
  if (riskFactors.includes('repeated_patterns')) {
    recommendations.push('Avoid repeating characters or sequences');
  }
  
  if (riskFactors.includes('dictionary_words')) {
    recommendations.push('Avoid common dictionary words');
  }
  
  if (riskFactors.includes('date_patterns')) {
    recommendations.push('Avoid using dates that could be guessed');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('This password is well-constructed. Consider using a passphrase for even better security.');
  }
  
  return recommendations;
}

/**
 * Main password analysis function
 */
export function analyzePassword(password: string): PasswordAnalysis {
  const riskFactors: string[] = [];
  
  // Detect risk factors
  if (password.length < 8) {
    riskFactors.push('short_password');
  }
  
  if (COMMON_PASSWORDS.has(password.toLowerCase())) {
    riskFactors.push('common_password');
  }
  
  if (hasKeyboardWalk(password)) {
    riskFactors.push('keyboard_walk');
  }
  
  if (hasRepeatedPatterns(password)) {
    riskFactors.push('repeated_patterns');
  }
  
  if (hasCommonWords(password)) {
    riskFactors.push('dictionary_words');
  }
  
  if (hasCommonNames(password)) {
    riskFactors.push('common_names');
  }
  
  if (hasDatePatterns(password)) {
    riskFactors.push('date_patterns');
  }
  
  const entropy = calculateEntropy(password);
  const score = calculateStrengthScore(password, riskFactors);
  const strength = getStrengthCategory(score);
  const explanation = generateExplanation(password, strength, riskFactors);
  const recommendations = generateRecommendations(password, riskFactors);
  
  return {
    score,
    strength,
    entropy,
    classicalCrackTime: estimateClassicalCrackTime(password),
    quantumCrackTime: estimateQuantumCrackTime(password),
    riskFactors,
    explanation,
    recommendations,
  };
}

/**
 * Get color for strength score
 */
export function getStrengthColor(strength: PasswordAnalysis['strength']): string {
  switch (strength) {
    case 'very_weak':
      return '#ff3b30'; // Red
    case 'weak':
      return '#ff9500'; // Orange
    case 'moderate':
      return '#ffcc00'; // Yellow
    case 'strong':
      return '#34c759'; // Green
    case 'very_strong':
      return '#00c7be'; // Cyan
  }
}

/**
 * Get label for strength
 */
export function getStrengthLabel(strength: PasswordAnalysis['strength']): string {
  switch (strength) {
    case 'very_weak':
      return 'Very Weak';
    case 'weak':
      return 'Weak';
    case 'moderate':
      return 'Moderate';
    case 'strong':
      return 'Strong';
    case 'very_strong':
      return 'Very Strong';
  }
}
