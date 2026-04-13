import React, { useState } from 'react';
import './LearningAI.css';

function LearningAI({ postContent }) {
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showResponse, setShowResponse] = useState(false);

  const handleAskAI = async () => {
    setLoading(true);
    setError('');
    setShowResponse(true);

    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: `Explain this topic: ${postContent}`,
          context: postContent
        })
      });

      const data = await response.json();

      if (data.success) {
        setAiResponse(data.response);
      } else {
        setError(data.error || 'Failed to get AI response');
      }
    } catch (err) {
      setError('Could not connect to the server. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleHideExplanation = () => {
    setShowResponse(false);
    setAiResponse('');
    setError('');
  };

  return (
    <div className="learning-ai">
      <div className="ai-header">
        <div className="ai-title">
          <div className="ai-icon">
            <i className="fas fa-robot"></i>
          </div>
          <div className="ai-status">
            <span className="ai-status-dot"></span>
            <span className="ai-status-text">Ready</span>
          </div>
        </div>
        
        <div className="ai-button-container">
          {!showResponse && (
            <button
              onClick={handleAskAI}
              className="ask-ai-button"
              disabled={loading}
            >
              <i className="fas fa-magic"></i>
              {loading ? 'AI is thinking...' : 'Ask AI'}
            </button>
          )}
        </div>
      </div>

      {showResponse && (
        <div className="ai-response-container">
          {/* Header with Hide Button */}
          <div className="ai-response-header">
            <div className="ai-response-avatar">
              <i className="fas-robot">🤖</i>
            </div>
            <h4>
              <i className="fas fa-lightbulb"></i>
              AI Explanation
            </h4>
            <span className="ai-response-badge">Powered by AI</span>
            <button 
              onClick={handleHideExplanation}
              className="ai-hide-button"
              title="Hide explanation"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {loading && (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>AI is analyzing your topic...</p>
            </div>
          )}

          {error && (
            <div className="ai-error">
              <i className="fas fa-exclamation-circle"></i>
              <p>{error}</p>
              <button 
                onClick={handleHideExplanation}
                className="ai-error-close"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          )}

          {aiResponse && !loading && (
            <>
              <div className="ai-response-content">
                <p>{aiResponse}</p>
              </div>

              {/* Learning Stats */}
              <div className="learning-stats">
                <div className="stat-card">
                  <div className="stat-icon">📚</div>
                  <div className="stat-value">24</div>
                  <div className="stat-label">Topics Learned</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⚡</div>
                  <div className="stat-value">89%</div>
                  <div className="stat-label">Understanding</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-value">156</div>
                  <div className="stat-label">Questions</div>
                </div>
              </div>

              {/* AI Suggestions */}
              <div className="ai-suggestions">
                <button className="suggestion-chip">
                  <i className="fas fa-book-open"></i>
                  Learn More
                </button>
                <button className="suggestion-chip">
                  <i className="fas fa-question-circle"></i>
                  Related Topics
                </button>
                <button className="suggestion-chip">
                  <i className="fas fa-file-alt"></i>
                  Summary
                </button>
                <button className="suggestion-chip">
                  <i className="fas fa-microphone"></i>
                  Voice Explanation
                </button>
              </div>

              {/* Response Actions */}
              <div className="ai-response-actions">
                <button className="ai-response-action">
                  <i className="fas fa-thumbs-up"></i>
                  Helpful
                </button>
                <button className="ai-response-action">
                  <i className="fas fa-thumbs-down"></i>
                  Not Helpful
                </button>
                <button className="ai-response-action">
                  <i className="fas fa-share-alt"></i>
                  Share
                </button>
                <button className="ai-response-action">
                  <i className="fas fa-bookmark"></i>
                  Save
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default LearningAI;