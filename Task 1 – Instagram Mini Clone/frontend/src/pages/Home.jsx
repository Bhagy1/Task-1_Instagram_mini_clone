import React, { useState, useEffect } from 'react';
import { feedAPI, postAPI } from '../services/api';
import PostCard from '../components/PostCard';
import '../styles/Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' or 'explore'

  useEffect(() => {
    loadPosts();
  }, [activeTab]);

  const loadPosts = async () => {
    setLoading(true);
    setError('');

    try {
      const response = activeTab === 'feed' 
        ? await feedAPI.getFeed()
        : await feedAPI.getExploreFeed();
      
      setPosts(response.data.posts);
    } catch (err) {
      console.error('Error loading posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId, isLiked) => {
    try {
      if (isLiked) {
        await postAPI.unlikePost(postId);
      } else {
        await postAPI.likePost(postId);
      }
      loadPosts();
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  const handleComment = async (postId, commentText) => {
    try {
      await postAPI.addComment(postId, commentText);
      loadPosts();
    } catch (err) {
      console.error('Error adding comment:', err);
    }
  };

  return (
    <div className="home-container">
      <div className="home-tabs">
        <button 
          className={`tab ${activeTab === 'feed' ? 'active' : ''}`}
          onClick={() => setActiveTab('feed')}
        >
          Feed
        </button>
        <button 
          className={`tab ${activeTab === 'explore' ? 'active' : ''}`}
          onClick={() => setActiveTab('explore')}
        >
          Explore
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : posts.length === 0 ? (
        <div className="no-posts">
          {activeTab === 'feed' 
            ? 'No posts from users you follow. Try exploring!' 
            : 'No posts available'}
        </div>
      ) : (
        <div className="posts-feed">
          {posts.map(post => (
            <PostCard 
              key={post._id} 
              post={post} 
              onLike={handleLike}
              onComment={handleComment}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
