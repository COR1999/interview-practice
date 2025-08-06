// AI Service for handling Claude API interactions
class AIService {
  constructor() {
    this.apiEndpoint = process.env.REACT_APP_API_ENDPOINT || "https://api.anthropic.com/v1/messages";
    this.modelName = process.env.REACT_APP_MODEL_NAME || "claude-sonnet-4-20250514";
  }

  async makeAPICall(messages, maxTokens = 1500) {
    try {
      const response = await fetch(this.apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.modelName,
          max_tokens: maxTokens,
          messages: messages
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      return data.content[0].text;
    } catch (error) {
      console.error('API call failed:', error);
      throw error;
    }
  }

  cleanJSONResponse(responseText) {
    // Remove potential markdown formatting
    return responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  }

  async generateQuestion(category, difficulty) {
    const prompt = `Generate a ${difficulty} level ${category} software engineering interview question. 

    Requirements:
    - Make it realistic and commonly asked in tech interviews
    - Include any necessary context or constraints
    - If it's a coding question, specify the expected time complexity
    - If it's a system design question, mention the scale/requirements
    - If it's behavioral, make it relevant to software engineering roles
    
    Format your response as JSON:
    {
        "question": "The interview question",
        "category": "${category}",
        "difficulty": "${difficulty}",
        "hints": ["hint1", "hint2", "hint3"],
        "keyPoints": ["key point 1", "key point 2", "key point 3"],
        "timeLimit": "estimated time in minutes",
        "tags": ["tag1", "tag2"]
    }
    
    RESPOND ONLY WITH VALID JSON. DO NOT INCLUDE ANY OTHER TEXT OR MARKDOWN.`;

    try {
      const responseText = await this.makeAPICall([
        { role: "user", content: prompt }
      ]);

      const cleanedResponse = this.cleanJSONResponse(responseText);
      return JSON.parse(cleanedResponse);
    } catch (error) {
      console.error('Error generating question:', error);
      return {
        question: "Error generating question. Please try again. Note: This app requires internet connection to work with the AI features.",
        category: category,
        difficulty: difficulty,
        hints: ["Make sure you have an internet connection", "Try refreshing and generating a new question"],
        keyPoints: ["Technical error occurred - this is normal if offline"],
        timeLimit: "N/A",
        tags: ["error"]
      };
    }
  }

  async evaluateAnswer(question, category, difficulty, userAnswer) {
    const prompt = `You are an expert software engineering interviewer. Please evaluate this candidate's answer to an interview question.

    QUESTION: ${question}
    CATEGORY: ${category}
    DIFFICULTY: ${difficulty}
    
    CANDIDATE'S ANSWER: ${userAnswer}
    
    Please provide detailed feedback in the following JSON format:
    {
        "score": "number from 1-10",
        "strengths": ["strength1", "strength2"],
        "improvements": ["improvement1", "improvement2"],
        "overallFeedback": "2-3 sentence summary",
        "followUpQuestions": ["question1", "question2"],
        "technicalAccuracy": "number from 1-10",
        "communicationClarity": "number from 1-10",
        "completeness": "number from 1-10",
        "suggestions": ["specific suggestion 1", "specific suggestion 2"]
    }
    
    Be constructive and specific. Consider correctness, clarity, efficiency, and communication style.
    
    RESPOND ONLY WITH VALID JSON. DO NOT INCLUDE ANY OTHER TEXT OR MARKDOWN.`;

    try {
      const responseText = await this.makeAPICall([
        { role: "user", content: prompt }
      ]);

      const cleanedResponse = this.cleanJSONResponse(responseText);
      return JSON.parse(cleanedResponse);
    } catch (error) {
      console.error('Error evaluating answer:', error);
      return {
        score: "N/A",
        strengths: ["Unable to process feedback - check internet connection"],
        improvements: ["Try submitting again", "Ensure you have internet access"],
        overallFeedback: "Technical error occurred while processing feedback. This requires an internet connection to work.",
        followUpQuestions: [],
        technicalAccuracy: "N/A",
        communicationClarity: "N/A",
        completeness: "N/A",
        suggestions: ["Check your internet connection and try again"]
      };
    }
  }

  async generateFollowUp(originalQuestion, userAnswer, category) {
    const prompt = `Based on this interview question and answer, generate 2-3 relevant follow-up questions that an interviewer might ask.

    ORIGINAL QUESTION: ${originalQuestion}
    CANDIDATE'S ANSWER: ${userAnswer}
    CATEGORY: ${category}
    
    Format your response as JSON:
    {
        "followUpQuestions": [
            {
                "question": "Follow-up question 1",
                "purpose": "Why this question is asked",
                "difficulty": "easy/medium/hard"
            },
            {
                "question": "Follow-up question 2", 
                "purpose": "Why this question is asked",
                "difficulty": "easy/medium/hard"
            }
        ]
    }
    
    RESPOND ONLY WITH VALID JSON. DO NOT INCLUDE ANY OTHER TEXT OR MARKDOWN.`;

    try {
      const responseText = await this.makeAPICall([
        { role: "user", content: prompt }
      ]);

      const cleanedResponse = this.cleanJSONResponse(responseText);
      return JSON.parse(cleanedResponse);
    } catch (error) {
      console.error('Error generating follow-up questions:', error);
      return {
        followUpQuestions: [
          {
            question: "Can you explain your approach in more detail?",
            purpose: "To understand the candidate's thought process",
            difficulty: "medium"
          }
        ]
      };
    }
  }
}

// Create and export a singleton instance
const aiService = new AIService();
export default aiService;