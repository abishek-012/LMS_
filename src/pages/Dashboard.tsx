import React from 'react';
import { 
  Calendar, 
  Users, 
  BookOpen, 
  Clock,
  TrendingUp,
  MapPin,
  Bell,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTimetable } from '../context/TimetableContext';
import DashboardCard from '../components/Dashboard/DashboardCard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { sessions, classrooms } = useTimetable();

  const getStatsForRole = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { title: 'Total Classes', value: sessions.length, icon: BookOpen, color: 'bg-blue-500', trend: { value: 12, isPositive: true } },
          { title: 'Active Classrooms', value: classrooms.filter(c => c.availability).length, icon: MapPin, color: 'bg-green-500', trend: { value: 5, isPositive: true } },
          { title: 'Total Users', value: 248, icon: Users, color: 'bg-purple-500', trend: { value: 8, isPositive: true } },
          { title: 'This Week Classes', value: 42, icon: Calendar, color: 'bg-orange-500', trend: { value: 3, isPositive: false } },
        ];
      case 'teacher':
        return [
          { title: 'My Classes Today', value: 4, icon: BookOpen, color: 'bg-blue-500' },
          { title: 'Total Students', value: 86, icon: Users, color: 'bg-green-500' },
          { title: 'Pending Assignments', value: 12, icon: Clock, color: 'bg-orange-500' },
          { title: 'Completed Tasks', value: 28, icon: CheckCircle, color: 'bg-purple-500' },
        ];
      case 'student':
        return [
          { title: 'Classes Today', value: 6, icon: Calendar, color: 'bg-blue-500' },
          { title: 'Total Courses', value: 8, icon: BookOpen, color: 'bg-green-500' },
          { title: 'Assignments Due', value: 3, icon: Clock, color: 'bg-orange-500' },
          { title: 'Attendance Rate', value: '94%', icon: TrendingUp, color: 'bg-purple-500' },
        ];
      default:
        return [];
    }
  };

  const stats = getStatsForRole();

  const getUpcomingClasses = () => {
    if (user?.role === 'student') {
      return [
        { time: '9:00 AM', subject: 'Mathematics', teacher: 'Dr. Johnson', room: 'Room 101' },
        { time: '11:00 AM', subject: 'Physics', teacher: 'Prof. Smith', room: 'Lab 201' },
        { time: '2:00 PM', subject: 'Chemistry', teacher: 'Dr. Brown', room: 'Lab 301' },
      ];
    } else if (user?.role === 'teacher') {
      return [
        { time: '9:00 AM', subject: 'Advanced Mathematics', students: 28, room: 'Room 101' },
        { time: '11:00 AM', subject: 'Calculus I', students: 32, room: 'Room 205' },
        { time: '2:00 PM', subject: 'Statistics', students: 24, room: 'Room 108' },
      ];
    }
    return sessions.slice(0, 3).map(session => ({
      time: `${session.period * 2 + 7}:00 AM`,
      subject: session.subject,
      teacher: session.teacher,
      room: session.classroom,
    }));
  };

  const upcomingClasses = getUpcomingClasses();

  const getRecentAnnouncements = () => {
    return [
      { title: 'New Semester Registration Open', time: '2 hours ago', type: 'info' },
      { title: 'Library Hours Extended', time: '5 hours ago', type: 'success' },
      { title: 'Midterm Exam Schedule Released', time: '1 day ago', type: 'warning' },
      { title: 'Campus Maintenance Notice', time: '2 days ago', type: 'error' },
    ];
  };

  const announcements = getRecentAnnouncements();

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your {user?.role === 'admin' ? 'school' : 'classes'} today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <DashboardCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {user?.role === 'student' ? 'Today\'s Classes' : user?.role === 'teacher' ? 'My Classes Today' : 'Recent Classes'}
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {upcomingClasses.map((class_, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">{class_.subject}</h3>
                    <div className="mt-1 text-sm text-gray-500">
                      {user?.role === 'teacher' ? (
                        <span>{class_.students} students • {class_.room}</span>
                      ) : (
                        <span>{class_.teacher} • {class_.room}</span>
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-medium text-blue-600">
                    {class_.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Announcements</h2>
              <Bell className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {announcements.map((announcement, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">{announcement.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{announcement.time}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ml-3 mt-1 ${
                    announcement.type === 'info' ? 'bg-blue-500' :
                    announcement.type === 'success' ? 'bg-green-500' :
                    announcement.type === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;