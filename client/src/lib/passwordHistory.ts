/**
 * Password Strength History Tracking
 * 
 * Stores password analysis results in localStorage to track how password
 * strength evolves over time. Users can see their password audit history
 * and compare multiple passwords.
 * 
 * Data structure:
 * {
 *   id: unique identifier
 *   timestamp: when the analysis was performed
 *   score: strength score (0-100)
 *   strength: strength category
 *   entropy: bits of entropy
 *   isBreached: whether password was in breaches
 *   breachCount: number of breaches
 *   label: optional user-provided label
 * }
 */

export interface PasswordHistoryEntry {
  id: string;
  timestamp: number;
  score: number;
  strength: 'very_weak' | 'weak' | 'moderate' | 'strong' | 'very_strong';
  entropy: number;
  isBreached: boolean;
  breachCount: number;
  label?: string;
}

const STORAGE_KEY = 'qiv_password_history';
const MAX_HISTORY_ENTRIES = 50;

/**
 * Add a password analysis to history
 */
export function addToHistory(
  score: number,
  strength: PasswordHistoryEntry['strength'],
  entropy: number,
  isBreached: boolean,
  breachCount: number,
  label?: string
): PasswordHistoryEntry {
  const entry: PasswordHistoryEntry = {
    id: generateId(),
    timestamp: Date.now(),
    score,
    strength,
    entropy,
    isBreached,
    breachCount,
    label,
  };

  const history = getHistory();
  history.unshift(entry); // Add to beginning (newest first)

  // Keep only the most recent entries
  if (history.length > MAX_HISTORY_ENTRIES) {
    history.splice(MAX_HISTORY_ENTRIES);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return entry;
}

/**
 * Get all password history entries
 */
export function getHistory(): PasswordHistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as PasswordHistoryEntry[];
  } catch (error) {
    console.error('Failed to retrieve password history:', error);
    return [];
  }
}

/**
 * Get history entries from the last N days
 */
export function getHistoryFromLastDays(days: number): PasswordHistoryEntry[] {
  const history = getHistory();
  const cutoffTime = Date.now() - days * 24 * 60 * 60 * 1000;
  return history.filter(entry => entry.timestamp >= cutoffTime);
}

/**
 * Delete a history entry
 */
export function deleteHistoryEntry(id: string): void {
  const history = getHistory();
  const filtered = history.filter(entry => entry.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

/**
 * Clear all history
 */
export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Update label for a history entry
 */
export function updateHistoryLabel(id: string, label: string): void {
  const history = getHistory();
  const entry = history.find(e => e.id === id);
  if (entry) {
    entry.label = label;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }
}

/**
 * Get statistics from history
 */
export function getHistoryStats(): {
  totalAnalyses: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  breachedCount: number;
  strongCount: number;
  averageEntropy: number;
} {
  const history = getHistory();

  if (history.length === 0) {
    return {
      totalAnalyses: 0,
      averageScore: 0,
      highestScore: 0,
      lowestScore: 0,
      breachedCount: 0,
      strongCount: 0,
      averageEntropy: 0,
    };
  }

  const scores = history.map(e => e.score);
  const entropies = history.map(e => e.entropy);

  return {
    totalAnalyses: history.length,
    averageScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    highestScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
    breachedCount: history.filter(e => e.isBreached).length,
    strongCount: history.filter(e => e.strength === 'strong' || e.strength === 'very_strong').length,
    averageEntropy: Math.round(entropies.reduce((a, b) => a + b, 0) / entropies.length * 100) / 100,
  };
}

/**
 * Generate unique ID
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString();
}

/**
 * Export history as CSV
 */
export function exportHistoryAsCSV(): string {
  const history = getHistory();
  const headers = ['Date', 'Score', 'Strength', 'Entropy', 'Breached', 'Breach Count', 'Label'];
  
  const rows = history.map(entry => [
    new Date(entry.timestamp).toISOString(),
    entry.score,
    entry.strength,
    entry.entropy.toFixed(2),
    entry.isBreached ? 'Yes' : 'No',
    entry.breachCount,
    entry.label || '',
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  return csv;
}

/**
 * Download history as CSV file
 */
export function downloadHistoryAsCSV(): void {
  const csv = exportHistoryAsCSV();
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `password-history-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
