const express = require('express');
const Post = require('../models/Post');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    
    const posts = await Post.find({ 
      author: { $in: currentUser.following } 
    })
      .populate('author', 'username profilePicture fullName')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilePicture'
        },
        options: { 
          sort: { createdAt: -1 },
          limit: 3
        }
      })
      .populate('likes', 'username')
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: posts.length,
      posts
    });
  } catch (error) {
    console.error('Get feed error:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

router.get('/explore', auth, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username profilePicture fullName')
      .sort({ createdAt: -1 })
      .limit(30);

    res.status(200).json({
      success: true,
      count: posts.length,
      posts
    });
  } catch (error) {
    console.error('Get explore feed error:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

module.exports = router;
