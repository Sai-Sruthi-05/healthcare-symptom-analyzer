import { Activity, CheckCircle, AlertCircle, Info } from 'lucide-react';
import type { Analysis } from '../App';

interface AnalysisResultsProps {
  analysis: Analysis;
}

const getProbabilityColor = (probability: string) => {
  const lower = probability.toLowerCase();
  if (lower.includes('high')) return 'text-red-700 bg-red-100 border-red-200';
  if (lower.includes('medium')) return 'text-amber-700 bg-amber-100 border-amber-200';
  if (lower.includes('low')) return 'text-green-700 bg-green-100 border-green-200';
  return 'text-gray-700 bg-gray-100 border-gray-200';
};

export default function AnalysisResults({ analysis }: AnalysisResultsProps) {
  return (
    <div className="mt-8 space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Activity className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-semibold text-gray-900">Analysis Results</h2>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Possible Conditions</h3>
            <div className="space-y-4">
              {analysis.conditions.map((condition, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">{condition.name}</h4>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getProbabilityColor(
                        condition.probability
                      )}`}
                    >
                      {condition.probability}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{condition.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="w-5 h-5 text-teal-600" />
              <h3 className="text-lg font-semibold text-gray-900">Recommended Next Steps</h3>
            </div>
            <ul className="space-y-3">
              {analysis.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
                      <span className="text-teal-700 text-sm font-semibold">{index + 1}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{recommendation}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-2">Important Notice</h4>
                <p className="text-sm text-blue-800 leading-relaxed">{analysis.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-red-900 mb-2">When to Seek Immediate Care</h4>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• Severe chest pain or difficulty breathing</li>
              <li>• Sudden severe headache or confusion</li>
              <li>• High fever with stiff neck</li>
              <li>• Signs of stroke or heart attack</li>
              <li>• Any life-threatening symptoms</li>
            </ul>
            <p className="mt-3 font-semibold text-red-900">
              If you're experiencing any of these, call emergency services immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
