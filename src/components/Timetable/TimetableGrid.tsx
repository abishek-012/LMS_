import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useTimetable, ClassSession } from '../../context/TimetableContext';

const TimetableGrid: React.FC = () => {
  const { sessions, deleteSession } = useTimetable();
  const [selectedDay, setSelectedDay] = useState('Monday');
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = [1, 2, 3, 4, 5, 6, 7, 8];
  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM'
  ];

  const getSessionForSlot = (day: string, period: number): ClassSession | undefined => {
    return sessions.find(session => session.day === day && session.period === period);
  };

  const handleDeleteSession = (sessionId: string) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      deleteSession(sessionId);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Weekly Timetable</h2>
          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="block sm:hidden px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {days.map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Add Class
            </button>
          </div>
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
              {days.map(day => (
                <th key={day} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {periods.map((period, index) => (
              <tr key={period} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  <div>
                    <div>Period {period}</div>
                    <div className="text-xs text-gray-500">{timeSlots[index]}</div>
                  </div>
                </td>
                {days.map(day => {
                  const session = getSessionForSlot(day, period);
                  return (
                    <td key={`${day}-${period}`} className="px-6 py-4 whitespace-nowrap">
                      {session ? (
                        <div className={`p-3 rounded-lg ${session.color} bg-opacity-20 border-l-4 border-opacity-100 relative group`}>
                          <div className="text-sm font-medium text-gray-900">{session.subject}</div>
                          <div className="text-xs text-gray-600">{session.teacher}</div>
                          <div className="text-xs text-gray-600">{session.classroom}</div>
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                            <button className="p-1 text-gray-400 hover:text-blue-600">
                              <Edit2 className="h-3 w-3" />
                            </button>
                            <button 
                              onClick={() => handleDeleteSession(session.id)}
                              className="p-1 text-gray-400 hover:text-red-600"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-400 hover:border-blue-400 hover:text-blue-600 cursor-pointer transition-colors">
                          <Plus className="h-4 w-4 mx-auto" />
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View */}
      <div className="sm:hidden p-6">
        <div className="space-y-4">
          {periods.map((period, index) => {
            const session = getSessionForSlot(selectedDay, period);
            return (
              <div key={period} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-sm font-medium text-gray-900">Period {period}</div>
                    <div className="text-xs text-gray-500">{timeSlots[index]}</div>
                  </div>
                  {session && (
                    <div className="flex space-x-1">
                      <button className="p-1 text-gray-400 hover:text-blue-600">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteSession(session.id)}
                        className="p-1 text-gray-400 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
                {session ? (
                  <div className={`p-3 rounded-lg ${session.color} bg-opacity-20 border-l-4 border-opacity-100`}>
                    <div className="text-sm font-medium text-gray-900">{session.subject}</div>
                    <div className="text-xs text-gray-600">{session.teacher}</div>
                    <div className="text-xs text-gray-600">{session.classroom}</div>
                  </div>
                ) : (
                  <div className="p-3 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-400">
                    <Plus className="h-4 w-4 mx-auto mb-1" />
                    <div className="text-xs">Add Class</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TimetableGrid;