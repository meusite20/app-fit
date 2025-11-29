import React, { useEffect, useState } from 'react';
import { generateWorkoutPlan } from '../services/geminiService';
import { ActivityTip } from '../types';

interface WorkoutProps {
  plan: ActivityTip[];
  setPlan: (plan: ActivityTip[]) => void;
  level: string;
  setLevel: (level: string) => void;
}

const Workout: React.FC<WorkoutProps> = ({ plan, setPlan, level, setLevel }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Only fetch on mount if we don't have a plan
    if (plan.length === 0) {
      fetchWorkouts(level);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWorkouts = async (currentLevel: string) => {
    setLoading(true);
    try {
      const data = await generateWorkoutPlan(currentLevel);
      setPlan(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLevel = e.target.value;
    setLevel(newLevel);
    fetchWorkouts(newLevel);
  };

  return (
    <div className="p-4 w-full max-w-md mx-auto space-y-6 pb-20 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Treino do Dia</h2>
        <select 
          value={level} 
          onChange={handleLevelChange}
          className="bg-white border border-gray-200 text-gray-700 py-1 px-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          disabled={loading}
        >
          <option value="iniciante">Iniciante</option>
          <option value="intermediário">Intermediário</option>
          <option value="avançado">Avançado</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse flex space-x-4 bg-white p-4 rounded-xl shadow-sm">
              <div className="rounded-full bg-gray-200 h-12 w-12"></div>
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {plan.map((workout, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-gray-800">{workout.title}</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                  workout.difficulty.toLowerCase().includes('iniciante') ? 'bg-green-100 text-green-700' :
                  workout.difficulty.toLowerCase().includes('inter') ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {workout.difficulty}
                </span>
              </div>
              <div className="flex items-center text-gray-500 text-sm mb-3">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {workout.duration}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{workout.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Workout;