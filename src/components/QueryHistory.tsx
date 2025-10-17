import { Clock, ChevronRight } from 'lucide-react';
import type { HistoryItem } from '../App';

interface QueryHistoryProps {
  history: HistoryItem[];
  onHistorySelect: (item: HistoryItem) => void;
}

export default function QueryHistory({ history, onHistorySelect }: QueryHistoryProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const truncateText = (text: string, maxLength: number = 80) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center space-x-3 mb-4">
          <Clock className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Recent Queries</h2>
        </div>
        <p className="text-gray-500 text-sm">No previous queries yet. Start by entering your symptoms above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
      <div className="flex items-center space-x-3 mb-6">
        <Clock className="w-5 h-5 text-gray-600" />
        <h2 className="text-xl font-semibold text-gray-900">Recent Queries</h2>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onHistorySelect(item)}
            className="w-full text-left p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all group"
          >
            <div className="flex items-start justify-between space-x-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
                  {truncateText(item.symptoms)}
                </p>
                <p className="text-xs text-gray-500">{formatDate(item.created_at)}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 flex-shrink-0 mt-1" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
