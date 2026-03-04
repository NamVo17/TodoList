# Todo App Backend API

Production-ready Todo API built with Node.js, Express, and Supabase.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account

### Installation

```bash
cd backend
npm install
```

### Environment Setup

Create `.env` file in backend folder:

```env
# Supabase Configuration (Get from Supabase Dashboard)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key

# Server Configuration
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5174
```

### Database Setup (Supabase)

1. Go to [Supabase Dashboard](https://supabase.com)
2. Create new project
3. Open SQL Editor and run this query:

```sql
-- Create tasks table
CREATE TABLE tasks (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  category VARCHAR(50) DEFAULT 'Work',
  priority VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_tasks_completed ON tasks(completed);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
```

4. Enable Row-Level Security (optional but recommended)

### Running Development Server

```bash
npm run dev
```

Server starts at `http://localhost:5000`

### Running Production Server

```bash
npm start
```

## 📚 API Endpoints

### Get All Tasks
```bash
GET /api/tasks
GET /api/tasks?status=all       # All tasks (default)
GET /api/tasks?status=active    # Only incomplete
GET /api/tasks?status=completed # Only completed
```

**Response:**
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "Task title",
      "description": "Task description",
      "completed": false,
      "category": "Work",
      "priority": "High",
      "created_at": "2024-02-21T10:00:00Z",
      "updated_at": "2024-02-21T10:00:00Z"
    }
  ]
}
```

### Get Single Task
```bash
GET /api/tasks/:id
```

### Create Task
```bash
POST /api/tasks
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Buy milk and eggs",
  "category": "Personal",
  "priority": "Medium"
}
```

### Update Task
```bash
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "New title",
  "completed": true,
  "priority": "High"
}
```

### Toggle Task Completion
```bash
PATCH /api/tasks/:id/toggle
```

### Delete Task
```bash
DELETE /api/tasks/:id
```

### Get Statistics
```bash
GET /api/tasks/stats
```

**Response:**
```json
{
  "success": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "total": 10,
    "completed": 3,
    "active": 7,
    "percentage": 30
  }
}
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── env.js          # Environment variables
│   │   └── supabase.js     # Supabase client setup
│   ├── controllers/
│   │   └── taskController.js # Task logic
│   ├── middlewares/
│   │   ├── errorHandler.js   # Error handling
│   │   └── validation.js     # Data validation
│   ├── routes/
│   │   └── tasks.js        # Task routes
│   └── utils/
│       └── response.js     # Response formatter
├── server.js               # Entry point
├── package.json
└── .env                    # Environment variables
```

## 🔒 Security Features

- ✅ CORS protection
- ✅ Input validation
- ✅ Error handling
- ✅ Request logging
- ✅ Supabase Row-Level Security ready

## 🐛 Troubleshooting

**Connection Error:**
- Check Supabase URL and Key
- Ensure `.env` file exists
- Verify internet connection

**CORS Error:**
- Ensure `CORS_ORIGIN` matches frontend URL
- Check if backend is running

**Port Already in Use:**
```bash
# Kill process on port 5000
lsof -ti :5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000    # Windows
```

## 📝 Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "message": "Human readable message",
  "data": {},
  "error": "Error message (if applicable)"
}
```

## 🚀 Deployment

### Heroku
```bash
git push heroku main
```

### Railway.app, Render, or Vercel
Follow platform-specific deployment guides

## 📞 Support

For issues or questions, refer to:
- [Supabase Docs](https://supabase.com/docs)
- [Express Docs](https://expressjs.com)
- [CORS Documentation](https://enable-cors.org)

