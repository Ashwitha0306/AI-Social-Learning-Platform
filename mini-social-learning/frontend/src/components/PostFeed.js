import React from 'react';
import LearningAI from './LearningAI';
import './PostFeed.css';

function PostFeed({ posts }) {
  if (posts.length === 0) {
    return (
      <div className="post-feed">
        <div className="no-posts">
          <h3>No posts yet</h3>
          <p>Be the first to share a question or learning topic!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="post-feed">
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <div className="post-header">
            <div className="post-author">
              <div className="avatar">{post.author.charAt(0).toUpperCase()}</div>
              <div className="author-info">
                <h4>{post.author}</h4>
                <span className="post-time">{post.timestamp}</span>
              </div>
            </div>
          </div>
          <div className="post-content">
            <p>{post.content}</p>
          </div>
          <LearningAI postContent={post.content} />
        </div>
      ))}
    </div>
  );
}

export default PostFeed;
