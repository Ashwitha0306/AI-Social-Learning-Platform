import React, { useState } from 'react';
import './CreatePost.css';

function CreatePost({ onCreatePost }) {
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!content.trim() || !author.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const newPost = {
      id: Date.now(),
      author: author.trim(),
      content: content.trim(),
      timestamp: new Date().toLocaleString()
    };

    onCreatePost(newPost);
    setContent('');
    setAuthor('');
  };

  return (
    <div className="create-post">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="post-input"
        />
        <textarea
          placeholder="Ask a question or share something... (e.g., Can someone explain recursion?)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="post-textarea"
          rows="4"
        />
        <button type="submit" className="post-button">
          Post
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
