import { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import TaskList from './components/TaskList';
import ChatPanel from './components/ChatPanel';
import CrisisMode from './components/CrisisMode';
import { api } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCrisis, setShowCrisis] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [tasksData, scheduleData] = await Promise.all([
        api.getTasks(),
        api.getSchedule()
      ]);
      setTasks(tasksData);
      setEvents(scheduleData.events || []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (task) => {
    try {
      await api.addTask(task);
      await loadData();
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };

  const handleToggleTask = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      try {
        await api.updateTask(taskId, { isCompleted: !task.isCompleted });
        await loadData();
      } catch (error) {
        console.error('Failed to update task:', error);
      }
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    try {
      await api.updateTask(taskId, updates);
      await loadData();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.deleteTask(taskId);
      await loadData();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleChatMessage = async (message) => {
    try {
      const response = await api.sendChatMessage(message);
      if (response.tasks) setTasks(response.tasks);
      if (response.events) setEvents(response.events);
      return response.message;
    } catch (error) {
      console.error('Chat error:', error);
      return 'Sorry, something went wrong.';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">📚 AI Academic Calendar Assistant</h1>
      </header>

      <div className="container mx-auto p-4">
        <div className="mb-4">
          <button
            onClick={() => setShowCrisis(!showCrisis)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
          >
            🚨 I'm Overwhelmed
          </button>
        </div>

        {showCrisis && (
          <CrisisMode onClose={() => setShowCrisis(false)} />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <Calendar events={events} loading={loading} />
          </div>
          
          <div className="space-y-4">
            <TaskList 
              tasks={tasks} 
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
            
            <ChatPanel 
              onSendMessage={handleChatMessage}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
