// AI Parser - simulates natural language understanding
// This can be replaced with Amazon Q or another LLM later

export class AIParser {
  parse(message, tasks) {
    const lowerMsg = message.toLowerCase();
    
    // Extract task mentions
    const mentionedTasks = this.extractTaskMentions(lowerMsg, tasks);
    
    // Detect intent
    const intent = this.detectIntent(lowerMsg);
    
    // Extract time constraints
    const timeConstraints = this.extractTimeConstraints(lowerMsg);
    
    // Extract priority changes
    const priorityChanges = this.extractPriorityChanges(lowerMsg);
    
    return {
      intent,
      mentionedTasks,
      timeConstraints,
      priorityChanges,
      requiresRescheduling: intent === 'reorganize' || intent === 'move' || intent === 'add_time'
    };
  }

  extractTaskMentions(message, tasks) {
    const mentioned = [];
    
    for (const task of tasks) {
      const titleWords = task.title.toLowerCase().split(' ');
      const hasMatch = titleWords.some(word => 
        word.length > 3 && message.includes(word)
      );
      
      if (hasMatch) {
        mentioned.push(task);
      }
    }
    
    return mentioned;
  }

  detectIntent(message) {
    if (message.includes('reorganize') || message.includes('reschedule') || message.includes("couldn't finish")) {
      return 'reorganize';
    }
    if (message.includes('move') || message.includes('shift')) {
      return 'move';
    }
    if (message.includes('need') && (message.includes('hours') || message.includes('time'))) {
      return 'add_time';
    }
    if (message.includes('add') || message.includes('create')) {
      return 'add_task';
    }
    if (message.includes('delete') || message.includes('remove') || message.includes('cancel')) {
      return 'delete_task';
    }
    if (message.includes('complete') || message.includes('done') || message.includes('finished')) {
      return 'complete_task';
    }
    
    return 'unknown';
  }

  extractTimeConstraints(message) {
    const constraints = {};
    
    // Extract deadline keywords
    const dayMatch = message.match(/(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|today)/i);
    if (dayMatch) {
      constraints.targetDay = dayMatch[1].toLowerCase();
    }
    
    // Extract "before X" patterns
    const beforeMatch = message.match(/before\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
    if (beforeMatch) {
      constraints.before = beforeMatch[1].toLowerCase();
    }
    
    // Extract hour requirements
    const hoursMatch = message.match(/(\d+)\s*hours?/i);
    if (hoursMatch) {
      constraints.hours = parseInt(hoursMatch[1]);
    }
    
    return constraints;
  }

  extractPriorityChanges(message) {
    if (message.includes('urgent') || message.includes('high priority')) {
      return 3;
    }
    if (message.includes('low priority')) {
      return 1;
    }
    if (message.includes('medium priority')) {
      return 2;
    }
    return null;
  }

  // Convert day name to date
  dayNameToDate(dayName) {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date();
    const currentDay = today.getDay();
    
    if (dayName === 'today') return today;
    if (dayName === 'tomorrow') {
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow;
    }
    
    const targetDay = days.indexOf(dayName);
    if (targetDay === -1) return null;
    
    const daysUntilTarget = (targetDay - currentDay + 7) % 7 || 7;
    const targetDate = new Date(today);
    targetDate.setDate(targetDate.getDate() + daysUntilTarget);
    targetDate.setHours(23, 59, 59, 999);
    
    return targetDate;
  }
}
