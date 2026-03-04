# TaskFlow - Frontend

React frontend for TaskFlow Todo application with API integration, advanced state management, and production-ready UI.

## 🎯 Features

- ✨ **Modern UI** with dark mode support and smooth animations
- ✅ **Complete task management** (add, edit, delete, toggle completion)
- 📊 **Real-time statistics** with visual progress indicators
- 🏷️ **Task organization** by categories (Work, Personal, Daily)
- 🔔 **Filter tasks** by status (All, Active, Completed)
- ⚡ **Fast performance** with Vite and React
- 📱 **Fully responsive** design (mobile, tablet, desktop)
- 🎨 **Loading states**, empty states, and error alerts
- 🔔 **Toast notifications** for user feedback
- 🌙 **Dark mode toggle** with system preference detection
- 🔄 **Real-time sync** with backend API
- 📝 **Task detail editor** with modal interface

## 📋 Quick Links

- 🚀 [Full Setup Guide](./SETUP_GUIDE.md) - Complete step-by-step setup
- 📚 [Full-Stack README](./FULLSTACK_README.md) - Project overview
- 🔌 [Backend API](./backend/README.md) - API documentation
- 📁 [Project Structure](./STRUCTURE.md) - Directory guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Backend API running on `http://localhost:5000`
- See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for complete setup

### Installation

```bash
# Install dependencies
npm install

# Create .env file
echo VITE_API_URL=http://localhost:5000/api > .env

# Start development server
npm run dev
```

Open `http://localhost:5174` - App will auto-refresh on changes!

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Sidebar/        # Navigation sidebar
│   ├── Header/         # Top header
│   ├── TaskList/       # Task display
│   │   ├── TaskList.jsx
│   │   └── TaskItem.jsx
│   ├── TaskDetail/     # Task editor modal
│   ├── QuickAdd/       # Add task input
│   ├── RightPanel/     # Stats panel
│   ├── Notifications/  # Toast, Loading, Empty state
│   └── Layout/         # Layout wrapper
├── pages/
│   └── Dashboard.jsx   # Main page
├── context/            # State management
│   ├── TaskContext.jsx
│   └── ThemeContext.jsx
├── hooks/              # Custom hooks
│   ├── useTasks.js
│   └── useTheme.js
├── services/
│   └── api.js          # API client
├── utils/
│   ├── constants.js
│   └── helpers.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## 🎨 Main Components

### Dashboard (`pages/Dashboard.jsx`)
Main page with filter controls, task list, and loading/empty states.

**Features:**
- Filter buttons (All/Active/Completed)
- Dynamic title based on selected filter
- Error alert with dismiss
- Loading spinner
- Empty state message
- Task list + Quick add input

### TaskList & TaskItem (`components/TaskList/`)
Task list container and individual task items.

**TaskItem features:**
- Checkbox to toggle completion
- Clickable title to edit (opens modal)
- Category & priority badges
- Edit and delete buttons on hover
- Hover animations

### TaskDetailModal (`components/TaskDetail/`)
Full-featured task editor modal.

**Sub-components:**
- **TaskDetailHeader**: Title, share, more, close buttons  
- **TaskDetailContent**: Title, description, sub-tasks
- **TaskDetailSidebar**: Assignee, due date, priority, activity log
- **TaskDetailFooter**: Delete, Cancel, Save buttons

### RightPanel (`components/RightPanel/`)
Statistics and tips sidebar.

**Sub-components:**
- **ProgressCard**: Circular progress indicator
- **UpcomingDeadlines**: Deadline timeline
- Productivity tips

### Notifications (`components/Notifications/`)
User feedback components.

**Components:**
- **ToastContainer**: Toast message display
- **LoadingSpinner**: Loading indicator
- **EmptyState**: No tasks message
- **ErrorAlert**: Error message display

## 🔌 API Integration

### API Service (`src/services/api.js`)

```javascript
import { taskAPI } from '../services/api'

// Fetch tasks (auto-filtered by status)
const response = await taskAPI.getTasks('all')      // All tasks
const response = await taskAPI.getTasks('active')   // Active only
const response = await taskAPI.getTasks('completed') // Completed

// Create task
const newTask = await taskAPI.createTask({
  title: 'Buy milk',
  category: 'Personal',
  description: 'For morning coffee'
})

// Update task
await taskAPI.updateTask(taskId, {
  title: 'New title',
  completed: true,
  priority: 'High'
})

// Toggle completion
await taskAPI.toggleTask(taskId)

// Delete task
await taskAPI.deleteTask(taskId)

// Get statistics
const stats = await taskAPI.getStats()
// Returns: { total, completed, active, percentage }
```

### Error Handling

All API calls include try-catch with toast notifications:

```javascript
try {
  await taskAPI.createTask(taskData)
  window.showToast?.('Task created!', 'success')
} catch (err) {
  window.showToast?.(err.message, 'error')
}
```

## 📊 State Management

### Context API

