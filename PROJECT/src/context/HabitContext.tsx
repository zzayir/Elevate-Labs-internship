import React, { createContext, useContext, useEffect, useState } from 'react';
import { getHabits, getCheckins, addHabit, deleteHabit, toggleCheckin } from '../lib/db';
import type { Habit, Checkin } from '../lib/db';
import { startOfToday, format } from 'date-fns';

interface HabitContextType {
  habits: Habit[];
  checkins: Checkin[];
  isLoading: boolean;
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt'>) => Promise<void>;
  removeHabit: (id: string) => Promise<void>;
  toggleDay: (habitId: string, date: string) => Promise<void>;
  getStreak: (habitId: string) => number;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [loadedHabits, loadedCheckins] = await Promise.all([
        getHabits(),
        getCheckins(),
      ]);
      setHabits(loadedHabits.sort((a, b) => b.createdAt - a.createdAt));
      setCheckins(loadedCheckins);
    } catch (error) {
      console.error("Failed to load data from IndexedDB", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddHabit = async (habitData: Omit<Habit, 'id' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    await addHabit(newHabit);
    setHabits(prev => [newHabit, ...prev]);
  };

  const handleRemoveHabit = async (id: string) => {
    await deleteHabit(id);
    setHabits(prev => prev.filter(h => h.id !== id));
    setCheckins(prev => prev.filter(c => c.habitId !== id));
  };

  const handleToggleDay = async (habitId: string, date: string) => {
    const isAdded = await toggleCheckin(habitId, date);
    if (isAdded) {
      setCheckins(prev => [...prev, { id: `${habitId}-${date}`, habitId, date }]);
    } else {
      setCheckins(prev => prev.filter(c => !(c.habitId === habitId && c.date === date)));
    }
  };

  const getStreak = (habitId: string) => {
    const habitCheckins = checkins
      .filter(c => c.habitId === habitId)
      .map(c => c.date)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime()); // Descending

    if (habitCheckins.length === 0) return 0;

    let streak = 0;
    const todayStr = format(startOfToday(), 'yyyy-MM-dd');
    
    // Check if missed yesterday (or today)
    // A streak continues if there's a checkin today or yesterday
    let currentDateStr = todayStr;
    
    if (!habitCheckins.includes(todayStr)) {
      const yesterday = new Date(startOfToday());
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = format(yesterday, 'yyyy-MM-dd');
      
      if (!habitCheckins.includes(yesterdayStr)) {
        return 0; // Streak broken
      }
      currentDateStr = yesterdayStr;
    }

    let checkDate = new Date(currentDateStr);
    
    while (true) {
      const checkDateStr = format(checkDate, 'yyyy-MM-dd');
      if (habitCheckins.includes(checkDateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return streak;
  };

  return (
    <HabitContext.Provider value={{ habits, checkins, isLoading, addHabit: handleAddHabit, removeHabit: handleRemoveHabit, toggleDay: handleToggleDay, getStreak }}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};
