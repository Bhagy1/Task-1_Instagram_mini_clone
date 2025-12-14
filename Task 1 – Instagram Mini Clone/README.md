# Instagram Mini Clone

A full-stack social media application with authentication, posts, likes, comments, and a following system.

## Tech Stack

**Backend:** Node.js, Express, MongoDB, JWT  
**Frontend:** React, React Router, Context API  
**DevOps:** Docker, Docker Compose

## Quick Start with Docker

```bash
docker-compose up -d
```

Access the app at `http://localhost:5173`

## Manual Setup

### Backend

```bash
pnpm install
pnpm dev
```

### Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

### Environment Variables

Create `.env` in root:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram-clone
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

## Features

- User authentication with JWT
- Create posts with images and captions
- Like and unlike posts
- Comment on posts
- Follow and unfollow users
- Dynamic feed from followed users
- User profiles with stats

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/:userId` - Get profile
- `POST /api/users/follow/:userId` - Follow user
- `POST /api/users/unfollow/:userId` - Unfollow user

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts/:postId` - Get post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/unlike` - Unlike post
- `POST /api/posts/:postId/comment` - Add comment

### Feed
- `GET /api/feed` - Get following feed
- `GET /api/feed/explore` - Get all posts

## Docker Commands

```bash
docker-compose up -d              # Start
docker-compose down               # Stop
docker-compose logs -f            # View logs
docker-compose restart backend    # Restart service
docker-compose down -v            # Remove all data
```

## Database Schema

**Users:** username, email, password, followers, following  
**Posts:** author, imageUrl, caption, likes, comments  
**Comments:** post, user, commentText

## Ports

- Frontend: `5173`
- Backend: `5000`
- MongoDB: `27017`

## Testing with Postman

Import `Instagram_Mini_Clone.postman_collection.json` into Postman to test all API endpoints.
