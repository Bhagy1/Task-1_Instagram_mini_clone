import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { userAPI, postAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import '../styles/Profile.css';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    loadProfile();
    loadPosts();
  }, [userId]);

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile(userId);
      setProfile(response.data.user);
      
      // Check if current user is following this profile
      if (currentUser) {
        setIsFollowing(response.data.user.followers.some(
          follower => follower._id === currentUser.id
        ));
      }
    } catch (err) {
      console.error('Error loading profile:', err);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    try {
      const response = await postAPI.getUserPosts(userId);
      setPosts(response.data.posts);
    } catch (err) {
      console.error('Error loading posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await userAPI.unfollowUser(userId);
        setIsFollowing(false);
      } else {
        await userAPI.followUser(userId);
        setIsFollowing(true);
      }
      loadProfile();
    } catch (err) {
      console.error('Error following/unfollowing user:', err);
    }
  };

  const isOwnProfile = currentUser && profile && currentUser.id === profile._id;

  if (!profile) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-picture">
          <img src={profile.profilePicture} alt={profile.username} />
        </div>

        <div className="profile-info">
          <div className="profile-username-row">
            <h2>{profile.username}</h2>
            {!isOwnProfile && (
              <button onClick={handleFollow} className="follow-button">
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>

          <div className="profile-stats">
            <div className="stat">
              <span className="stat-value">{posts.length}</span>
              <span className="stat-label">posts</span>
            </div>
            <div className="stat">
              <span className="stat-value">{profile.followers.length}</span>
              <span className="stat-label">followers</span>
            </div>
            <div className="stat">
              <span className="stat-value">{profile.following.length}</span>
              <span className="stat-label">following</span>
            </div>
          </div>

          <div className="profile-bio">
            <p className="profile-fullname">{profile.fullName}</p>
            <p className="profile-bio-text">{profile.bio}</p>
          </div>
        </div>
      </div>

      <div className="profile-posts">
        <h3>Posts</h3>
        {loading ? (
          <div className="loading">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="no-posts">No posts yet</div>
        ) : (
          <div className="posts-grid">
            {posts.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
