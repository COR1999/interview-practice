import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, TrendingUp, MessageCircle, Star, ChevronDown, ChevronUp } from 'lucide-react';

const FeedbackDisplay = ({ feedback, onGenerateFollowUp }) => {
  const [showFollowUps, setShowFollowUps] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    strengths: true,
    improvements: true,
    suggestions: false,
    followUps: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getScoreColor = (score) => {
    const numScore = parseInt(score);
    if (numScore >= 8) return 'bg-green-500 border-green-600';
    if (numScore >= 6) return 'bg-yellow-500 border-yellow-600';
    if (numScore >= 4) return 'bg-orange-500 border-orange-600';
    return 'bg-red-500 border-red-600';
  };

  const getScoreGrade = (score) => {
    const numScore = parseInt(score);
    if (numScore >= 9) return 'Excellent';
    if (numScore >= 7) return 'Good';
    if (numScore >= 5) return 'Fair';
    if (numScore >= 3) return 'Needs Work';
    return 'Poor';
  };

  const ScoreCircle = ({ score, label, size = "large" }) => {
    const sizeClasses = size === "large" ? "w-16 h-16 text-xl" : "w-12 h-12 text-lg";
    return (
      <div className="text-center">
        <div className={`${sizeClasses} rounded-full flex items-center justify-center text-white font-bold border-4 ${getScoreColor(score)} mx-auto`}>
          {score}
        </div>
        <div className="text-sm text-gray-600 mt-1">{label}</div>
        {size === "large" && (
          <div className="text-xs text-gray-500">{getScoreGrade(score)}</div>
        )}
      </div>
    );
  };

  const SectionCard = ({ title, icon: Icon, items, type, expanded, onToggle }) => (
    <div className="border rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon size={18} className={type === 'strengths' ? 'text-green-600' : type === 'improvements' ? 'text-amber-600' : 'text-blue-600'} />
          <h4 className="font-medium text-gray-900">{title}</h4>
          <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">{items.length}</span>
        </div>
        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      
      {expanded && (
        <div className="p-4 bg-white">
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  type === 'strengths' ? 'bg-green-400' : 
                  type === 'improvements' ? 'bg-amber-400' : 'bg-blue-400'
                }`}></span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <ScoreCircle score={feedback.score} label="Overall" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900">AI Feedback Analysis</h3>
          <p className="text-gray-600 mt-1">Comprehensive evaluation of your interview response</p>
        </div>
      </div>

      {/* Overall Feedback */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
        <h4 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
          <MessageCircle size={18} />
          Overall Assessment
        </h4>
        <p className="text-blue-800 leading-relaxed">{feedback.overallFeedback}</p>
      </div>

      {/* Detailed Scores */}
      {(feedback.technicalAccuracy || feedback.communicationClarity || feedback.completeness) && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp size={18} />
            Detailed Breakdown
          </h4>
          <div className="grid grid-cols-3 gap-4">
            {feedback.technicalAccuracy && (
              <ScoreCircle score={feedback.technicalAccuracy} label="Technical" size="small" />
            )}
            {feedback.communicationClarity && (
              <ScoreCircle score={feedback.communicationClarity} label="Communication" size="small" />
            )}
            {feedback.completeness && (
              <ScoreCircle score={feedback.completeness} label="Completeness" size="small" />
            )}
          </div>
        </div>
      )}

      {/* Feedback Sections */}
      <div className="space-y-4">
        {/* Strengths */}
        {feedback.strengths && feedback.strengths.length > 0 && (
          <SectionCard
            title="Strengths"
            icon={CheckCircle}
            items={feedback.strengths}
            type="strengths"
            expanded={expandedSections.strengths}
            onToggle={() => toggleSection('strengths')}
          />
        )}

        {/* Improvements */}
        {feedback.improvements && feedback.improvements.length > 0 && (
          <SectionCard
            title="Areas for Improvement"
            icon={XCircle}
            items={feedback.improvements}
            type="improvements"
            expanded={expandedSections.improvements}
            onToggle={() => toggleSection('improvements')}
          />
        )}

        {/* Suggestions */}
        {feedback.suggestions && feedback.suggestions.length > 0 && (
          <SectionCard
            title="Specific Suggestions"
            icon={AlertCircle}
            items={feedback.suggestions}
            type="suggestions"
            expanded={expandedSections.suggestions}
            onToggle={() => toggleSection('suggestions')}
          />
        )}
      </div>

      {/* Follow-up Questions */}
      {feedback.followUpQuestions && feedback.followUpQuestions.length > 0 && (
        <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-purple-900 flex items-center gap-2">
              <Star size={18} />
              Follow-up Questions to Consider
            </h4>
            {onGenerateFollowUp && (
              <button
                onClick={onGenerateFollowUp}
                className="text-purple-600 hover:text-purple-700 text-sm px-3 py-1 rounded bg-white hover:bg-purple-50 transition-colors"
              >
                Generate More
              </button>
            )}
          </div>
          <ul className="space-y-2">
            {feedback.followUpQuestions.map((question, index) => (
              <li key={index} className="text-sm text-purple-800 flex items-start gap-2">
                <span className="text-purple-600 font-bold mt-1">{index + 1}.</span>
                <span className="leading-relaxed">{question}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Items */}
      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
        <h4 className="font-medium text-green-900 mb-2">🎯 Next Steps</h4>
        <div className="text-sm text-green-800 space-y-1">
          <p>• Review the areas for improvement and practice similar problems</p>
          <p>• Consider the follow-up questions for deeper understanding</p>
          <p>• Try explaining your solution to someone else or out loud</p>
          {parseInt(feedback.score) < 7 && (
            <p>• Practice more problems in this category before your interview</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackDisplay;