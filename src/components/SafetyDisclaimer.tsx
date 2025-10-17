import { AlertTriangle } from 'lucide-react';

export default function SafetyDisclaimer() {
  return (
    <div className="mb-8 bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-2">
            Important Medical Disclaimer
          </h3>
          <div className="text-sm text-amber-800 space-y-2">
            <p>
              This symptom checker is for <strong>educational purposes only</strong> and does not provide medical advice, diagnosis, or treatment.
            </p>
            <p>
              The information provided should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </p>
            <p className="font-medium">
              If you are experiencing a medical emergency, call emergency services immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
