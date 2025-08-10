# Cricket Scoring App

A real-time cricket scoreboard application built with NestJS backend and Next.js frontend.

## Tech Stack

**Backend:**
- NestJS with TypeScript
- MongoDB for data storage
- Redis for caching
- Socket.IO for real-time communication

**Frontend:**
- Next.js with React
- TypeScript
- Socket.IO client for real-time updates

## Features

- Start new cricket matches
- Add ball-by-ball commentary
- Real-time commentary updates via WebSocket
- Auto-incrementing 4-digit match IDs
- Latest 10 commentary entries cached in Redis

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB running on localhost:27017
- Redis running on localhost:6379

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm run start:dev
```

The backend will run on http://localhost:3001

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000

## API Endpoints

### Start a Match
```
POST /matches/start
Content-Type: application/json

{
  "team1": "Team A",
  "team2": "Team B"
}
```

### Add Commentary
```
POST /matches/:id/commentary
Content-Type: application/json

{
  "over": 1,
  "ball": 1,
  "eventType": "run",
  "description": "Single run taken"
}
```

### Get Match Details
```
GET /matches/:id
```

### Get All Ongoing Matches
```
GET /matches
```

## cURL Examples

Start a match:
```bash
curl -X POST http://localhost:3001/matches/start \
  -H "Content-Type: application/json" \
  -d '{"team1": "India", "team2": "Australia"}'
```

Add commentary:
```bash
curl -X POST http://localhost:3001/matches/1001/commentary \
  -H "Content-Type: application/json" \
  -d '{"over": 1, "ball": 1, "eventType": "boundary", "description": "Beautiful cover drive for four"}'
```

Get match details:
```bash
curl http://localhost:3001/matches/1001
```

## Database Schema

### Match Collection
```javascript
{
  matchId: Number, // Auto-incremented 4-digit ID
  team1: String,
  team2: String,
  status: String, // 'ongoing', 'completed'
  startTime: Date,
  commentary: [
    {
      over: Number,
      ball: Number,
      eventType: String, // 'run', 'wicket', 'wide', etc.
      description: String,
      timestamp: Date
    }
  ]
}
```

### Counter Collection
```javascript
{
  name: String, // 'matchId'
  value: Number // Current counter value
}
```

## Real-time Communication

The application uses Socket.IO for real-time updates. When commentary is added, it's broadcast to all connected clients listening to the specific match channel: `match-{matchId}-commentary`.

## Redis Caching

The latest 10 commentary entries for each match are cached in Redis with the key pattern: `match:{matchId}:commentary`.