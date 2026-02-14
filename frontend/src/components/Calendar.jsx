import { useState, useEffect } from 'react';

function Calendar({ events, loading }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [days, setDays] = useState([]);

  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const monthDays = [];
    
    for (let i = 0; i < startDay; i++) {
      const day = new Date(year, month, -startDay + i + 1);
      monthDays.push({ date: day, isCurrentMonth: false });
    }
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
      monthDays.push({ date: new Date(year, month, i), isCurrentMonth: true });
    }
    
    const remaining = 42 - monthDays.length;
    for (let i = 1; i <= remaining; i++) {
      monthDays.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
    }
    
    setDays(monthDays);
  }, [currentDate]);

  const getEventsForDay = (day) => {
    if (!events || events.length === 0) return [];
    return events.filter(event => {
      if (!event || !event.startTime) return false;
      const eventDate = new Date(event.startTime);
      return eventDate.toDateString() === day.toDateString();
    }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getPriorityColor = (priority) => {
    if (priority === 3) return 'bg-red-100 border-red-400';
    if (priority === 2) return 'bg-yellow-100 border-yellow-400';
    return 'bg-green-100 border-green-400';
  };

  const nextPeriod = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const prevPeriod = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">📅 Calendar</h2>
      </div>

      <div className="flex justify-between items-center mb-4">
        <button onClick={prevPeriod} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">←</button>
        <div className="font-semibold">
          {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </div>
        <button onClick={nextPeriod} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">→</button>
      </div>
      
      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Updating schedule...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-semibold text-sm text-gray-600">{day}</div>
            ))}
          </div>

          <div className="grid gap-2 grid-cols-7">
            {days.map((dayObj, index) => {
              const day = dayObj.date;
              const dayEvents = getEventsForDay(day);
              const isToday = day.toDateString() === new Date().toDateString();
              const isCurrentMonth = dayObj.isCurrentMonth;
              
              return (
                <div 
                  key={index}
                  className={`border rounded-lg p-2 min-h-[100px] ${
                    isToday ? 'bg-blue-50 border-blue-400' : 'bg-gray-50'
                  } ${
                    !isCurrentMonth ? 'opacity-40' : ''
                  }`}
                >
                  <div className="font-semibold text-sm mb-2">
                    <div className="text-center">
                      {day.getDate()}
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    {dayEvents.map((event, idx) => (
                      <div 
                        key={idx}
                        className={`text-xs p-1 rounded border ${
                          event.isFixed 
                            ? 'bg-blue-100 border-blue-400' 
                            : getPriorityColor(event.priority)
                        }`}
                      >
                        <div className="font-semibold truncate">{event.title}</div>
                        <div className="text-gray-600">
                          {formatTime(event.startTime)} - {formatTime(event.endTime)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default Calendar;
