/**
 * Password History Component
 * 
 * Displays password analysis history with statistics and management options.
 */

import { useState, useEffect } from 'react';
import { Trash2, Download, BarChart3, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  getHistory,
  getHistoryStats,
  deleteHistoryEntry,
  clearHistory,
  formatTimestamp,
  downloadHistoryAsCSV,
  updateHistoryLabel,
  type PasswordHistoryEntry,
} from '@/lib/passwordHistory';
import { getStrengthColor, getStrengthLabel } from '@/lib/passwordAnalyzer';
import { toast } from 'sonner';

interface PasswordHistoryProps {
  onHistoryChange?: () => void;
}

export function PasswordHistory({ onHistoryChange }: PasswordHistoryProps) {
  const [history, setHistory] = useState<PasswordHistoryEntry[]>([]);
  const [stats, setStats] = useState(getHistoryStats());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const entries = getHistory();
    setHistory(entries);
    setStats(getHistoryStats());
  };

  const handleDelete = (id: string) => {
    deleteHistoryEntry(id);
    loadHistory();
    onHistoryChange?.();
    toast.success('Entry deleted');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all password history? This cannot be undone.')) {
      clearHistory();
      loadHistory();
      onHistoryChange?.();
      toast.success('History cleared');
    }
  };

  const handleExport = () => {
    downloadHistoryAsCSV();
    toast.success('History exported as CSV');
  };

  const handleSaveLabel = (id: string) => {
    updateHistoryLabel(id, editLabel);
    setEditingId(null);
    loadHistory();
    toast.success('Label updated');
  };

  if (history.length === 0) {
    return (
      <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
        <div className="text-center py-8">
          <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-300 mb-2">No password history yet</p>
          <p className="text-sm text-gray-400">Analyze passwords to start building your history</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">Total Analyses</p>
          <p className="text-2xl font-bold text-cyan-300">{stats.totalAnalyses}</p>
        </Card>
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">Average Score</p>
          <p className="text-2xl font-bold text-cyan-300">{stats.averageScore}</p>
        </Card>
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">Strong Passwords</p>
          <p className="text-2xl font-bold text-green-300">{stats.strongCount}</p>
        </Card>
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-lg">
          <p className="text-xs text-gray-400 mb-1">Breached</p>
          <p className="text-2xl font-bold text-red-300">{stats.breachedCount}</p>
        </Card>
      </div>

      {/* History List */}
      <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Password Audit History
          </h3>
          <div className="flex gap-2">
            <Button
              onClick={handleExport}
              variant="outline"
              size="sm"
              className="border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/10"
            >
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
            {history.length > 0 && (
              <Button
                onClick={handleClearAll}
                variant="outline"
                size="sm"
                className="border-red-400/50 text-red-300 hover:bg-red-400/10"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Clear All
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg"
                      style={{
                        backgroundColor: `${getStrengthColor(entry.strength)}20`,
                        color: getStrengthColor(entry.strength),
                        border: `2px solid ${getStrengthColor(entry.strength)}`,
                      }}
                    >
                      {entry.score}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">
                          {entry.label || getStrengthLabel(entry.strength)}
                        </span>
                        {entry.isBreached && (
                          <span className="text-xs px-2 py-1 bg-red-500/20 text-red-300 rounded border border-red-500/30">
                            Breached
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400">
                        {formatTimestamp(entry.timestamp)} • {entry.entropy.toFixed(1)} bits entropy
                      </p>
                    </div>
                  </div>

                  {/* Editable label */}
                  {editingId === entry.id ? (
                    <div className="flex gap-2 mt-2">
                      <input
                        type="text"
                        value={editLabel}
                        onChange={(e) => setEditLabel(e.target.value)}
                        placeholder="Add a label (e.g., Gmail, Work Account)..."
                        className="flex-1 bg-white/5 border border-white/20 text-white placeholder-gray-400 rounded px-2 py-1 text-xs focus:border-cyan-400"
                      />
                      <Button
                        onClick={() => handleSaveLabel(entry.id)}
                        size="sm"
                        className="bg-cyan-500 hover:bg-cyan-600 text-white text-xs"
                      >
                        Save
                      </Button>
                      <Button
                        onClick={() => setEditingId(null)}
                        variant="outline"
                        size="sm"
                        className="border-white/20 text-gray-300 text-xs"
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(entry.id);
                        setEditLabel(entry.label || '');
                      }}
                      className="text-xs text-cyan-300 hover:text-cyan-200 mt-2"
                    >
                      {entry.label ? 'Edit label' : 'Add label'}
                    </button>
                  )}
                </div>

                <Button
                  onClick={() => handleDelete(entry.id)}
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
