import React, { createContext, useContext, useState } from 'react';

export interface ClassSession {
  id: string;
  subject: string;
  teacher: string;
  classroom: string;
  day: string;
  period: number;
  duration: number;
  color: string;
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  availability: boolean;
  location: string;
}

interface TimetableContextType {
  sessions: ClassSession[];
  classrooms: Classroom[];
  addSession: (session: Omit<ClassSession, 'id'>) => void;
  updateSession: (id: string, updates: Partial<ClassSession>) => void;
  deleteSession: (id: string) => void;
  getSessionsByDay: (day: string) => ClassSession[];
}

const TimetableContext = createContext<TimetableContextType | undefined>(undefined);

export const useTimetable = () => {
  const context = useContext(TimetableContext);
  if (context === undefined) {
    throw new Error('useTimetable must be used within a TimetableProvider');
  }
  return context;
};

export const TimetableProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<ClassSession[]>([
    {
      id: '1',
      subject: 'Mathematics',
      teacher: 'Dr. Johnson',
      classroom: 'Room 101',
      day: 'Monday',
      period: 1,
      duration: 60,
      color: 'bg-blue-500',
    },
    {
      id: '2',
      subject: 'Physics',
      teacher: 'Prof. Smith',
      classroom: 'Lab 201',
      day: 'Monday',
      period: 2,
      duration: 90,
      color: 'bg-green-500',
    },
    {
      id: '3',
      subject: 'Chemistry',
      teacher: 'Dr. Brown',
      classroom: 'Lab 301',
      day: 'Tuesday',
      period: 1,
      duration: 90,
      color: 'bg-purple-500',
    },
  ]);

  const [classrooms] = useState<Classroom[]>([
    {
      id: '1',
      name: 'Room 101',
      capacity: 30,
      equipment: ['Projector', 'Whiteboard', 'AC'],
      availability: true,
      location: 'Ground Floor',
    },
    {
      id: '2',
      name: 'Lab 201',
      capacity: 25,
      equipment: ['Projector', 'Computers', 'Whiteboard'],
      availability: true,
      location: 'First Floor',
    },
    {
      id: '3',
      name: 'Lab 301',
      capacity: 20,
      equipment: ['Lab Equipment', 'Fume Hood', 'Safety Gear'],
      availability: false,
      location: 'Second Floor',
    },
  ]);

  const addSession = (sessionData: Omit<ClassSession, 'id'>) => {
    const newSession = {
      ...sessionData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setSessions(prev => [...prev, newSession]);
  };

  const updateSession = (id: string, updates: Partial<ClassSession>) => {
    setSessions(prev => prev.map(session => 
      session.id === id ? { ...session, ...updates } : session
    ));
  };

  const deleteSession = (id: string) => {
    setSessions(prev => prev.filter(session => session.id !== id));
  };

  const getSessionsByDay = (day: string) => {
    return sessions.filter(session => session.day === day);
  };

  const value = {
    sessions,
    classrooms,
    addSession,
    updateSession,
    deleteSession,
    getSessionsByDay,
  };

  return <TimetableContext.Provider value={value}>{children}</TimetableContext.Provider>;
};