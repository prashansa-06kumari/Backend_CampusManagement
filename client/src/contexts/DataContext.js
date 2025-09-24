import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  // Shared campus events (Admin managed)
  const [events, setEvents] = useState([
    { id: 1, title: 'Orientation Day', date: '2025-10-01', location: 'Auditorium', description: 'Welcome to new students' },
    { id: 2, title: 'Tech Talk', date: '2025-10-10', location: 'Seminar Hall', description: 'AI and the Future' },
  ]);

  // Shared attendance records (Faculty updates -> Students consume)
  // Record can be an aggregate or single-student entry
  // { id, date, course, present, total, student?: string, status?: 'present'|'absent' }
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  // Event helpers
  const addEvent = useCallback((evt) => {
    setEvents(prev => {
      const nextId = (prev.length ? Math.max(...prev.map(e => e.id)) : 0) + 1;
      return [...prev, { ...evt, id: nextId }];
    });
  }, []);

  const updateEvent = useCallback((evt) => {
    setEvents(prev => prev.map(e => (e.id === evt.id ? { ...evt } : e)));
  }, []);

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  // Attendance helpers
  const addAttendanceRecord = useCallback((record) => {
    setAttendanceRecords(prev => {
      const nextId = (prev.length ? Math.max(...prev.map(r => r.id)) : 0) + 1;
      return [...prev, { ...record, id: nextId }];
    });
  }, []);

  const value = useMemo(() => ({
    events,
    setEvents,
    addEvent,
    updateEvent,
    deleteEvent,
    attendanceRecords,
    addAttendanceRecord,
  }), [events, attendanceRecords, addEvent, updateEvent, deleteEvent, addAttendanceRecord]);

  return (
    <DataContext.Provider value={value}>{children}</DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within a DataProvider');
  return ctx;
};
