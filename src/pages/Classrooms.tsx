import React, { useState } from 'react';
import { MapPin, Users, Wrench, Plus, Edit2, CheckCircle, XCircle } from 'lucide-react';
import { useTimetable } from '../context/TimetableContext';

const Classrooms: React.FC = () => {
  const { classrooms } = useTimetable();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const getAvailabilityIcon = (available: boolean) => {
    return available ? (
      <CheckCircle className="h-5 w-5 text-green-500" />
    ) : (
      <XCircle className="h-5 w-5 text-red-500" />
    );
  };

  const getAvailabilityText = (available: boolean) => {
    return available ? 'Available' : 'Occupied';
  };

  const getEquipmentColor = (equipment: string) => {
    const colors: { [key: string]: string } = {
      'Projector': 'bg-blue-100 text-blue-800',
      'Whiteboard': 'bg-green-100 text-green-800',
      'AC': 'bg-purple-100 text-purple-800',
      'Computers': 'bg-orange-100 text-orange-800',
      'Lab Equipment': 'bg-red-100 text-red-800',
      'Fume Hood': 'bg-yellow-100 text-yellow-800',
      'Safety Gear': 'bg-gray-100 text-gray-800',
    };
    return colors[equipment] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Classroom Management</h1>
            <p className="text-gray-600 mt-1">
              Manage classrooms, capacity, and equipment availability.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                List
              </button>
            </div>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Add Classroom
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classrooms.map((classroom) => (
            <div key={classroom.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <MapPin className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-lg font-semibold text-gray-900">{classroom.name}</h3>
                      <p className="text-sm text-gray-500">{classroom.location}</p>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-500 rounded-lg hover:bg-gray-100">
                    <Edit2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">Capacity</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{classroom.capacity} students</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600">Status</span>
                    </div>
                    <div className="flex items-center">
                      {getAvailabilityIcon(classroom.availability)}
                      <span className={`text-sm font-medium ml-1 ${
                        classroom.availability ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {getAvailabilityText(classroom.availability)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center mb-2">
                      <Wrench className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">Equipment</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {classroom.equipment.map((item, index) => (
                        <span
                          key={index}
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getEquipmentColor(item)}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Classroom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Capacity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Equipment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {classrooms.map((classroom) => (
                  <tr key={classroom.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <MapPin className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{classroom.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{classroom.location}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{classroom.capacity} students</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getAvailabilityIcon(classroom.availability)}
                        <span className={`text-sm font-medium ml-2 ${
                          classroom.availability ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {getAvailabilityText(classroom.availability)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {classroom.equipment.slice(0, 3).map((item, index) => (
                          <span
                            key={index}
                            className={`px-2 py-1 text-xs font-medium rounded-full ${getEquipmentColor(item)}`}
                          >
                            {item}
                          </span>
                        ))}
                        {classroom.equipment.length > 3 && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                            +{classroom.equipment.length - 3} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Classrooms;