import { useState, useEffect, useCallback } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { supabase, getSessionId } from '../lib/supabase';
import type { Analysis, HistoryItem } from '../App';

interface SymptomFormProps {
  onAnalysisComplete: (analysis: Analysis) => void;
  onLoadingChange: (loading: boolean) => void;
  onHistoryUpdate: (history: HistoryItem[]) => void;
}

export default function SymptomForm({
  onAnalysisComplete,
  onLoadingChange,
  onHistoryUpdate,
}: SymptomFormProps) {
  const [symptoms, setSymptoms] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadHistory = useCallback(async () => {
    try {
      const sessionId = getSessionId();
      const { data, error } = await supabase
        .from('symptom_queries')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;

      if (data) {
        onHistoryUpdate(data as HistoryItem[]);
      }
    } catch (err) {
      console.error('Error loading history:', err);
    }
  }, [onHistoryUpdate]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!symptoms.trim()) {
      setError('Please enter your symptoms');
      return;
    }

    if (symptoms.trim().length < 10) {
      setError('Please provide more detailed symptoms (at least 10 characters)');
      return;
    }

    setIsSubmitting(true);
    onLoadingChange(true);

    try {
      const sessionId = getSessionId();
      const apiUrl = `${import.meta.env.VITE_SUPABASE_FUNCTIONS_URL}/analyze-symptoms`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          symptoms: symptoms.trim(),
          sessionId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze symptoms');
      }

      const analysis = await response.json();
      onAnalysisComplete(analysis);
      setSymptoms('');
      await loadHistory();
    } catch (err) {
      console.error('Error analyzing symptoms:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze symptoms. Please try again.');
    } finally {
      setIsSubmitting(false);
      onLoadingChange(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Describe Your Symptoms</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
            What symptoms are you experiencing?
          </label>
          <textarea
            id="symptoms"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Example: I have a headache, mild fever, and feel tired. The headache started yesterday and is getting worse..."
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-gray-900 placeholder-gray-400"
            disabled={isSubmitting}
          />
          <p className="mt-2 text-xs text-gray-500">
            Be as specific as possible. Include when symptoms started, severity, and any other relevant details.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || !symptoms.trim()}
          className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Analyze Symptoms</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
