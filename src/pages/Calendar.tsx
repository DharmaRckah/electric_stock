import React, { useState } from 'react';
import { PlusIcon, ChevronLeftIcon, ChevronRightIcon, CalendarIcon, ClockIcon, MapPinIcon, UsersIcon } from 'lucide-react';
export function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  // Mock data for events
  const events = [{
    id: 1,
    title: 'Team Meeting',
    date: '2023-05-22',
    time: '09:00 - 10:30',
    location: 'Conference Room A',
    attendees: ['John Smith', 'Sarah Miller', 'David Wilson'],
    type: 'meeting'
  }, {
    id: 2,
    title: 'Client Demo - PowerTech',
    date: '2023-05-22',
    time: '14:00 - 15:00',
    location: 'Online (Zoom)',
    attendees: ['Michael Chen', 'Lisa Wong', 'John Smith'],
    type: 'demo'
  }, {
    id: 3,
    title: 'Inventory Audit',
    date: '2023-05-24',
    time: '10:00 - 12:00',
    location: 'Warehouse',
    attendees: ['Emma Davis', 'Robert Johnson'],
    type: 'task'
  }, {
    id: 4,
    title: 'Supplier Meeting - Wire & Cable Co.',
    date: '2023-05-25',
    time: '11:00 - 12:00',
    location: 'Meeting Room B',
    attendees: ['John Smith', 'David Wilson'],
    type: 'meeting'
  }, {
    id: 5,
    title: 'Equipment Maintenance',
    date: '2023-05-26',
    time: '09:00 - 11:00',
    location: 'Production Floor',
    attendees: ['Robert Johnson', 'Jennifer Lee'],
    type: 'maintenance'
  }];
  // Helper functions for calendar
  const getDaysInMonth = date => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };
  const getFirstDayOfMonth = date => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };
  const getMonthName = date => {
    return date.toLocaleString('default', {
      month: 'long'
    });
  };
  const getEventsForDate = date => {
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return events.filter(event => event.date === dateString);
  };
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };
  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
  };
  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDayOfMonth = getFirstDayOfMonth(currentMonth);
  const monthName = getMonthName(currentMonth);
  const year = currentMonth.getFullYear();
  const todayEvents = getEventsForDate(selectedDate);
  const getEventTypeColor = type => {
    switch (type) {
      case 'meeting':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'demo':
        return 'bg-purple-100 border-purple-300 text-purple-800';
      case 'task':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'maintenance':
        return 'bg-green-100 border-green-300 text-green-800';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };
  const renderCalendarDays = () => {
    const days = [];
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-gray-200 bg-gray-50"></div>);
    }
    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayEvents = events.filter(event => event.date === dateString);
      const isToday = new Date().toDateString() === date.toDateString();
      const isSelected = selectedDate.toDateString() === date.toDateString();
      days.push(<div key={day} className={`h-24 border border-gray-200 p-1 overflow-hidden ${isToday ? 'bg-indigo-50' : ''} ${isSelected ? 'ring-2 ring-indigo-500' : ''}`} onClick={() => setSelectedDate(date)}>
          <div className="flex justify-between">
            <span className={`text-sm font-medium ${isToday ? 'text-indigo-600' : ''}`}>
              {day}
            </span>
            {dayEvents.length > 0 && <span className="text-xs bg-indigo-100 text-indigo-800 px-1 rounded">
                {dayEvents.length}
              </span>}
          </div>
          <div className="mt-1 space-y-1">
            {dayEvents.slice(0, 2).map((event, idx) => <div key={idx} className={`text-xs truncate px-1 py-0.5 rounded ${getEventTypeColor(event.type)}`}>
                {event.title}
              </div>)}
            {dayEvents.length > 2 && <div className="text-xs text-gray-500 pl-1">
                +{dayEvents.length - 2} more
              </div>}
          </div>
        </div>);
    }
    return days;
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Calendar & Schedule</h1>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50" onClick={goToToday}>
            Today
          </button>
          <button className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
            <PlusIcon size={18} className="mr-1" />
            Add Event
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button className="p-1 rounded-full hover:bg-gray-100" onClick={prevMonth}>
              <ChevronLeftIcon size={20} />
            </button>
            <h2 className="text-xl font-medium">
              {monthName} {year}
            </h2>
            <button className="p-1 rounded-full hover:bg-gray-100" onClick={nextMonth}>
              <ChevronRightIcon size={20} />
            </button>
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-md">
              Month
            </button>
            <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md">
              Week
            </button>
            <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md">
              Day
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 text-center text-sm text-gray-500 bg-gray-50 border-b border-gray-200">
          <div className="py-2">Sun</div>
          <div className="py-2">Mon</div>
          <div className="py-2">Tue</div>
          <div className="py-2">Wed</div>
          <div className="py-2">Thu</div>
          <div className="py-2">Fri</div>
          <div className="py-2">Sat</div>
        </div>
        <div className="grid grid-cols-7">{renderCalendarDays()}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium mb-4">
            Events for{' '}
            {selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric'
          })}
          </h3>
          {todayEvents.length > 0 ? <div className="space-y-4">
              {todayEvents.map(event => <div key={event.id} className={`p-4 rounded-lg border-l-4 ${getEventTypeColor(event.type)}`}>
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-medium">{event.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${getEventTypeColor(event.type)}`}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <ClockIcon size={16} className="mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPinIcon size={16} className="mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-start text-sm text-gray-600">
                      <UsersIcon size={16} className="mr-2 mt-0.5" />
                      <div>
                        <div>Attendees:</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {event.attendees.map((attendee, idx) => <span key={idx} className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                              {attendee}
                            </span>)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end space-x-2">
                    <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200">
                      Edit
                    </button>
                    <button className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200">
                      Cancel
                    </button>
                  </div>
                </div>)}
            </div> : <div className="text-center py-8 text-gray-500">
              <CalendarIcon size={48} className="mx-auto text-gray-400 mb-2" />
              <p>No events scheduled for this day.</p>
              <button className="mt-2 text-indigo-600 hover:text-indigo-800 font-medium">
                + Add new event
              </button>
            </div>}
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {events.slice(0, 5).map(event => <div key={event.id} className="flex items-start p-3 hover:bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full mr-3 ${event.type === 'meeting' ? 'bg-blue-100' : event.type === 'demo' ? 'bg-purple-100' : event.type === 'task' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                  {event.type === 'meeting' ? <UsersIcon size={16} className={event.type === 'meeting' ? 'text-blue-600' : event.type === 'demo' ? 'text-purple-600' : event.type === 'task' ? 'text-yellow-600' : 'text-green-600'} /> : event.type === 'demo' ? <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z" clipRule="evenodd" />
                    </svg> : event.type === 'task' ? <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                      <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                    </svg> : <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{event.title}</div>
                  <div className="text-xs text-gray-500">
                    {event.date} • {event.time}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {event.location}
                  </div>
                </div>
              </div>)}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium mb-2">Event Types</h4>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span>Meetings</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                <span>Demos</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                <span>Tasks</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span>Maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}