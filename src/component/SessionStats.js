import React from 'react';
import { RotateCcw, Trophy, Target, Clock } from 'lucide-react';

const SessionStats = ({ sessionStats, onReset }) => {
  const { questionsAnswered, totalScore, totalTime, categories } = sessionStats;
  
  const averageScore = questionsAnswered > 0 ? (totalScore / questionsAnswered).toFixed(1) : '0';
  const averageTime = totalTime && questionsAnswered > 0 ? Math.round(totalTime / questionsAnswered) : 0;
  
  if (questionsAnswered === 0) return null;

  return (
    <div className="mt-4 bg-white rounded-lg p-6 shadow-sm border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Trophy className="text-yellow-500" size={20} />
          Session Progress
        </h3>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <RotateCcw size={16} />
          Reset Session
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-indigo-50 rounded-lg">
          <div className="text-2xl font-bold text-indigo-600">{questionsAnswered}</div>
          <div className="text-sm text-gray-600">Questions</div>
        </div>
        
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600 flex items-center justify-center gap-1">
            {averageScore}
            <Target size={16} />
          </div>
          <div className="text-sm text-gray-600">Avg Score</div>
        </div>
        
        {averageTime > 0 && (
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 flex items-center justify-center gap-1">
              {averageTime}
              <Clock size={16} />
            </div>
            <div className="text-sm text-gray-600">Avg Time (min)</div>
          </div>
        )}
        
        <div className="text-center p-3 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">
            {categories ? Object.keys(categories).length : 1}
          </div>
          <div className="text-sm text-gray-600">Categories</div>
        </div>
      </div>

      {/* Category breakdown */}
      {categories && Object.keys(categories).length > 1 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Category Performance</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            {Object.entries(categories).map(([category, data]) => (
              <div key={category} className="bg-gray-50 p-2 rounded">
                <div className="font-medium capitalize">{category.replace('-', ' ')}</div>
                <div className="text-gray-600">
                  {data.count} questions • {(data.totalScore / data.count).toFixed(1)} avg
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionStats;