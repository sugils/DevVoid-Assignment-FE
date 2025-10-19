/**
 * AI Assistant Component - Glassmorphism Redesign
 */

import React, { useState } from 'react';
import { summarizeProject, askProjectQuestion } from '../services/api';
import { useAppContext } from '../context/AppContext';
import { 
  Sparkles, 
  MessageSquare, 
  FileText, 
  X, 
  Send,
  Loader,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import '../styles/AIAssistant.css';

const AIAssistant = ({ projectId, onClose }) => {
  const { showError } = useAppContext();
  
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [activeTab, setActiveTab] = useState('summarize');
  
  /**
   * Format AI response with rich text formatting
   */
  const formatAIResponse = (text) => {
    if (!text) return null;
    
    let formatted = text;
    
    // Convert **bold** to <strong>
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Convert *italic* to <em>
    formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Convert __underline__ to <u>
    formatted = formatted.replace(/__(.*?)__/g, '<u>$1</u>');
    
    // Convert numbered lists and bullet points
    const lines = formatted.split('\n');
    let inNumberedList = false;
    let inBulletList = false;
    let result = [];
    
    lines.forEach((line) => {
      const trimmed = line.trim();
      
      // Check for numbered list
      if (/^\d+[\.)]\s/.test(trimmed)) {
        if (!inNumberedList) {
          result.push('<ol class="ai-list">');
          inNumberedList = true;
        }
        const content = trimmed.replace(/^\d+[\.)]\s/, '');
        result.push(`<li>${content}</li>`);
      }
      // Check for bullet points
      else if (/^[-*•]\s/.test(trimmed)) {
        if (!inBulletList) {
          if (inNumberedList) {
            result.push('</ol>');
            inNumberedList = false;
          }
          result.push('<ul class="ai-list">');
          inBulletList = true;
        }
        const content = trimmed.replace(/^[-*•]\s/, '');
        result.push(`<li>${content}</li>`);
      }
      // Regular paragraph
      else {
        if (inNumberedList) {
          result.push('</ol>');
          inNumberedList = false;
        }
        if (inBulletList) {
          result.push('</ul>');
          inBulletList = false;
        }
        if (trimmed) {
          // Check if it's a heading
          if (trimmed.startsWith('# ')) {
            result.push(`<h3 class="ai-heading">${trimmed.substring(2)}</h3>`);
          } else if (trimmed.startsWith('## ')) {
            result.push(`<h4 class="ai-subheading">${trimmed.substring(3)}</h4>`);
          } else {
            result.push(`<p class="ai-paragraph">${trimmed}</p>`);
          }
        }
      }
    });
    
    // Close any open lists
    if (inNumberedList) result.push('</ol>');
    if (inBulletList) result.push('</ul>');
    
    return result.join('');
  };
  
  /**
   * Handle project summarization
   */
  const handleSummarize = async () => {
    try {
      setLoading(true);
      setSummary('');
      const response = await summarizeProject(projectId);
      setSummary(response.summary);
    } catch (error) {
      showError('Failed to generate summary. Check your Gemini API key.');
      console.error('Error generating summary:', error);
    } finally {
      setLoading(false);
    }
  };
  
  /**
   * Handle question submission
   */
  const handleAskQuestion = async (e) => {
    e.preventDefault();
    
    if (!question.trim()) {
      showError('Please enter a question');
      return;
    }
    
    try {
      setLoading(true);
      setAnswer('');
      const response = await askProjectQuestion(projectId, question);
      setAnswer(response.answer);
    } catch (error) {
      showError('Failed to get answer. Check your Gemini API key.');
      console.error('Error getting answer:', error);
    } finally {
      setLoading(false);
    }
  };
  
  /**
   * Clear all responses
   */
  const handleClear = () => {
    setSummary('');
    setQuestion('');
    setAnswer('');
  };
  
  return (
    <div className="ai-assistant-container">
      <div className="ai-assistant-card">
        <div className="ai-header">
          <div className="ai-header-content">
            <Sparkles size={24} className="ai-icon" />
            <div>
              <h3>AI Assistant</h3>
              <p className="ai-subtitle">Powered by Google Gemini</p>
            </div>
          </div>
          <button className="ai-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        {/* Tab Navigation */}
        <div className="ai-tabs">
          <button
            className={`ai-tab-btn ${activeTab === 'summarize' ? 'active' : ''}`}
            onClick={() => setActiveTab('summarize')}
          >
            <FileText size={18} />
            Summarize
          </button>
          <button
            className={`ai-tab-btn ${activeTab === 'qa' ? 'active' : ''}`}
            onClick={() => setActiveTab('qa')}
          >
            <MessageSquare size={18} />
            Q&A
          </button>
        </div>
        
        {/* Summarize Tab */}
        {activeTab === 'summarize' && (
          <div className="ai-content">
            <div className="ai-intro">
              <Lightbulb size={20} className="intro-icon" />
              <p>Get an AI-powered summary of all tasks in this project, including progress analysis and insights.</p>
            </div>
            
            <button
              className="ai-btn ai-btn-primary"
              onClick={handleSummarize}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader size={20} className="spinning" />
                  Generating Summary...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Summary
                </>
              )}
            </button>
            
            {summary && (
              <div className="ai-response">
                <div className="response-header">
                  <CheckCircle2 size={20} className="success-icon" />
                  <h4>Project Summary</h4>
                </div>
                <div 
                  className="response-content formatted-content"
                  dangerouslySetInnerHTML={{ __html: formatAIResponse(summary) }}
                />
              </div>
            )}
          </div>
        )}
        
        {/* Q&A Tab */}
        {activeTab === 'qa' && (
          <div className="ai-content">
            <div className="ai-intro">
              <MessageSquare size={20} className="intro-icon" />
              <p>Ask questions about your project, tasks, progress, or get recommendations from AI.</p>
            </div>
            
            <form onSubmit={handleAskQuestion} className="qa-form">
              <div className="form-group">
                <label htmlFor="question">Your Question</label>
                <div className="question-input-wrapper">
                  <textarea
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="e.g., What tasks are blocking progress? What should I prioritize? Are we on track?"
                    rows="4"
                    disabled={loading}
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="ai-btn ai-btn-primary"
                disabled={loading || !question.trim()}
              >
                {loading ? (
                  <>
                    <Loader size={20} className="spinning" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Ask Question
                  </>
                )}
              </button>
            </form>
            
            {answer && (
              <div className="ai-response">
                <div className="question-display">
                  <MessageSquare size={18} />
                  <p>{question}</p>
                </div>
                
                <div className="response-header">
                  <Sparkles size={20} className="ai-icon" />
                  <h4>AI Answer</h4>
                </div>
                <div 
                  className="response-content formatted-content"
                  dangerouslySetInnerHTML={{ __html: formatAIResponse(answer) }}
                />
              </div>
            )}
          </div>
        )}
        
        {/* Clear Button */}
        {(summary || answer) && (
          <button
            className="ai-btn ai-btn-secondary clear-btn"
            onClick={handleClear}
          >
            Clear Response
          </button>
        )}
        
        {/* Loading Overlay */}
        {loading && (
          <div className="ai-loading-overlay">
            <div className="loading-content">
              <Loader size={40} className="spinning" />
              <p>AI is thinking...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;