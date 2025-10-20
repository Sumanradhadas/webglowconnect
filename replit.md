# WebGlow - Digital Agency Website

## Overview
WebGlow is a modern, multi-page website for a digital agency helping MSMEs (Micro, Small, and Medium Enterprises) in India build their online presence. Features stunning UI with gradient effects, smooth animations, and an integrated personal web messenger system.

## Tech Stack

### Frontend
- React 18 with TypeScript
- Wouter for routing
- Tailwind CSS with custom design system
- Shadcn UI components
- LocalStorage-based user session
- React Query for data fetching
- Framer Motion (available for animations)

### Backend
- Express.js
- Simple email/phone authentication (no external auth provider)
- GitHub API (@octokit/rest) for message persistence (optional)
- PostgreSQL database with Drizzle ORM (persistent storage)
- Zod for validation

## Features

### Public Website Pages
1. **Home** - Hero with animated gradients, services showcase, portfolio preview, why choose us
2. **About** - Mission, vision, core values, why choose WebGlow
3. **Services** - Detailed service offerings (Website Design, Social Media Management)
4. **Portfolio** - Success stories and client testimonials
5. **Contact** - Contact information and messenger CTA

### Personal Web Messenger
- Simple email and phone number collection
- No password required - localStorage-based sessions
- Messaging interface
- User-specific conversation views
- Admin can view all messages
- Optional message persistence to GitHub repository

## Design System

### Colors
- Primary: Deep Purple (270 70% 25%)
- Accent: Electric Blue (220 85% 55%)
- Gradients: Purple to blue throughout
- Custom glow effects on CTAs

### Typography
- Font: Inter (400-800 weights)
- Clean, modern, professional

### Visual Effects
- Gradient backgrounds
- Glow effects (box-shadow)
- Glass morphism (backdrop-blur)
- Smooth transitions
- Hover elevations

## API Endpoints

### User Management
- `POST /api/user` - Create or get user by email (with email and phoneNumber)
- `GET /api/user?email={email}` - Get user by email

### Messages
- `POST /api/messages` - Create a new message
- `GET /api/messages?userId={id}` - Get messages for a user
- `GET /api/messages/all` - Get all messages (admin)

### Health
- `GET /api/health` - Health check

## Environment Variables

### Required Secrets
- `DATABASE_URL` - PostgreSQL database connection string (auto-configured by Replit)
- `SESSION_SECRET` - Session secret (pre-configured)

### Optional Secrets (for GitHub message backup)
- `GITHUB_TOKEN` - GitHub personal access token (repo scope)
- `GITHUB_OWNER` - GitHub username
- `GITHUB_REPO` - Repository name for message storage

## Data Models

### User
- id (UUID)
- email (string, unique)
- phoneNumber (string, required)
- createdAt (timestamp)

### Message
- id (UUID)
- userId (UUID, foreign key)
- content (text)
- isFromAdmin (boolean)
- createdAt (timestamp)

## GitHub Message Storage

Messages can optionally be saved to GitHub in this structure:
```
messages/
  {sanitized_email}/
    {timestamp}-{messageId}.json
```

Each file contains:
- Message details (id, content, timestamps)
- User information (email, phone)
- Metadata (version, savedAt)

## Development

### Running the Application
```bash
npm run dev
```
Starts Express server (backend) and Vite dev server (frontend) on port 5000.

### Building for Production
```bash
npm run build
npm run start
```

## User Flow

1. User visits website and explores services
2. User navigates to Contact or clicks "Get Started"
3. User is directed to Messenger page
4. User enters email and phone number (no password required)
5. User can immediately send messages
6. Messages appear in chat interface
7. Messages are saved to PostgreSQL database
8. Messages are optionally backed up to GitHub repository
9. Admin can view all user conversations

## Project Structure

```
client/
  src/
    components/     # Reusable UI components
    contexts/       # React contexts (Auth)
    lib/           # Utilities (Firebase, Query Client)
    pages/         # Page components
    App.tsx        # Main app component
    index.css      # Global styles with design tokens
server/
  routes.ts        # API route handlers
  storage.ts       # In-memory storage implementation
  github.ts        # GitHub API integration
  index.ts         # Express server setup
shared/
  schema.ts        # Data models and validation
```

## Recent Changes 

### October 20, 2025
- **Removed Firebase authentication** - Simplified to email + phone number collection only
- **Two-factor authentication** - Email + phone number verification (phone must match on login)
- **No password required** - Users stored in localStorage for session management
- **Simplified user model** - Removed firebaseUid, displayName, photoURL fields
- **Updated API endpoints** - Use email as identifier with phone verification
- **PostgreSQL database** - All users and messages stored in Postgres via Drizzle ORM
- **Security** - Phone number validation prevents session hijacking
- **Optional GitHub backup** - Message persistence to GitHub is now optional

### October 19, 2025
- Complete website implementation with 6 pages
- Personal messenger system
- GitHub message persistence
- Purple-to-blue gradient design system
- Glass morphism effects
- Responsive design across all pages
- PostgreSQL database integration
- DatabaseStorage implementation using Drizzle ORM

## Future Enhancements
- Admin dashboard to respond to messages
- Real-time notifications
- File/image attachments
- Message read receipts
- PostgreSQL persistence
- Analytics dashboard
