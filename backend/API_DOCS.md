# ANJAVASH Cyber Esports Backend API Documentation

Base URL: `http://127.0.0.1:5000/api`

## Environment Variables (`backend/.env`)

Copy `backend/.env.example` to `backend/.env`:
- `PORT`: API server port (default `5000`)
- `MONGO_URI`: MongoDB connection string (local or MongoDB Atlas)
- `USE_MEMORY_DB`: Set `true` in local development if no standalone `mongod` is installed; uses an embedded persistent MongoDB instance in `backend/.mongo-data`
- `JWT_SECRET`: Strong random secret for signing JWT tokens
- `JWT_EXPIRES_IN`: Token lifetime (default `7d`)
- `CLIENT_URL`: Comma-separated allowed CORS frontend origins
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`: Initial admin user seeded on startup when no admin exists

## Running Locally

```bash
cd backend
npm install
npm run dev
```

## Endpoints

### Health & Support
- `GET /api/health` — API health check
- `POST /api/contact` — Submit support ticket (`name`, `email`, `topic`, `message`)

### Auth (`/api/auth`)
- `POST /api/auth/register` — Register player (`fullName`, `username`, `email`, `password`, `confirmPassword`) — always assigns `role: "user"`
- `POST /api/auth/login` — Login (`email`, `password`) -> returns `{ token, user }`
- `POST /api/auth/logout` *(Protected)* — Revokes current JWT token
- `GET /api/auth/me` *(Protected)* — Returns authenticated user profile
- `POST /api/auth/forgot-password` — Generates 15-minute password reset token
- `POST /api/auth/reset-password/:token` — Resets password (`password`, `confirmPassword`)

### Users & Dashboard (`/api/users`, Protected)
- `GET /api/users/dashboard` — Profile, registrations, leaderboard rankings, unread notifications, activity
- `GET /api/users/profile` — Current user profile
- `PUT /api/users/profile` — Update `fullName`, `bio`, `favoriteGame`, `country`
- `POST /api/users/avatar` — Multipart `avatar` image upload (JPEG/PNG/WEBP/GIF, max 3MB)
- `GET /api/users/activity` — Recent user activity feed

### Games (`/api/games`)
- `GET /api/games` — List games (`?search=`, `?category=`, `?trending=true`, `?popular=true`)
- `GET /api/games/:id` — Single game by ID or slug
- `POST /api/games` *(Admin)* — Create game
- `PUT /api/games/:id` *(Admin)* — Update game
- `DELETE /api/games/:id` *(Admin)* — Delete game

### Tournaments (`/api/tournaments`)
- `GET /api/tournaments` — List tournaments (`?status=Upcoming|Ongoing|Completed`, `?featured=true`)
- `GET /api/tournaments/:id` — Single tournament
- `GET /api/tournaments/:tournamentId/registrations` — Active roster registrations
- `POST /api/tournaments/:id/register` *(Protected)* — Register team/player (`teamName`, `captainTag`, `email`, `region`)
- `POST /api/tournaments` *(Admin)* — Create tournament
- `PUT /api/tournaments/:id` *(Admin)* — Update tournament
- `PUT /api/tournaments/:id/results` *(Admin)* — Submit `winners` & award leaderboard points
- `DELETE /api/tournaments/:id` *(Admin)* — Delete tournament

### Registrations (`/api/registrations`, Protected)
- `GET /api/registrations/my` — Current user's registrations
- `GET /api/registrations/tournament/:tournamentId` — Active participants for a tournament
- `POST /api/registrations/:tournamentId` — Register for tournament (checks deadline, capacity, duplicate)
- `PATCH /api/registrations/:id/cancel` / `DELETE /api/registrations/:id` — Cancel registration

### Leaderboard (`/api/leaderboard`)
- `GET /api/leaderboard` — Dynamic rankings (`?period=weekly|monthly|all-time`, `?search=`, `?sort=rank|points|wins`)
- `POST /api/leaderboard/score` *(Admin)* — Record match score & recalculate ranks

### Community & Comments (`/api/community`, `/api/comments`)
- `GET /api/community` — List posts (`?category=`, `?search=`)
- `POST /api/community` *(Protected)* — Create post (`title`, `content`, `category`, `game`)
- `POST /api/community/:id/like` *(Protected)* — Toggle like
- `POST /api/community/:id/report` *(Protected)* — Report post (`reason`)
- `DELETE /api/community/:id` *(Protected: Owner/Admin)* — Delete post
- `GET /api/comments/:postId` — List post comments
- `POST /api/comments/:postId` *(Protected)* — Add comment
- `DELETE /api/comments/:id` *(Protected: Owner/Admin)* — Delete comment

### Notifications (`/api/notifications`, Protected)
- `GET /api/notifications` — List user notifications & unread count
- `PATCH /api/notifications/:id/read` — Mark notification read
- `PATCH /api/notifications/read-all` — Mark all read

### Admin (`/api/admin`, Protected + `role === 'admin'`)
- `GET /api/admin/stats` — Platform metrics summary
- `GET /api/admin/users` — List/search users
- `PATCH /api/admin/users/:id/block` — Block/unblock user
- `GET /api/admin/registrations` — View all tournament registrations
- `GET /api/admin/posts` — View community posts sorted by flagged status
- `PATCH /api/admin/posts/:id/clear-flag` — Clear moderation flag
- `DELETE /api/admin/posts/:id` — Delete post

## Deployment Preparation
1. Set `NODE_ENV=production` and `USE_MEMORY_DB=false`.
2. Set `MONGO_URI` to your production MongoDB Atlas cluster URI.
3. Generate a strong `JWT_SECRET` (minimum 64 random characters).
4. Set `CLIENT_URL` to your deployed frontend origin(s).
5. Run `npm start` inside `backend/`.
