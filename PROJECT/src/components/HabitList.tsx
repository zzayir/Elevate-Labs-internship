import React from 'react';
import { Flame, Check, Trash2 } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import { format, startOfToday } from 'date-fns';
import { cn } from '../lib/utils';

export const HabitList: React.FC = () => {
  const { habits, checkins, toggleDay, getStreak, removeHabit } = useHabits();
  const todayStr = format(startOfToday(), 'yyyy-MM-dd');

  if (habits.length === 0) {
    return (
      <div className="text-center py-16 px-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50">
        <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No habits yet</h3>
        <p className="text-slate-500 max-w-sm mx-auto">Start building a better routine by adding your first habit to track today.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {habits.map(habit => {
        const isCompletedToday = checkins.some(c => c.habitId === habit.id && c.date === todayStr);
        const streak = getStreak(habit.id);
        
        return (
          <div key={habit.id} className="group relative bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700/50 hover:shadow-md transition-all">
            <button 
              onClick={() => removeHabit(habit.id)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 size={16} />
            </button>
            
            <div className="flex items-start gap-4 mb-6">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: `${habit.color}15`, color: habit.color }}
              >
                <span className="text-xl font-bold">{habit.name.charAt(0).toUpperCase()}</span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-1 pr-8">{habit.name}</h3>
                <div className="flex items-center gap-1.5 text-sm font-medium mt-1" style={{ color: streak > 0 ? habit.color : '#94a3b8' }}>
                  <Flame size={16} className={streak > 0 ? "fill-current" : ""} />
                  {streak} day streak
                </div>
              </div>
            </div>

            <button
              onClick={() => toggleDay(habit.id, todayStr)}
              className={cn(
                "w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-all active:scale-95",
                isCompletedToday 
                  ? "text-white shadow-sm" 
                  : "bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
              style={isCompletedToday ? { backgroundColor: habit.color } : {}}
            >
              {isCompletedToday ? (
                <>
                  <Check size={18} />
                  Completed Today
                </>
              ) : (
                "Mark as Done"
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
};
