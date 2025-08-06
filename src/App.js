import React, { useState, useCallback } from 'react';
import { Star, ArrowLeft } from 'lucide-react';
import './App.css';

// Components
import CategorySelector from './component/CategorySelector';
import SessionStats from './component/SessionStats';
import QuestionDisplay from './component/QuestionDisplay';
import AnswerInput from './component/AnswerInput';
import FeedbackDisplay from './component/FeedbackDisplay';

// Services
import aiService from './services/aiService';

function App() {
  // State management
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [questionStartTime, setQuestionStartTime] = useState(null);
  const [sessionStats, setSessionStats] = useState({
    questionsAnswered: 0,
    totalScore: 0,
    totalTime: 0,
    categories: {}
  });

  // Category selection handler
  const handleCategorySelect = useCallback((categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentQuestion(null);
    setUserAnswer('');
    setFeedback(null);
  }, []);

  // Generate new question
  const generateQuestion = useCallback(async () => {
    if (!selectedCategory) return;

    setIsLoading(true);
    setCurrentQuestion(null);
    setUserAnswer('');
    setFeedback(null);
    setQuestionStartTime(Date.now());

    try {
      const questionData = await aiService.generateQuestion(selectedCategory, difficulty);
      setCurrentQuestion(questionData);
    } catch (error) {
      console.error('Error generating question:', error);
      // Error handling is done within aiService
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, difficulty]);

  // Submit answer for evaluation
  const submitAnswer = useCallback(async () => {
    if (!userAnswer.trim() || !currentQuestion || isLoading) return;
    
    setIsLoading(true);
    const answerTime = questionStartTime ? Math.floor((Date.now() - questionStartTime) / (1000 * 60)) : 0;
    
    try {
      const feedbackData = await aiService.evaluateAnswer(
        currentQuestion.question,
        currentQuestion.category,
        currentQuestion.difficulty,
        userAnswer
      );
      
      setFeedback(feedbackData);
      
      // Update session stats
      const score = parseInt(feedbackData.score) || 0;
      setSessionStats(prev => ({
        questionsAnswered: prev.questionsAnswered + 1,
        totalScore: prev.totalScore + score,
        totalTime: prev.totalTime + answerTime,
        categories: {
          ...prev.categories,
          [currentQuestion.category]: {
            count: (prev.categories[currentQuestion.category]?.count || 0) + 1,
            totalScore: (prev.categories[currentQuestion.category]?.totalScore || 0) + score
          }
        }
      }));
    } catch (error) {
      console.error('Error getting feedback:', error);
      // Error handling is done within aiService
    } finally {
      setIsLoading(false);
    }
  }, [userAnswer, currentQuestion, isLoading, questionStartTime]);

  // Generate follow-up questions
  const generateFollowUp = useCallback(async () => {
    if (!currentQuestion || !userAnswer) return;
    
    try {
      const followUpData = await aiService.generateFollowUp(
        currentQuestion.question,
        userAnswer,
        currentQuestion.category
      );
      
      // Update feedback with new follow-up questions
      if (followUpData.followUpQuestions) {
        setFeedback(prev => ({
          ...prev,
          followUpQuestions: [
            ...(prev.followUpQuestions || []),
            ...followUpData.followUpQuestions.map(q => q.question)
          ]
        }));
      }
    } catch (error) {
      console.error('Error generating follow-up questions:', error);
    }
  }, [currentQuestion, userAnswer]);

  // Reset session
  const resetSession = useCallback(() => {
    setCurrentQuestion(null);
    setUserAnswer('');
    setFeedback(null);
    setSelectedCategory('');
    setQuestionStartTime(null);
    setSessionStats({
      questionsAnswered: 0,
      totalScore: 0,
      totalTime: 0,
      categories: {}
    });
  }, []);

  // Go back to category selection
  const goBackToCategories = useCallback(() => {
    setSelectedCategory('');
    setCurrentQuestion(null);
    setUserAnswer('');
    setFeedback(null);
    setQuestionStartTime(null);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Interview Coach
          </h1>
          <p className="text-gray-600 text-lg">
            Practice software engineering interviews with AI-powered questions and feedback
          </p>
          
          {/* Session Stats */}
          <SessionStats sessionStats={sessionStats} onReset={resetSession} />
        </div>

        {/* Navigation Breadcrumbs */}
        {(selectedCategory || currentQuestion) && (
          <div className="mb-6 flex items-center gap-2 text-sm text-gray-600">
            <button 
              onClick={goBackToCategories}
              className="hover:text-gray-800 transition-colors flex items-center gap-1"
            >
              <ArrowLeft size={16} />
              Categories
            </button>
            {selectedCategory && (
              <>
                <span>/</span>
                <span className="capitalize font-medium">
                  {selectedCategory.replace('-', ' ')}
                </span>
              </>
            )}
          </div>
        )}

        {/* Main Content */}
        {!selectedCategory ? (
          // Category Selection
          <CategorySelector onSelectCategory={handleCategorySelect} />
        ) : !currentQuestion ? (
          // Difficulty Selection and Question Generation
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 capitalize">
                {selectedCategory.replace('-', ' ')} Questions
              </h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Difficulty Level
                </label>
                <div className="flex gap-3">
                  {['easy', 'medium', 'hard'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      className={`px-6 py-3 rounded-lg capitalize font-medium transition-colors ${
                        difficulty === level 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Choose difficulty based on your experience level and interview target
                </p>
              </div>
              
              <button
                onClick={generateQuestion}
                disabled={isLoading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-3 text-lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Generating Your Interview Question...
                  </>
                ) : (
                  <>
                    <Star size={24} />
                    Generate Interview Question
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          // Question, Answer, and Feedback Flow
          <div className="space-y-6">
            {/* Current Question Display */}
            <QuestionDisplay 
              question={currentQuestion}
              onGenerateNew={generateQuestion}
              startTime={questionStartTime}
            />

            {/* Answer Input */}
            <AnswerInput
              answer={userAnswer}
              onAnswerChange={setUserAnswer}
              onSubmit={submitAnswer}
              isLoading={isLoading}
              disabled={isLoading}
            />

            {/* Feedback Display */}
            {feedback && (
              <FeedbackDisplay 
                feedback={feedback}
                onGenerateFollowUp={generateFollowUp}
              />
            )}

            {/* Quick Actions */}
            {feedback && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h4 className="font-medium text-gray-900 mb-4">What's Next?</h4>
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={generateQuestion}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Try Another Question
                  </button>
                  <button
                    onClick={() => {
                      setUserAnswer('');
                      setFeedback(null);
                      setQuestionStartTime(Date.now());
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Retry This Question
                  </button>
                  <button
                    onClick={goBackToCategories}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Change Category
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;