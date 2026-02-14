// Scheduling engine
export class Scheduler {
  constructor(tasks, events, availability) {
    this.tasks = tasks;
    this.events = events;
    this.availability = availability;
  }

  // Main scheduling function
  schedule() {
    const scheduledEvents = [...this.events.filter(e => e.isFixed)];
    const flexibleTasks = this.tasks.filter(t => !t.isCompleted && t.isFlexible);
    
    // Sort tasks by priority and deadline
    const sortedTasks = this.sortTasks(flexibleTasks);
    
    const errors = [];
    
    for (const task of sortedTasks) {
      const slots = this.findAvailableSlots(task, scheduledEvents);
      
      if (slots.length === 0) {
        errors.push(`Cannot schedule "${task.title}" - no available time before deadline`);
        continue;
      }
      
      // Add task blocks to scheduled events
      scheduledEvents.push(...slots);
    }
    
    return {
      success: errors.length === 0,
      events: scheduledEvents,
      errors
    };
  }

  // Sort tasks by deadline (earliest first), then priority (highest first)
  sortTasks(tasks) {
    return [...tasks].sort((a, b) => {
      const deadlineDiff = new Date(a.deadline) - new Date(b.deadline);
      if (deadlineDiff !== 0) return deadlineDiff;
      return b.priority - a.priority;
    });
  }

  // Find available time slots for a task
  findAvailableSlots(task, scheduledEvents) {
    const slots = [];
    let remainingHours = task.durationHours;
    const deadline = new Date(task.deadline);
    
    // Start from today
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    
    // Iterate through days until deadline
    for (let day = new Date(startDate); day < deadline && remainingHours > 0; day.setDate(day.getDate() + 1)) {
      const daySlots = this.findDaySlots(day, scheduledEvents, remainingHours);
      
      for (const slot of daySlots) {
        if (remainingHours <= 0) break;
        
        const slotDuration = (slot.endTime - slot.startTime) / (1000 * 60 * 60);
        const allocatedHours = Math.min(slotDuration, remainingHours);
        
        const eventEnd = new Date(slot.startTime);
        eventEnd.setHours(eventEnd.getHours() + allocatedHours);
        
        slots.push({
          id: `${task.id}-${slots.length}`,
          title: task.title,
          startTime: slot.startTime,
          endTime: eventEnd,
          isFixed: false,
          taskId: task.id,
          priority: task.priority
        });
        
        remainingHours -= allocatedHours;
      }
    }
    
    return remainingHours > 0 ? [] : slots;
  }

  // Find available slots in a single day
  findDaySlots(day, scheduledEvents, maxHours) {
    const slots = [];
    const dayStart = new Date(day);
    dayStart.setHours(this.availability.startHour, 0, 0, 0);
    
    const dayEnd = new Date(day);
    dayEnd.setHours(this.availability.endHour, 0, 0, 0);
    
    // Get events for this day
    const dayEvents = scheduledEvents
      .filter(e => this.isSameDay(new Date(e.startTime), day))
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    
    // Check daily work hours already scheduled
    const workHoursScheduled = dayEvents
      .filter(e => !e.isFixed)
      .reduce((sum, e) => sum + (new Date(e.endTime) - new Date(e.startTime)) / (1000 * 60 * 60), 0);
    
    const remainingDailyHours = Math.min(
      this.availability.maxDailyWorkHours - workHoursScheduled,
      maxHours
    );
    
    if (remainingDailyHours <= 0) return slots;
    
    let currentTime = dayStart;
    let allocatedHours = 0;
    
    for (const event of dayEvents) {
      const eventStart = new Date(event.startTime);
      
      if (currentTime < eventStart) {
        const gapHours = (eventStart - currentTime) / (1000 * 60 * 60);
        const useHours = Math.min(gapHours, remainingDailyHours - allocatedHours);
        
        if (useHours >= 0.5) { // Minimum 30-minute blocks
          const slotEnd = new Date(currentTime);
          slotEnd.setHours(slotEnd.getHours() + useHours);
          
          slots.push({
            startTime: new Date(currentTime),
            endTime: slotEnd
          });
          
          allocatedHours += useHours;
        }
      }
      
      currentTime = new Date(Math.max(currentTime, new Date(event.endTime)));
      
      if (allocatedHours >= remainingDailyHours) break;
    }
    
    // Check remaining time after last event
    if (currentTime < dayEnd && allocatedHours < remainingDailyHours) {
      const gapHours = (dayEnd - currentTime) / (1000 * 60 * 60);
      const useHours = Math.min(gapHours, remainingDailyHours - allocatedHours);
      
      if (useHours >= 0.5) {
        const slotEnd = new Date(currentTime);
        slotEnd.setHours(slotEnd.getHours() + useHours);
        
        slots.push({
          startTime: new Date(currentTime),
          endTime: slotEnd
        });
      }
    }
    
    return slots;
  }

  isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
  }

  // Analyze workload for crisis mode
  analyzeWorkload() {
    const now = new Date();
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    const upcomingTasks = this.tasks.filter(t => 
      !t.isCompleted && 
      new Date(t.deadline) <= nextWeek &&
      new Date(t.deadline) >= now
    );
    
    const totalHours = upcomingTasks.reduce((sum, t) => sum + t.durationHours, 0);
    const daysAvailable = Math.ceil((nextWeek - now) / (1000 * 60 * 60 * 24));
    const avgHoursPerDay = totalHours / daysAvailable;
    
    const isOverloaded = avgHoursPerDay > this.availability.maxDailyWorkHours;
    
    return {
      isOverloaded,
      totalHours,
      daysAvailable,
      avgHoursPerDay,
      upcomingTasks: upcomingTasks.map(t => ({
        title: t.title,
        deadline: t.deadline,
        hours: t.durationHours,
        priority: t.priority
      })),
      suggestion: isOverloaded 
        ? 'You are overloaded. Consider: 1) Extending deadlines, 2) Reducing task scope, 3) Asking for help'
        : 'Your schedule is manageable. Stay focused!'
    };
  }
}
