import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Layout } from './components/Layout';
import { HabitDashboard } from './components/HabitDashboard';
import { HabitList } from './components/HabitList';
import { HabitForm } from './components/HabitForm';
import { HabitProvider } from './context/HabitContext';
import { useReminders } from './hooks/useReminders';

const AppContent = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  useReminders(); // Initialize reminders

  return (
    <Layout>
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Your Dashboard</h2>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full font-medium shadow-sm hover:shadow-md transition-all active:scale-95"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Add Habit</span>
        </button>
      </div>

      <HabitDashboard />
      
      <div className="pt-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Today's Habits</h3>
        <HabitList />
      </div>

      {isFormOpen && <HabitForm onClose={() => setIsFormOpen(false)} />}
    </Layout>
  );
};

function App() {
  return (
    <HabitProvider>
      <AppContent />
    </HabitProvider>
  );
}

export default App;
