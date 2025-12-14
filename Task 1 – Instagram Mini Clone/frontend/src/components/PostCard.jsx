import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/PostCard.css';

const PostCard = ({ post, onLike, onComment }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const isLiked = post.likes.some(like => 
    typeof like === 'object' ? like._id === user.id : like === user.id
  );

  const handleLike = () => {
    if (onLike) {
      onLike(post._id, isLiked);
    }
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (commentText.trim() && onComment) {
      onComment(post._id, commentText);
      setCommentText('');
    }
  };

  const formatDate = (date) => {
    const now = new Date();
    const postDate = new Date(date);
    const diffTime = Math.abs(now - postDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return postDate.toLocaleDateString();
  };

  return (
    <div className="post-card">
      <div className="post-card-header">
        <img 
          src={post.author.profilePicture} 
          alt={post.author.username}
          className="post-card-avatar"
          onClick={() => navigate(`/profile/${post.author._id}`)}
        />
        <span 
          className="post-card-username"
          onClick={() => navigate(`/profile/${post.author._id}`)}
        >
          {post.author.username}
        </span>
      </div>

      <div className="post-card-image" onClick={() => navigate(`/post/${post._id}`)}>
        <img src={post.imageUrl} alt="Post" />
      </div>

      <div className="post-card-actions">
        <button onClick={handleLike} className="action-button">
          {isLiked ? '❤️' : '🤍'}
        </button>
        <button onClick={() => setShowComments(!showComments)} className="action-button">
          💬
        </button>
      </div>

      <div className="post-card-likes">
        {post.likes.length} {post.likes.length === 1 ? 'like' : 'likes'}
      </div>

      {post.caption && (
        <div className="post-card-caption">
          <span className="caption-username">{post.author.username}</span>
          <span className="caption-text">{post.caption}</span>
        </div>
      )}

      {post.comments && post.comments.length > 0 && (
        <div 
          className="post-card-comments-count"
          onClick={() => navigate(`/post/${post._id}`)}
        >
          View all {post.comments.length} comments
        </div>
      )}

      {showComments && post.comments && post.comments.slice(0, 3).map(comment => (
        <div key={comment._id} className="post-card-comment">
          <span className="comment-username">{comment.user?.username}</span>
          <span className="comment-text">{comment.commentText}</span>
        </div>
      ))}

      <div className="post-card-date">{formatDate(post.createdAt)}</div>

      {onComment && (
        <form onSubmit={handleComment} className="post-card-comment-form">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            className="comment-input"
          />
          <button type="submit" disabled={!commentText.trim()}>
            Post
          </button>
        </form>
      )}
    </div>
  );
};

export default PostCard;
