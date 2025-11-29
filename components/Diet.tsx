import React, { useEffect, useState } from 'react';
import { generateDietTips } from '../services/geminiService';
import { DietTip } from '../types';

interface DietProps {
  plan: DietTip[];
  setPlan: (plan: DietTip[]) => void;
}

const Diet: React.FC<DietProps> = ({ plan, setPlan }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Only fetch on mount if plan is empty
    if (plan.length === 0) {
      fetchDiet();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchDiet = async () => {
    setLoading(true);
    try {
      const data = await generateDietTips();
      setPlan(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 w-full max-w-md mx-auto space-y-6 pb-20 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Plano Alimentar</h2>
        <button 
          onClick={fetchDiet}
          disabled={loading}
          className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold flex items-center disabled:opacity-50"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Gerar Novo
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 space-y-4 text-emerald-600">
           <svg className="animate-spin h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p>Preparando seu menu saudável...</p>
        </div>
      ) : (
        <div className="relative border-l-2 border-emerald-200 ml-3 space-y-8">
          {plan.map((meal, idx) => (
            <div key={idx} className="relative pl-8">
              <span className="absolute -left-[9px] top-0 bg-emerald-500 h-4 w-4 rounded-full border-4 border-white shadow-sm"></span>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-800">{meal.mealTime}</h3>
                  <span className="bg-emerald-50 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">~{meal.calories} kcal</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{meal.suggestion}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Diet;