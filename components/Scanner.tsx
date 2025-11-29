import React, { useRef, useState } from 'react';
import { analyzeFoodImage } from '../services/geminiService';
import { FoodAnalysisResult } from '../types';

interface ScannerProps {
  image: string | null;
  setImage: (img: string | null) => void;
  result: FoodAnalysisResult | null;
  setResult: (res: FoodAnalysisResult | null) => void;
}

const Scanner: React.FC<ScannerProps> = ({ image, setImage, result, setResult }) => {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const data = await analyzeFoodImage(image);
      setResult(data);
    } catch (err) {
      alert("Erro ao analisar imagem. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const triggerInput = () => {
    if (loading) return; // Prevent clicking while loading
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto p-4 space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Scanner de Calorias</h2>
        <p className="text-gray-500 text-sm">Tire uma foto do seu prato para saber as calorias.</p>
      </div>

      <div 
        onClick={triggerInput}
        className={`relative w-full h-80 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 shadow-sm ${
          image 
            ? 'border-emerald-500 bg-black' 
            : 'border-gray-300 hover:border-emerald-400 hover:bg-gray-50 bg-gray-50'
        }`}
      >
        {image ? (
          <>
            <img src={image} alt="Food preview" className={`w-full h-full object-cover transition-opacity duration-300 ${loading ? 'opacity-60' : 'opacity-100'}`} />
            
            {/* Scanning Overlay */}
            {loading && (
              <div className="absolute inset-0 z-10 pointer-events-none">
                {/* Scan Line */}
                <div className="h-1 bg-emerald-400 shadow-[0_0_20px_2px_rgba(52,211,153,0.8)] animate-scan z-20"></div>
                
                {/* Status Badge */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
                  <div className="bg-black/70 backdrop-blur-md px-6 py-3 rounded-full flex items-center space-x-3 shadow-2xl border border-white/10">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
                    </div>
                    <span className="text-white font-medium tracking-wide text-sm">Analisando...</span>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center p-6 text-center transform transition-transform hover:scale-105 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-gray-800 font-semibold text-lg">Toque para fotografar</span>
            <span className="text-gray-400 text-xs mt-1">ou selecione da galeria</span>
          </div>
        )}
        <input 
          type="file" 
          accept="image/*" 
          capture="environment"
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange}
        />
      </div>

      {image && !result && !loading && (
        <button
          onClick={handleAnalyze}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-emerald-200 transition-all transform active:scale-95 flex justify-center items-center text-lg"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Calcular Calorias
        </button>
      )}

      {result && (
        <div className="w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 animate-fade-in">
          <div className="bg-emerald-600 p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
            <h3 className="text-2xl font-bold capitalize relative z-10">{result.foodName}</h3>
            <div className="flex items-center mt-2 relative z-10">
              <span className="text-sm font-medium opacity-90 mr-2">Health Score: </span>
              <div className="flex space-x-1 bg-black/20 px-2 py-1 rounded-full">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className={`h-2 w-2 rounded-full transition-all ${i < result.healthScore ? 'bg-emerald-300 scale-110' : 'bg-emerald-800/50'}`} />
                ))}
              </div>
              <span className="ml-2 font-bold text-lg">{result.healthScore}/10</span>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-orange-50 rounded-2xl border border-orange-100">
                <span className="block text-3xl font-bold text-orange-600 tracking-tight">{result.macros.calories}</span>
                <span className="text-xs text-orange-400 uppercase font-bold tracking-widest">Kcal</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded-xl border border-blue-100">
                   <span className="text-xs font-bold text-blue-400 uppercase">Prot</span>
                   <span className="font-bold text-blue-700">{result.macros.protein}g</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-yellow-50 rounded-xl border border-yellow-100">
                   <span className="text-xs font-bold text-yellow-500 uppercase">Carb</span>
                   <span className="font-bold text-yellow-700">{result.macros.carbs}g</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-purple-50 rounded-xl border border-purple-100">
                   <span className="text-xs font-bold text-purple-400 uppercase">Gord</span>
                   <span className="font-bold text-purple-700">{result.macros.fat}g</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border-l-4 border-emerald-500 mb-6 relative">
               <svg className="absolute top-4 right-4 w-8 h-8 text-emerald-100" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              <h4 className="font-bold text-gray-800 text-sm mb-1">Dica da Nutri</h4>
              <p className="text-gray-600 text-sm leading-relaxed">"{result.shortAdvice}"</p>
            </div>
            
            <button 
              onClick={() => { setImage(null); setResult(null); }}
              className="w-full py-4 text-emerald-600 font-bold text-sm bg-emerald-50 hover:bg-emerald-100 rounded-xl transition border border-emerald-200"
            >
              Escanear outro alimento
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scanner;