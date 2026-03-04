# Supabase Database Setup Guide

Complete guide to create and configure your TodoFlow database on Supabase.

## 📋 Step 1: Create Supabase Project

### 1.1 Go to Supabase Website
- Visit [https://supabase.com](https://supabase.com)
- Click **"Sign In"** (or create account if new)

### 1.2 Create New Project
1. Click **"New Project"** button (top right)
2. Fill in project details:
   - **Project Name**: `TodoFlow` (or any name)
   - **Database Password**: Create strong password (save this!)
   - **Region**: Choose closest to you (e.g., `Southeast Asia`)
3. Click **"Create new project"** button
4. Wait 2-3 minutes for project initialization

### 1.3 Get Your Credentials
Once project is created, go to **Settings → API** to find:
1. **SUPABASE_URL**: Under "Project URL"
   ```
   https://your-project-ref.supabase.co
   ```
2. **SUPABASE_ANON_KEY**: Under "anon public"
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

**Save these! You'll need them for .env**

---

## 🗄️ Step 2: Create Database Tables

### 2.1 Open SQL Editor
1. In Supabase dashboard, left sidebar → **"SQL Editor"**
2. Click **"New Query"** or **"New SQL"** button
3. Name the query: `Create tasks table`

### 2.2 Copy & Paste SQL Schema

Paste this complete SQL code:

```sql
-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  category VARCHAR(50) DEFAULT 'Work',
  priority VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);

-- Optional: Enable Row-Level Security
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Optional: Allow all users to read/write (use auth in production)
CREATE POLICY "Allow all for tasks" ON tasks
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

### 2.3 Execute SQL
1. Click **"Run"** button (or Ctrl+Enter)
2. You should see: **"Success! No rows returned"**
3. Table is created! ✅

### 2.4 Verify Table Creation
1. Left sidebar → **"Table Editor"**
2. You should see **"tasks"** table listed
3. Click it to view empty table with columns:
   - `id` (primary key)
   - `title` (text, required)
   - `description` (text)
   - `completed` (boolean)
   - `category` (text)
   - `priority` (text)
   - `created_at` (timestamp)
   - `updated_at` (timestamp)

---

## ⚙️ Step 3: Configure Backend Environment

### 3.1 Create `.env` File in Backend

Create file: `backend/.env`

```env
# Supabase Configuration
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Server Configuration
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5174
```

Replace the values with your credentials from Step 1.3!

### 3.2 Update Credentials in Config File

Also update `backend/src/config/supabase.js`:

Find these lines (around line 4-5):
```javascript
const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'your-key-here'
```

You can either:
1. **Option A**: Keep as-is and use `.env` file (recommended)
2. **Option B**: Replace directly with your credentials

---

## ⚙️ Step 4: Configure Frontend Environment

### 4.1 Create `.env` File in Frontend

Create file: `TodoList/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

(Port 5000 is where backend runs. Change if using different port)

---

## 🧪 Step 5: Test Connection

### 5.1 Install Backend Dependencies

```bash
cd backend
npm install
```

### 5.2 Test Database Connection

```bash
npm run dev
```

You should see in console:
```
✓ Supabase connected successfully
✓ Server running on http://localhost:5000
```

If you see error about "tasks" table not found, it means SQL wasn't executed. Go back to Step 2.

### 5.3 Test API Endpoint

Open browser, visit:
```
http://localhost:5000/api/tasks
```

You should see:
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": []
}
```

Empty array is OK! You haven't created tasks yet.

---

## 5️⃣ Step 6: Start Frontend

### 6.1 Install Dependencies

```bash
cd TodoList
npm install
```

### 6.2 Start Development Server

```bash
npm run dev
```

### 6.3 Visit App

Open browser:
```
http://localhost:5174
```

You should see the TodoFlow app! ✅

---

## ✅ Step 7: Test Full Flow

### Create a Task
1. Type task title: **"Buy groceries"**
2. Select category: **"Personal"**
3. Press Enter or click Add button
4. Task appears in list ✅

### Toggle Task
1. Click checkbox next to task
2. Task marks as complete ✅

### View Stats
1. Right panel shows: **1 Complete, 1 Total, 100%**  ✅

### Delete Task
1. Hover over task → Click Delete
2. Confirm deletion
3. Task removed ✅

### Check Database
1. Go to Supabase dashboard
2. Table Editor → tasks table
3. You should see your created task! ✅

---

## 🐛 Troubleshooting

### Error: "Cannot find table tasks"

**Problem**: SQL wasn't executed properly

**Solution**:
1. Go to Supabase dashboard → SQL Editor
2. Create new query
3. Paste SQL code with `IF NOT EXISTS` (provided above)
4. Click Run
5. Verify in Table Editor

### Error: "CORS policy: Cross-Origin request blocked"

**Problem**: Frontend and backend on different ports

**Solution**:
- Already configured in `backend/src/server.js`
- Ensure `CORS_ORIGIN=http://localhost:5174` in `.env`

### Error: "Invalid API Key"

**Problem**: Wrong Supabase credentials

**Solution**:
1. Double-check SUPABASE_URL and SUPABASE_ANON_KEY
2. Make sure keys don't have extra spaces
3. Copy-paste directly from dashboard, don't type manually

### API returns empty response but no data

**Problem**: Connection works but something else wrong

**Solution**:
1. Check .env file is in backend root
2. Check backend console for errors
3. Restart backend: `npm run dev`

### Frontend shows "Cannot reach API"

**Problem**: Backend not running or wrong URL

**Solution**:
1. Start backend: `cd backend && npm run dev`
2. Check `.env` has correct URL
3. Visit http://localhost:5000/api/tasks to verify

---

## 📚 Next Steps

After successful setup:

1. **Deploy Backend** → Railway, Render, or Heroku
2. **Deploy Frontend** → Vercel or Netlify
3. **Update Production URLs** in `.env.production`
4. **Add User Authentication** (optional)
5. **Enable Row-Level Security policies** (for multi-user)

---

## 🔗 Useful Links

- [Supabase Dashboard](https://supabase.com/dashboard)
- [Supabase Docs](https://supabase.com/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [React Context API](https://react.dev/reference/react/useContext)
- [Express.js Docs](https://expressjs.com/)

---

## 📞 Need Help?

If something goes wrong:

1. Check backend console for error messages
2. Check browser console (F12) for frontend errors
3. Verify Supabase connection: `http://localhost:5000/health`
4. Check `.env` files have correct values
5. Restart both backend and frontend

**All set!** Your TodoFlow app is ready to use! 🎉
