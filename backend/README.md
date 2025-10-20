# Todozo Backend API

Express.js backend with TypeScript, Prisma ORM, and PostgreSQL.

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL (Railway)
- **AI**: Anthropic API (Claude)

## API Endpoints

### Health Check

```
GET /api/health
```

Returns API status and timestamp.

### Authentication

```
POST /api/auth/signup      # Create new user account
POST /api/auth/login       # Login user
GET  /api/auth/me          # Get current user profile
```

### Users

```
GET    /api/users/:userId           # Get user profile
PATCH  /api/users/:userId           # Update user profile
GET    /api/users/:userId/followers # Get user's followers
GET    /api/users/:userId/following # Get users followed by user
POST   /api/users/:userId/follow    # Follow/unfollow user
```

### Tasks

```
GET    /api/tasks              # List user's tasks (with filters)
POST   /api/tasks              # Create new task
GET    /api/tasks/:taskId      # Get task details
PATCH  /api/tasks/:taskId      # Update task
DELETE /api/tasks/:taskId      # Delete task
```

Query parameters for GET /api/tasks:
- `dueDate`: Filter by due date (e.g., `today`, `2024-01-15`)
- `status`: Filter by status (`PENDING`, `DONE`, `SKIPPED`)

### Posts (Social Feed)

```
GET    /api/posts/feed/following    # Get feed from followed users
GET    /api/posts/feed/public       # Get public feed
POST   /api/posts                   # Create new post
GET    /api/posts/:postId           # Get post details
PATCH  /api/posts/:postId           # Update post
DELETE /api/posts/:postId           # Delete post
POST   /api/posts/:postId/like      # Like/unlike post
POST   /api/posts/:postId/comment   # Comment on post
```

### AI Companion

```
POST /api/ia/suggest-tasks    # Get AI-powered task suggestions
POST /api/ia/create-task      # Create task via AI (v2 feature)
```

## Database Schema

See `prisma/schema.prisma` for the complete data model.

### Main Models

- **User**: User accounts with authentication
- **Task**: To-do items with recurring support
- **Post**: Social posts linked to tasks or standalone
- **Comment**: Comments on posts
- **Like**: Post likes
- **Follower**: User following relationships
- **Badge**: Achievement badges
- **UserBadge**: Badges awarded to users
- **IAInteraction**: AI companion interaction logs

## Development

### Setup

```bash
# Install dependencies
pnpm install

# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Start dev server
pnpm dev
```

### Database Commands

```bash
# Open Prisma Studio (database GUI)
pnpm prisma:studio

# Create new migration
pnpm prisma:migrate

# Reset database (⚠️ deletes all data)
pnpm prisma migrate reset

# Generate Prisma client after schema changes
pnpm prisma:generate
```

### Environment Variables

Create a `.env` file (see `.env.example`):

```env
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
ANTHROPIC_API_KEY="your-api-key"
PORT=4000
NODE_ENV=development
```

## Project Structure

```
backend/
├── src/
│   ├── index.ts              # Main server file
│   ├── routes/               # API route handlers
│   │   ├── auth.ts
│   │   ├── users.ts
│   │   ├── tasks.ts
│   │   ├── posts.ts
│   │   └── ia.ts
│   ├── middleware/           # Express middleware
│   │   ├── auth.ts
│   │   └── errorHandler.ts
│   ├── services/             # Business logic (TODO)
│   └── controllers/          # Request handlers (TODO)
├── prisma/
│   └── schema.prisma         # Database schema
└── package.json
```

## TODO - Implementation Checklist

### Authentication & Users
- [ ] Implement JWT token generation and verification
- [ ] Implement password hashing (bcrypt)
- [ ] Complete signup/login endpoints
- [ ] Add OAuth support (Google, Apple)
- [ ] Email verification

### Tasks
- [ ] Implement CRUD operations with Prisma
- [ ] Add task filtering and sorting
- [ ] Implement recurring tasks logic (RRULE)
- [ ] Add task completion tracking

### Social Features
- [ ] Implement post creation with image upload
- [ ] Build feed algorithms (following/public)
- [ ] Add like/comment functionality
- [ ] Implement follower relationships

### AI Companion
- [ ] Integrate Anthropic API
- [ ] Build prompt templates for task suggestions
- [ ] Implement conversation context storage
- [ ] Add rate limiting for AI calls

### Gamification
- [ ] Implement streak calculation
- [ ] Create badge award logic
- [ ] Build leaderboards (v2)

### Infrastructure
- [ ] Add request validation (Zod schemas)
- [ ] Implement proper error handling
- [ ] Add logging (Winston/Pino)
- [ ] Set up testing (Jest)
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Implement rate limiting
- [ ] Add request monitoring (Sentry)

## Testing

```bash
# Run tests (when implemented)
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

## Deployment

### Railway

1. Connect your GitHub repository to Railway
2. Add environment variables in Railway dashboard
3. Railway will automatically deploy on push to `main`

### Manual Deployment

```bash
# Build
pnpm build

# Start production server
pnpm start
```

## API Documentation

(TODO: Add Swagger/OpenAPI documentation)

For now, see the endpoint list above and test with:
- Postman
- Thunder Client (VS Code extension)
- curl commands

## Security Considerations

- [ ] Implement rate limiting
- [ ] Add CORS configuration
- [ ] Sanitize user inputs
- [ ] Implement SQL injection prevention (Prisma handles this)
- [ ] Add request size limits
- [ ] Implement authentication middleware
- [ ] Add CSRF protection
- [ ] Secure environment variables

## Support

For issues or questions, refer to the main project documentation or open a GitHub issue.

