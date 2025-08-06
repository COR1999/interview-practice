import React, { useState, useEffect } from 'react';
import { RotateCcw, Clock, Lightbulb, Tag, ChevronDown, ChevronUp } from 'lucide-react';

const QuestionDisplay = ({ question, onGenerateNew, startTime }) => {
  const [showHints, setShowHints] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (!startTime) return;
    
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty}
          </span>
          
          <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
            {question.category.replace('-', ' ')}
          </span>
          
          {question.timeLimit && (
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <Clock size={14} />
              {question.timeLimit} min
            </span>
          )}
          
          {startTime && (
            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <Clock size={14} />
              {formatTime(elapsedTime)}
            </span>
          )}
        </div>
        
        <button
          onClick={onGenerateNew}
          className="text-indigo-600 hover:text-indigo-700 text-sm flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-indigo-50 transition-colors"
        >
          <RotateCcw size={16} />
          New Question
        </button>
      </div>
      
      <div className="prose max-w-none">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Interview Question:</h3>
        <div className="text-gray-800 leading-relaxed bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-400">
          <p className="whitespace-pre-wrap">{question.question}</p>
        </div>
      </div>

      {/* Tags */}
      {question.tags && question.tags.length > 0 && (
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <Tag size={16} className="text-gray-500" />
          {question.tags.map((tag, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Key Points */}
      {question.keyPoints && question.keyPoints.length > 0 && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-900 mb-2">Key Points to Consider:</h4>
          <ul className="space-y-1 text-sm text-blue-800">
            {question.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Hints Section */}
      {question.hints && question.hints.length > 0 && (
        <div className="mt-4">
          <button
            onClick={() => setShowHints(!showHints)}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
          >
            <Lightbulb size={18} />
            Hints ({question.hints.length})
            {showHints ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          {showHints && (
            <div className="mt-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <ul className="space-y-2 text-sm text-yellow-800">
                {question.hints.map((hint, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">{index + 1}.</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionDisplay;