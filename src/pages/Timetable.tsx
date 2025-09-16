import React from 'react';
import TimetableGrid from '../components/Timetable/TimetableGrid';

const Timetable: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Timetable Management</h1>
        <p className="text-gray-600 mt-1">
          Manage class schedules and timetables for the institution.
        </p>
      </div>

      <TimetableGrid />
    </div>
  );
};

export default Timetable;