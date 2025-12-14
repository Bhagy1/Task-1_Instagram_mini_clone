import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/PostDetail.css';

const PostDetail = () => {
  const { postId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    loadPost();
  }, [postId]);

  const loadPost = async () => {
    setLoading(true);
    try {
      const response = await postAPI.getPost(postId);
      setPost(response.data.post);
    } catch (err) {
      console.error('Error loading post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!post) return;

    const isLiked = post.likes.some(like => like._id === user.id);

    try {
      if (isLiked) {
        await postAPI.unlikePost(postId);
      } else {
        await postAPI.likePost(postId);
      }
      loadPost();
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await postAPI.addComment(postId, commentText);
      setCommentText('');
      loadPost();
    } catch (err) {
      console.error('Error adding comment:', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await postAPI.deletePost(postId);
      navigate('/');
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  if (loading) {
    return <div className="loading">Loading post...</div>;
  }

  if (!post) {
    return <div className="error">Post not found</div>;
  }

  const isLiked = post.likes.some(like => like._id === user.id);
  const isOwner = post.author._id === user.id;

  return (
    <div className="post-detail-container">
      <div className="post-detail">
        <div className="post-image-section">
          <img src={post.imageUrl} alt="Post" />
        </div>

        <div className="post-content-section">
          <div className="post-header">
            <div className="post-author">
              <img src={post.author.profilePicture} alt={post.author.username} />
              <span 
                className="author-username"
                onClick={() => navigate(`/profile/${post.author._id}`)}
              >
                {post.author.username}
              </span>
            </div>
            {isOwner && (
              <button onClick={handleDelete} className="delete-button">
                Delete
              </button>
            )}
          </div>

          <div className="post-caption">
            <span className="caption-author">{post.author.username}</span>
            <span className="caption-text">{post.caption}</span>
          </div>

          <div className="post-comments">
            {post.comments.map(comment => (
              <div key={comment._id} className="comment">
                <img 
                  src={comment.user.profilePicture} 
                  alt={comment.user.username}
                  className="comment-avatar"
                />
                <div className="comment-content">
                  <span className="comment-username">{comment.user.username}</span>
                  <span className="comment-text">{comment.commentText}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="post-actions">
            <button onClick={handleLike} className="like-button">
              {isLiked ? '❤️' : '🤍'} {post.likes.length}
            </button>
            <span className="post-date">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>

          <form onSubmit={handleComment} className="comment-form">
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
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
