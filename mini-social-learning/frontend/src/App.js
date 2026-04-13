import React, { useState, useEffect } from 'react';
import CreatePost from './components/CreatePost';
import PostFeed from './components/PostFeed';
import ChatBot from './components/ChatBot';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [showChatBot, setShowChatBot] = useState(false);
  const [loading, setLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner-large"></div>
        <div className="loading-text">Loading Amazing Content...</div>
        {/* Background layers for loading state */}
        <div className="background-nebula"></div>
        <div className="background-particles"></div>
        <div className="background-stars"></div>
        <div className="background-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Enhanced Background Layers */}
      <div className="background-nebula"></div>
      <div className="background-particles"></div>
      <div className="background-mesh"></div>
      <div className="background-stars"></div>
      <div className="background-lines"></div>
      <div className="background-vignette"></div>
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Enhanced Header with animated underline */}
      <header className="app-header">
        <div className="header-content">
          <div style={{ 
            display: 'inline-block', 
            position: 'relative',
            marginBottom: '15px'
          }}>
            <h1 style={{ margin: 0, lineHeight: '1.2' }}>
              <span className="gradient-text">Mini Social</span>{' '}
              <span className="highlight">Learning</span>{' '}
              <span className="gradient-text">Platform</span>
            </h1>
            <div className="underline-container" style={{ 
              position: 'absolute',
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%'
            }}>
              <div className="underline-effect-1"></div>
            </div>
          </div>
          
          <p className="subheading">
            <i className="fas fa-lightbulb"></i> 
            Share questions, learn together, get AI assistance
            <i className="fas fa-robot"></i>
          </p>
          
          {/* Header Stats */}
          <div className="header-stats">
            <div className="header-stat">
              <i className="fas fa-users"></i>
              <div className="header-stat-content">
                <span className="stat-value">1,234</span>
                <span className="stat-label">Active Learners</span>
              </div>
            </div>
            <div className="header-stat">
              <i className="fas fa-comments"></i>
              <div className="header-stat-content">
                <span className="stat-value">{posts.length}</span>
                <span className="stat-label">Total Posts</span>
              </div>
            </div>
            <div className="header-stat">
              <i className="fas fa-robot"></i>
              <div className="header-stat-content">
                <span className="stat-value">24/7</span>
                <span className="stat-label">AI Support</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="main-container">
        {/* Main Content Section */}
        <div className="content-section">
          <div className="section-header">
            <div className="section-title">
              <div className="section-title-icon">
                <i className="fas fa-pen-fancy"></i>
              </div>
              <h2>Create <span>Post</span></h2>
            </div>
            <div className="section-badge">Share Knowledge</div>
          </div>
          <CreatePost onCreatePost={handleCreatePost} />
          
          <div className="section-header" style={{ marginTop: '40px' }}>
            <div className="section-title">
              <div className="section-title-icon">
                <i className="fas fa-stream"></i>
              </div>
              <h2>Learning <span>Feed</span></h2>
            </div>
            <div className="section-badge">Latest Updates</div>
          </div>
          <PostFeed posts={posts} />
        </div>

        {/* Sidebar Section */}
        <div className="sidebar-section">
          <button
            className="chatbot-toggle"
            onClick={() => setShowChatBot(!showChatBot)}
          >
            <i className={`fas ${showChatBot ? 'fa-times-circle' : 'fa-comment-dots'}`}></i>
            <span>{showChatBot ? 'Hide AI Assistant' : 'Chat with AI'}</span>
            {!showChatBot && <i className="fas fa-arrow-right"></i>}
          </button>
          
          {showChatBot && <ChatBot />}

          {/* Quick Links */}
          <div className="sidebar-card">
            <div className="sidebar-header">
              <div className="sidebar-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Quick Access <span>Popular Topics</span></h3>
            </div>
            
            <ul className="quick-links">
              <li className="quick-link">
                <i className="fas fa-code"></i>
                <span>Programming</span>
                <span className="badge">24</span>
              </li>
              <li className="quick-link">
                <i className="fas fa-calculator"></i>
                <span>Mathematics</span>
                <span className="badge">18</span>
              </li>
              <li className="quick-link">
                <i className="fas fa-flask"></i>
                <span>Science</span>
                <span className="badge">15</span>
              </li>
              <li className="quick-link">
                <i className="fas fa-language"></i>
                <span>Languages</span>
                <span className="badge">12</span>
              </li>
              <li className="quick-link">
                <i className="fas fa-history"></i>
                <span>History</span>
                <span className="badge">8</span>
              </li>
            </ul>

            {/* Trending Topics */}
            <div className="trending-topics">
              <div className="trending-header">
                <h4 className="trending-title">
                  <i className="fas fa-fire"></i> Trending Now
                </h4>
                <span className="trending-view-all">View All</span>
              </div>
              <div className="topic-chips">
                <span className="topic-chip">
                  <i className="fab fa-react"></i> React
                </span>
                <span className="topic-chip">
                  <i className="fab fa-python"></i> Python
                </span>
                <span className="topic-chip">
                  <i className="fas fa-database"></i> SQL
                </span>
                <span className="topic-chip">
                  <i className="fas fa-cloud"></i> Cloud
                </span>
                <span className="topic-chip">
                  <i className="fas fa-mobile-alt"></i> Mobile Dev
                </span>
              </div>
            </div>

            {/* Active Users */}
            <div className="active-users">
              <div className="active-users-header">
                <h4>
                  <i className="fas fa-circle"></i> Active Now
                </h4>
                <span className="active-count">42</span>
              </div>
              <div className="user-avatars">
                <div className="user-avatar-mini">JD</div>
                <div className="user-avatar-mini">AK</div>
                <div className="user-avatar-mini">MS</div>
                <div className="user-avatar-mini">RJ</div>
                <div className="user-avatar-mini">PL</div>
                <div className="user-avatar-mini">+8</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;