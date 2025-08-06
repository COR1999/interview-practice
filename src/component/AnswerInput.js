import React, { useState, useRef } from 'react';
import { MessageSquare, Mic, Save, FileText } from 'lucide-react';

const AnswerInput = ({ answer, onAnswerChange, onSubmit, isLoading, disabled }) => {
  const [wordCount, setWordCount] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);

  const handleAnswerChange = (e) => {
    const value = e.target.value;
    onAnswerChange(value);
    setWordCount(value.trim().split(/\s+/).filter(word => word.length > 0).length);
  };

  const handleKeyPress = (e) => {
    // Submit on Ctrl+Enter
    if (e.ctrlKey && e.key === 'Enter' && !disabled && answer.trim()) {
      e.preventDefault();
      onSubmit();
    }
  };

  const insertTemplate = (template) => {
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newValue = answer.substring(0, start) + template + answer.substring(end);
    onAnswerChange(newValue);
    
    // Focus and set cursor position after template
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + template.length, start + template.length);
    }, 0);
  };

  const templates = [
    {
      name: "Problem Analysis",
      template: "Problem Understanding:\n- \n\nConstraints:\n- \n\nApproach:\n1. \n2. \n3. \n\nTime Complexity: O()\nSpace Complexity: O()\n\nImplementation:\n```\n\n```\n\nTesting:\n- "
    },
    {
      name: "System Design",
      template: "Requirements:\n- Functional: \n- Non-functional: \n\nHigh-Level Architecture:\n- \n\nDatabase Design:\n- \n\nAPI Design:\n- \n\nScaling Considerations:\n- \n\nTrade-offs:\n- "
    },
    {
      name: "Behavioral (STAR)",
      template: "Situation:\n- \n\nTask:\n- \n\nAction:\n- \n\nResult:\n- \n\nLearning:\n- "
    }
  ];

  const getPlaceholderText = () => {
    return `Type your answer here... Be detailed and explain your thought process.

Tips:
• Walk through your thinking step by step
• Consider edge cases and constraints
• Explain time/space complexity for coding problems
• Use examples to illustrate your points
• Press Ctrl+Enter to submit quickly`;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <FileText size={20} />
          Your Answer:
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>{wordCount} words</span>
          {answer.length > 0 && (
            <button
              onClick={() => navigator.clipboard.writeText(answer)}
              className="text-indigo-600 hover:text-indigo-700"
              title="Copy to clipboard"
            >
              <Save size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Answer Templates */}
      <div className="mb-3">
        <details className="group">
          <summary className="cursor-pointer text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            💡 Answer Templates (click to expand)
          </summary>
          <div className="mt-2 grid md:grid-cols-3 gap-2">
            {templates.map((template, index) => (
              <button
                key={index}
                onClick={() => insertTemplate(template.template)}
                className="text-left p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded border transition-colors"
              >
                <div className="font-medium text-gray-800">{template.name}</div>
                <div className="text-gray-600 mt-1">Click to insert structure</div>
              </button>
            ))}
          </div>
        </details>
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={answer}
          onChange={handleAnswerChange}
          onKeyDown={handleKeyPress}
          placeholder={getPlaceholderText()}
          disabled={disabled}
          className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y disabled:bg-gray-50 disabled:text-gray-500 font-mono text-sm leading-relaxed"
        />
        
        {/* Voice Recording Button (placeholder for future feature) */}
        <button
          className="absolute bottom-3 right-3 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
          title="Voice input (coming soon)"
          disabled
        >
          <Mic size={18} />
        </button>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Tip: Press <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+Enter</kbd> to submit quickly
        </div>
        
        <button
          onClick={onSubmit}
          disabled={!answer.trim() || isLoading || disabled}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
              Getting Feedback...
            </>
          ) : (
            <>
              <MessageSquare size={20} />
              Get AI Feedback
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AnswerInput;