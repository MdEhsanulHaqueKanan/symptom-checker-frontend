import React, { useState } from 'react';
import { DiagnosisResult } from './types';
import { analyzeSymptoms } from './services/geminiService';
import SymptomInput from './components/SymptomInput';
import ResultsDisplay from './components/ResultsDisplay';

const App: React.FC = () => {
  const [results, setResults] = useState<DiagnosisResult[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (symptoms: string) => {
    setIsLoading(true);
    setResults(null);
    setError(null);
    try {
      const diagnosisResults = await analyzeSymptoms(symptoms);
      setResults(diagnosisResults);
    } catch (err) {
      setError('An error occurred while analyzing symptoms. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen text-white p-4 md:p-8 flex flex-col items-center">
      <header className="text-center my-8 md:my-16">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight animate-gradient-text">
          Symptom Checker
        </h1>
        <p className="text-lg md:text-xl text-[#B0B0B0] mt-2">
          An AI-Powered Disease Diagnosis System
        </p>
      </header>
      
      <SymptomInput onAnalyze={handleAnalyze} isLoading={isLoading} />
      
      {error && (
        <div className="mt-8 text-center text-red-400 bg-red-500/10 p-4 rounded-lg">
          {error}
        </div>
      )}

      <ResultsDisplay results={results} isLoading={isLoading} />

      <footer className="mt-auto pt-16 text-center text-gray-500 text-sm">
        <p>Disclaimer: This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
      </footer>
    </main>
  );
};

export default App;