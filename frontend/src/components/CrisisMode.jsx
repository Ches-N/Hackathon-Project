import { useState, useEffect } from 'react';
import { api } from '../services/api';

function CrisisMode({ onClose }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalysis();
  }, []);

  const loadAnalysis = async () => {
    try {
      const data = await api.getCrisisAnalysis();
      setAnalysis(data);
    } catch (error) {
      console.error('Failed to load crisis analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
        <div className="text-center">Loading analysis...</div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-4 border-2 border-red-400">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-red-600">🚨 Crisis Mode Analysis</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>
      </div>

      <div className={`p-4 rounded-lg mb-4 ${
        analysis.isOverloaded ? 'bg-red-100' : 'bg-green-100'
      }`}>
        <div className="text-lg font-semibold mb-2">
          {analysis.isOverloaded ? '⚠️ You are overloaded!' : '✅ Your schedule is manageable'}
        </div>
        <div className="text-sm">
          <div>Total hours needed: {analysis.totalHours.toFixed(1)}h</div>
          <div>Days available: {analysis.daysAvailable}</div>
          <div>Average hours per day: {analysis.avgHoursPerDay.toFixed(1)}h</div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Upcoming Tasks:</h3>
        <div className="space-y-2">
          {analysis.upcomingTasks.map((task, idx) => (
            <div key={idx} className="border rounded p-2 text-sm">
              <div className="font-semibold">{task.title}</div>
              <div className="text-gray-600">
                Due: {new Date(task.deadline).toLocaleDateString()} • {task.hours}h
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded">
        <div className="font-semibold mb-2">💡 Suggestion:</div>
        <div className="text-sm">{analysis.suggestion}</div>
      </div>
    </div>
  );
}

export default CrisisMode;
