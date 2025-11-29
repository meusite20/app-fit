import React, { useState } from 'react';
import Scanner from './components/Scanner';
import Workout from './components/Workout';
import Diet from './components/Diet';
import { AppView, FoodAnalysisResult, ActivityTip, DietTip } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.SCANNER);
  
  // Persisted State
  const [scanImage, setScanImage] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<FoodAnalysisResult | null>(null);
  
  const [workoutPlan, setWorkoutPlan] = useState<ActivityTip[]>([]);
  const [workoutLevel, setWorkoutLevel] = useState('iniciante');
  
  const [dietPlan, setDietPlan] = useState<DietTip[]>([]);

  const renderView = () => {
    switch (currentView) {
      case AppView.SCANNER:
        return (
          <Scanner 
            image={scanImage} 
            setImage={setScanImage}
            result={scanResult}
            setResult={setScanResult}
          />
        );
      case AppView.WORKOUT:
        return (
          <Workout 
            plan={workoutPlan} 
            setPlan={setWorkoutPlan}
            level={workoutLevel}
            setLevel={setWorkoutLevel}
          />
        );
      case AppView.DIET:
        return (
          <Diet 
            plan={dietPlan} 
            setPlan={setDietPlan}
          />
        );
      default:
        return (
          <Scanner 
            image={scanImage} 
            setImage={setScanImage}
            result={scanResult}
            setResult={setScanResult}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-emerald-500 rounded-lg p-1.5">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-800">NutriVision</h1>
          </div>
          <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs">
            JD
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        <div className="max-w-md mx-auto flex justify-around items-center h-16">
          <button 
            onClick={() => setCurrentView(AppView.WORKOUT)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${currentView === AppView.WORKOUT ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span className="text-[10px] font-medium">Treino</span>
          </button>

          <div className="relative -top-5">
            <button 
              onClick={() => setCurrentView(AppView.SCANNER)}
              className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform active:scale-95 ${currentView === AppView.SCANNER ? 'bg-emerald-600 ring-4 ring-emerald-100' : 'bg-gray-800'}`}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>

          <button 
            onClick={() => setCurrentView(AppView.DIET)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${currentView === AppView.DIET ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-[10px] font-medium">Dieta</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;