**TaskContext** manages:
- `tasks` - All tasks array
- `loading` - Loading state
- `error` - Error message
- `activeFilter` - Current filter
- `stats` - Task statistics
- `selectedTaskId` - Selected task for modal
- `isTaskDetailOpen` - Modal open state

**Actions:**
- `addTask(data)` - Create new task
- `updateTask(id, updates)` - Update task
- `deleteTask(id)` - Delete task
- `toggleTask(id)` - Toggle completion
- `setActiveFilter(filter)` - Change filter
- `openTaskDetail(id)` - Open modal
- `closeTaskDetail()` - Close modal

**ThemeContext** manages:
- `isDark` - Dark mode state
- `toggleTheme()` - Switch theme

### Custom Hooks

**useTasks()**
```javascript
import { useTasks } from '../hooks/useTasks'

function Component() {
  const { 
    tasks,        // All tasks
    loading,      // Loading state
    error,        // Error message
    addTask,      // Create task
    deleteTask,   // Delete task
    stats         // Statistics
  } = useTasks()
}
```

**useTheme()**
```javascript
import { useTheme } from '../hooks/useTheme'

function Component() {
  const { isDark, toggleTheme } = useTheme()
}
```

## 🎨 Styling

### Tailwind CSS
- Custom colors in `tailwind.config.js`
- Dark mode support with `dark:` prefix
- Responsive classes
- Smooth transitions

### Custom Scrollbar
```css
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; }
```

### Icons
Material Symbols (Google) - Used via `<span class="material-symbols-outlined">`

## 🌙 Dark Mode

- Enabled by default
- Toggle via moon icon in header
- System preference detection available
- All components styled for dark theme
- Smooth transitions between modes

## 📱 Responsive Design

**Mobile (320px+)**
- Single column layout
- Full-width components
- Stacked sidebar and panels
- Touch-friendly buttons

**Tablet (768px+)**
- 2-column layout
- Sidebar reduced width
- Right panel visible

**Desktop (1024px+)**
- 3-column layout
- Full sidebar
- Full right panel
- Optimal spacing

## 🛠️ Build & Deploy

### Development

```bash
npm run dev     # Start dev server at http://localhost:5174
npm run lint    # Run ESLint
npm run build   # Production build
npm run preview # Preview production build
```

### Production Build

```bash
npm run build
# Creates optimized dist/ folder

npm run preview
# Test production build locally
```

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
# Follow prompts, auto-detects Vite project
```

### Deploy to Netlify

```bash
npm run build
# Drag dist/ folder to Netlify
# Or connect GitHub repo for auto-deploy
```

### Environment Variables

Create `.env.production` for production:
```env
VITE_API_URL=https://your-api.com/api
```

## 📝 Code Guidelines

### Component Structure

```jsx
// Import hooks first
import React, { useState } from 'react'
import { useTasks } from '../hooks/useTasks'

// Component with props
const MyComponent = ({ title, onClose }) => {
  // State
  const { tasks } = useTasks()
  const [count, setCount] = useState(0)

  // Handlers
  const handleClick = () => {
    // Logic here
  }

  // Render
  return (
    <div>
      {/* JSX here */}
    </div>
  )
}

export default MyComponent
```

### Error Handling Pattern

```jsx
const handleAction = async () => {
  try {
    setIsLoading(true)
    const result = await apiCall()
    window.showToast?.('Success!', 'success')
    return result
  } catch (err) {
    const message = err.message || 'Operation failed'
    window.showToast?.(message, 'error')
    setError(message)
  } finally {
    setIsLoading(false)
  }
}
```

## 🐛 Troubleshooting

### API Connection Error

**Problem:** "Cannot GET /api/tasks"

**Solutions:**
1. Check backend is running: `npm run dev` in backend folder
2. Verify `.env` has correct `VITE_API_URL`
3. Check browser console (F12) for error details
4. Verify Supabase connection in backend logs

### Styles Not Loading

**Problem:** Tailwind styles not applied

**Solutions:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh: Ctrl+Shift+R
3. Rebuild: `npm run build` then `npm run preview`
4. Check `tailwind.config.js` exists

### Port Already in Use

**Problem:** "Port 5174 already in use"

```bash
# Kill process
lsof -ti :5174 | xargs kill -9      # macOS/Linux
netstat -ano | findstr :5174         # Windows
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 🔗 Dependencies

- **react**: ^18.2.0 - UI library
- **react-dom**: ^18.2.0 - React DOM
- **tailwindcss**: ^3.4.1 - Styling
- **vite**: ^5.0.8 - Build tool
- **@vitejs/plugin-react**: ^4.2.1 - React plugin

## 📚 Documentation

- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Context API](https://react.dev/reference/react/useContext)
- [React Hooks](https://react.dev/reference/react/hooks)

## ✅ Checklist

Before deploying to production:

- [ ] Backend API working
- [ ] Environment variables set
- [ ] All features tested
- [ ] No console errors
- [ ] Dark mode works
- [ ] Responsive on mobile
- [ ] Toast notifications working
- [ ] Error cases handled
- [ ] Loading states visible
- [ ] Production build successful

## 📄 License

MIT License - Open source and free to use

---

**Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: February 2024

