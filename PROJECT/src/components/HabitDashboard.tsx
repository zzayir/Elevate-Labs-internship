import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useHabits } from '../context/HabitContext';
import { subDays, format } from 'date-fns';

export const HabitDashboard: React.FC = () => {
  const { habits, checkins } = useHabits();

  const chartData = useMemo(() => {
    const data = [];
    // Generate last 14 days
    for (let i = 13; i >= 0; i--) {
      const d = subDays(new Date(), i);
      const dateStr = format(d, 'yyyy-MM-dd');
      const dayLabel = format(d, 'MMM d');
      
      const completionsCount = checkins.filter(c => c.date === dateStr).length;
      
      data.push({
        name: dayLabel,
        completions: completionsCount,
      });
    }
    return data;
  }, [checkins]);

  const totalCheckins = checkins.length;
  const activeHabits = habits.length;

  if (habits.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-700/50">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Activity Overview</h2>
            <p className="text-slate-500 mt-1">Your progress over the last 14 days</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-brand-50 dark:bg-brand-500/10 rounded-2xl p-4 flex-1">
              <div className="text-3xl font-bold text-brand-600 dark:text-brand-400">{activeHabits}</div>
              <div className="text-sm font-medium text-brand-700 dark:text-brand-300 mt-1">Active Habits</div>
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl p-4 flex-1">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{totalCheckins}</div>
              <div className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mt-1">Total Check-ins</div>
            </div>
          </div>
        </div>

        <div className="flex-[2] h-64 min-h-[16rem]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCompletions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                allowDecimals={false}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#0f172a', fontWeight: 600 }}
              />
              <Area 
                type="monotone" 
                dataKey="completions" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorCompletions)" 
                activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
