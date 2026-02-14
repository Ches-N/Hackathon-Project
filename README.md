# 📚 AI Academic Calendar Assistant

A hackathon-ready full-stack web application that helps students manage their academic schedule using AI-powered natural language commands.

## 🎯 Features

- **Weekly Calendar View**: Visual representation of your schedule
- **Smart Task Management**: Add tasks with deadlines, duration, and priority
- **AI Chat Interface**: Natural language commands to reorganize your schedule
- **Crisis Mode**: Analyze workload and get suggestions when overwhelmed
- **Intelligent Scheduling**: Automatically schedules flexible tasks around fixed events

## 🏗 Tech Stack

**Frontend:**
- React 18 with Hooks
- Tailwind CSS
- Vite

**Backend:**
- Node.js + Express
- In-memory storage
- RESTful API

## 📦 Installation

### Backend Setup

```bash
cd backend
npm install
npm start
```

Server runs on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🚀 Usage

### Adding Tasks

1. Click "+ Add Task" in the task panel
2. Fill in title, deadline, duration, and priority
3. Mark as flexible if it can be auto-scheduled

### Using AI Commands

Try these natural language commands:

- "I couldn't finish my math and physics assignments. Reorganize my week so they're done before Friday."
- "Move my history assignment to tomorrow."
- "I need 3 hours for biology before Thursday."

### Crisis Mode

Click "🚨 I'm Overwhelmed" to:
- Analyze upcoming workload
- See if you're overloaded
- Get actionable suggestions

## 📁 Project Structure

```
hackathon-project/
├── backend/
│   ├── server.js              # Express server
│   ├── routes/
│   │   ├── tasks.js           # Task CRUD endpoints
│   │   ├── events.js          # Event CRUD endpoints
│   │   └── chat.js            # AI chat & scheduling
│   ├── services/
│   │   ├── scheduler.js       # Core scheduling engine
│   │   └── aiParser.js        # NLP simulation (replaceable with LLM)
│   └── data/
│       └── store.js           # In-memory data store
└── frontend/
    └── src/
        ├── App.jsx            # Main app component
        ├── components/
        │   ├── Calendar.jsx   # Weekly calendar view
        │   ├── TaskList.jsx   # Task management
        │   ├── ChatPanel.jsx  # AI chat interface
        │   └── CrisisMode.jsx # Workload analysis
        └── services/
            └── api.js         # Backend API client
```

## 🧮 Scheduling Algorithm

The scheduler:
1. Treats fixed events as immovable
2. Sorts tasks by deadline, then priority
3. Finds available time slots
4. Respects daily work limits (6 hours default)
5. Ensures tasks complete before deadlines
6. Returns errors if scheduling is impossible

## 💬 AI Parser

The AI parser simulates natural language understanding:
- Intent detection (reorganize, move, add time, etc.)
- Task mention extraction
- Time constraint parsing
- Day name to date conversion

**Ready for LLM integration**: Replace `aiParser.js` with Amazon Q or any LLM API.

## 🎨 UI Components

- **Calendar**: 7-day weekly view with color-coded events
- **TaskList**: Add, view, and complete tasks
- **ChatPanel**: Natural language interface with quick commands
- **CrisisMode**: Workload analysis and suggestions

## 🔧 API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create event

### Chat
- `POST /api/chat` - Send AI command
- `POST /api/chat/crisis` - Get crisis analysis
- `GET /api/chat/schedule` - Get current schedule

## 🎓 Demo Data

The app comes with sample data:
- Math Assignment (3h, High priority)
- Physics Lab Report (2h, Medium priority)
- Fixed class events

## 🚀 Next Steps

1. **Connect Real LLM**: Replace aiParser with Amazon Q API
2. **Add Drag & Drop**: Implement task reordering
3. **Persistent Storage**: Add database (MongoDB, PostgreSQL)
4. **User Authentication**: Multi-user support
5. **Mobile Responsive**: Optimize for mobile devices
6. **Notifications**: Deadline reminders

## 📝 License

MIT - Built for hackathons!
