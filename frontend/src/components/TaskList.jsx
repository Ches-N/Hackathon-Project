import { useState } from 'react';

function TaskList({ tasks, onAddTask, onToggleTask, onUpdateTask, onDeleteTask }) {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    scheduledDate: '',
    deadline: '',
    durationHours: 1,
    priority: 2,
    isFlexible: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTask) {
      onUpdateTask(editingTask.id, {
        ...formData,
        scheduledDate: new Date(formData.scheduledDate),
        deadline: new Date(formData.deadline)
      });
      setEditingTask(null);
    } else {
      onAddTask({
        ...formData,
        scheduledDate: new Date(formData.scheduledDate),
        deadline: new Date(formData.deadline),
        isCompleted: false
      });
    }
    setFormData({
      title: '',
      scheduledDate: '',
      deadline: '',
      durationHours: 1,
      priority: 2,
      isFlexible: false
    });
    setShowForm(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      scheduledDate: new Date(task.scheduledDate).toISOString().slice(0, 16),
      deadline: new Date(task.deadline).toISOString().slice(0, 16),
      durationHours: task.durationHours,
      priority: task.priority,
      isFlexible: task.isFlexible || false
    });
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setFormData({
      title: '',
      scheduledDate: '',
      deadline: '',
      durationHours: 1,
      priority: 2,
      isFlexible: false
    });
    setShowForm(false);
  };

  const getPriorityLabel = (priority) => {
    if (priority === 3) return '🔴 High';
    if (priority === 2) return '🟡 Medium';
    return '🟢 Low';
  };

  const incompleteTasks = tasks.filter(t => !t.isCompleted);
  const completedTasks = tasks.filter(t => t.isCompleted);

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">📝 Tasks</h2>
        <button
          onClick={() => { setShowForm(!showForm); setEditingTask(null); }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
        >
          {showForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-4 p-3 bg-gray-50 rounded">
          <input
            type="text"
            placeholder="Task title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-2 border rounded mb-2"
            required
          />
          
          <div className="mb-2">
            <label className="text-xs text-gray-600">Scheduled Date (when to do it)</label>
            <input
              type="datetime-local"
              value={formData.scheduledDate}
              onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          
          <div className="mb-2">
            <label className="text-xs text-gray-600">Deadline (due date)</label>
            <input
              type="datetime-local"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div>
              <label className="text-xs text-gray-600">Duration (hours)</label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={formData.durationHours}
                onChange={(e) => setFormData({ ...formData, durationHours: parseFloat(e.target.value) })}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div>
              <label className="text-xs text-gray-600">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                className="w-full p-2 border rounded"
              >
                <option value={1}>Low</option>
                <option value={2}>Medium</option>
                <option value={3}>High</option>
              </select>
            </div>
          </div>
          
          <label className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={formData.isFlexible}
              onChange={(e) => setFormData({ ...formData, isFlexible: e.target.checked })}
              className="mr-2"
            />
            <span className="text-sm">Flexible scheduling</span>
          </label>
          
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded"
          >
            {editingTask ? 'Update Task' : 'Add Task'}
          </button>
          {editingTask && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded mt-2"
            >
              Cancel Edit
            </button>
          )}
        </form>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="text-center text-gray-500 py-4">No tasks yet. Add one to get started!</div>
        ) : (
          <>
            {incompleteTasks.map(task => (
              <div key={task.id} className="border rounded p-2 hover:bg-gray-50">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => onToggleTask(task.id)}
                    className="mt-1 mr-2"
                  />
                  <div className="flex-1 cursor-pointer" onClick={() => handleEditTask(task)}>
                    <div className="font-semibold">{task.title}</div>
                    <div className="text-xs text-gray-600">
                      Scheduled: {new Date(task.scheduledDate).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-600">
                      Due: {new Date(task.deadline).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-600">
                      {task.durationHours}h • {getPriorityLabel(task.priority)}
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}

            {completedTasks.length > 0 && (
              <>
                <div className="text-sm font-semibold text-gray-500 mt-4">Completed</div>
                {completedTasks.map(task => (
                  <div key={task.id} className="border rounded p-2 bg-gray-100 opacity-60">
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        checked={task.isCompleted}
                        onChange={() => onToggleTask(task.id)}
                        className="mt-1 mr-2"
                      />
                      <div className="flex-1">
                        <div className="font-semibold line-through">{task.title}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default TaskList;
