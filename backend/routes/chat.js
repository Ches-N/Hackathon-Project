import express from 'express';
import { store } from '../data/store.js';
import { AIParser } from '../services/aiParser.js';
import { Scheduler } from '../services/scheduler.js';

const router = express.Router();
const aiParser = new AIParser();

router.post('/', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }
  
  // Parse the message
  const parsed = aiParser.parse(message, store.getTasks());
  
  // Handle different intents
  let response = { message: '', events: [], tasks: [] };
  
  // Always get current schedule
  const scheduler = new Scheduler(
    store.getTasks(),
    store.getEvents(),
    store.getAvailability()
  );
  
  if (parsed.intent === 'reorganize') {
    // Update mentioned tasks if needed
    if (parsed.timeConstraints.before) {
      const newDeadline = aiParser.dayNameToDate(parsed.timeConstraints.before);
      parsed.mentionedTasks.forEach(task => {
        store.updateTask(task.id, { deadline: newDeadline });
      });
    }
    
    const result = scheduler.schedule();
    
    if (result.success) {
      response.message = `I've reorganized your schedule. ${parsed.mentionedTasks.length} tasks have been rescheduled.`;
      response.events = result.events;
    } else {
      response.message = `I couldn't fully reorganize your schedule: ${result.errors.join(', ')}`;
      response.events = result.events;
      response.errors = result.errors;
    }
  } else if (parsed.intent === 'move') {
    if (parsed.mentionedTasks.length > 0 && parsed.timeConstraints.targetDay) {
      const newDeadline = aiParser.dayNameToDate(parsed.timeConstraints.targetDay);
      parsed.mentionedTasks.forEach(task => {
        store.updateTask(task.id, { deadline: newDeadline });
      });
      
      const result = scheduler.schedule();
      
      response.message = `Moved ${parsed.mentionedTasks[0].title} to ${parsed.timeConstraints.targetDay}.`;
      response.events = result.events;
    } else {
      response.message = "I couldn't understand which task to move or when.";
      response.events = scheduler.schedule().events;
    }
  } else if (parsed.intent === 'add_time') {
    if (parsed.mentionedTasks.length > 0 && parsed.timeConstraints.hours) {
      const task = parsed.mentionedTasks[0];
      store.updateTask(task.id, { 
        durationHours: task.durationHours + parsed.timeConstraints.hours 
      });
      
      const result = scheduler.schedule();
      
      response.message = `Added ${parsed.timeConstraints.hours} hours to ${task.title}.`;
      response.events = result.events;
    } else {
      response.message = "I couldn't understand the time requirement.";
      response.events = scheduler.schedule().events;
    }
  } else if (parsed.intent === 'complete_task') {
    if (parsed.mentionedTasks.length > 0) {
      parsed.mentionedTasks.forEach(task => {
        store.updateTask(task.id, { isCompleted: true });
      });
      
      const result = scheduler.schedule();
      
      response.message = `Marked ${parsed.mentionedTasks.length} task(s) as complete.`;
      response.events = result.events;
    }
  } else {
    // Unknown intent - still return current schedule
    response.message = "I'm not sure what you want me to do. Try: 'Reorganize my week' or 'Move math assignment to tomorrow'.";
    response.events = scheduler.schedule().events;
  }
  
  response.tasks = store.getTasks();
  res.json(response);
});

// Crisis mode endpoint
router.post('/crisis', (req, res) => {
  const scheduler = new Scheduler(
    store.getTasks(),
    store.getEvents(),
    store.getAvailability()
  );
  
  const analysis = scheduler.analyzeWorkload();
  res.json(analysis);
});

// Schedule endpoint
router.get('/schedule', (req, res) => {
  const tasks = store.getTasks();
  const fixedEvents = store.getEvents();
  
  // Create events from tasks based on their scheduledDate
  const taskEvents = tasks
    .filter(t => !t.isCompleted && t.scheduledDate)
    .map(t => {
      const startTime = new Date(t.scheduledDate);
      const endTime = new Date(startTime);
      endTime.setHours(endTime.getHours() + t.durationHours);
      
      return {
        id: `task-${t.id}`,
        title: t.title,
        startTime: startTime,
        endTime: endTime,
        isFixed: false,
        taskId: t.id,
        priority: t.priority
      };
    });
  
  const allEvents = [...fixedEvents, ...taskEvents];
  
  res.json({
    success: true,
    events: allEvents,
    errors: []
  });
});

export default router;
