import React, { useState } from 'react';
import './Comment.css';

const Comments = () => {
  const [comment, setComment] = useState('');
  const [allComments, setAllComments] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() === '') return;
    setAllComments([comment, ...allComments]);
    setComment('');
  };

  return (
    <div className="comments-wrapper">
      <div className="comments-container">
        <h3>🗣️ Ball-by-Ball Commentary</h3>
        <form onSubmit={handleSubmit} className="comment-form">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter ball-by-ball comment..."
            rows="2"
          />
          <button type="submit">Submit</button>
        </form>

        <div className="comment-log">
          {allComments.map((c, index) => (
            <div key={index} className="comment-cell">
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Comments;
