// In-memory data store
const getTodayDate = () => {
  const today = new Date();
  today.setHours(10, 0, 0, 0);
  return today;
};

const getDateInDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(10, 0, 0, 0);
  return date;
};

let tasks = [
  {
    id: '1',
    title: 'Math Assignment',
    scheduledDate: getTodayDate(),
    deadline: getDateInDays(3),
    durationHours: 3,
    priority: 3,
    isCompleted: false,
    isFlexible: false
  },
  {
    id: '2',
    title: 'Physics Lab Report',
    scheduledDate: getDateInDays(2),
    deadline: getDateInDays(5),
    durationHours: 2,
    priority: 2,
    isCompleted: false,
    isFlexible: false
  }
];

const createEvent = (title, daysFromNow, startHour, endHour) => {
  const start = new Date();
  start.setDate(start.getDate() + daysFromNow);
  start.setHours(startHour, 0, 0, 0);
  
  const end = new Date();
  end.setDate(end.getDate() + daysFromNow);
  end.setHours(endHour, 0, 0, 0);
  
  return { start, end };
};

const mathClass = createEvent('Math Class', 0, 9, 10);
const physicsClass = createEvent('Physics Class', 1, 14, 15);

let events = [
  {
    id: 'e1',
    title: 'Math Class',
    startTime: mathClass.start,
    endTime: mathClass.end,
    isFixed: true
  },
  {
    id: 'e2',
    title: 'Physics Class',
    startTime: physicsClass.start,
    endTime: physicsClass.end,
    isFixed: true
  }
];

let availability = {
  startHour: 8,
  endHour: 22,
  maxDailyWorkHours: 6
};

export const store = {
  getTasks: () => tasks,
  getTask: (id) => tasks.find(t => t.id === id),
  addTask: (task) => {
    tasks.push({ ...task, id: Date.now().toString() });
    return tasks[tasks.length - 1];
  },
  updateTask: (id, updates) => {
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updates };
      return tasks[index];
    }
    return null;
  },
  deleteTask: (id) => {
    tasks = tasks.filter(t => t.id !== id);
  },
  
  getEvents: () => events,
  addEvent: (event) => {
    events.push({ ...event, id: Date.now().toString() });
    return events[events.length - 1];
  },
  updateEvent: (id, updates) => {
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...updates };
      return events[index];
    }
    return null;
  },
  deleteEvent: (id) => {
    events = events.filter(e => e.id !== id);
  },
  
  getAvailability: () => availability,
  updateAvailability: (updates) => {
    availability = { ...availability, ...updates };
    return availability;
  }
};
