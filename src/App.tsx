import { useState } from 'react';
import { AlertCircle, Stethoscope } from 'lucide-react';
import SymptomForm from './components/SymptomForm';
import AnalysisResults from './components/AnalysisResults';
import QueryHistory from './components/QueryHistory';
import SafetyDisclaimer from './components/SafetyDisclaimer';

export interface Condition {
  name: string;
  probability: string;
  description: string;
}

export interface Analysis {
  conditions: Condition[];
  recommendations: string[];
  disclaimer: string;
}

export interface HistoryItem {
  id: string;
  symptoms: string;
  analysis: Analysis;
  created_at: string;
}

function App() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleAnalysisComplete = (newAnalysis: Analysis) => {
    setAnalysis(newAnalysis);
  };

  const handleHistoryUpdate = (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setAnalysis(item.analysis);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-4 rounded-2xl shadow-lg">
              <Stethoscope className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Healthcare Symptom Checker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get insights into possible conditions based on your symptoms. Educational purposes only.
          </p>
        </header>

        <SafetyDisclaimer />

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <SymptomForm
              onAnalysisComplete={handleAnalysisComplete}
              onLoadingChange={setLoading}
              onHistoryUpdate={handleHistoryUpdate}
            />

            {loading && (
              <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center justify-center space-x-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="text-gray-600 font-medium">Analyzing your symptoms...</p>
                </div>
              </div>
            )}

            {analysis && !loading && <AnalysisResults analysis={analysis} />}
          </div>

          <div className="lg:col-span-1">
            <QueryHistory
              history={history}
              onHistorySelect={handleHistorySelect}
            />
          </div>
        </div>

        <footer className="mt-12 pt-8 border-t border-gray-200 text-center">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-4">
            <AlertCircle className="w-4 h-4" />
            <p>This tool is for educational purposes only and does not replace professional medical advice</p>
          </div>
          <p className="text-xs text-gray-400">
            Always consult with qualified healthcare providers for accurate diagnosis and treatment
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
