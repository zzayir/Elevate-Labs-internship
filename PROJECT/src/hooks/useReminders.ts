import { useEffect } from 'react';
import { useHabits } from '../context/HabitContext';
import { format } from 'date-fns';

export const useReminders = () => {
  const { habits, checkins } = useHabits();

  useEffect(() => {
    if (!('Notification' in window)) return;

    if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }

    const checkReminders = () => {
      if (Notification.permission !== 'granted') return;

      const now = new Date();
      const currentTimeStr = format(now, 'HH:mm');
      const todayStr = format(now, 'yyyy-MM-dd');

      habits.forEach(habit => {
        if (!habit.reminderTime) return;
        
        // Check if reminder time matches current time (within the minute)
        if (habit.reminderTime === currentTimeStr) {
          // Check if already checked in today
          const alreadyCheckedIn = checkins.some(
            c => c.habitId === habit.id && c.date === todayStr
          );

          if (!alreadyCheckedIn) {
            new Notification('Habit Reminder', {
              body: `Time to complete your habit: ${habit.name}!`,
              icon: '/pwa-192x192.png'
            });
          }
        }
      });
    };

    // Check every minute
    const interval = setInterval(checkReminders, 60000);
    // Initial check
    checkReminders();

    return () => clearInterval(interval);
  }, [habits, checkins]);
};
