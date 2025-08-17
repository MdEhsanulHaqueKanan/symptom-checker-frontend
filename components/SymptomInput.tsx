import React, { useState } from 'react';

interface SymptomInputProps {
  onAnalyze: (symptoms: string) => void;
  isLoading: boolean;
}

const SymptomInput: React.FC<SymptomInputProps> = ({ onAnalyze, isLoading }) => {
  const [symptoms, setSymptoms] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (symptoms.trim()) {
      onAnalyze(symptoms.trim());
    }
  };

  return (
    <section id="input-section" className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 shadow-lg">
          <label htmlFor="symptoms-input" className="block text-lg font-medium text-[#B0B0B0] mb-3">
            Describe your symptoms
          </label>
          <textarea
            id="symptoms-input"
            rows={6}
            className="w-full bg-black/20 text-white placeholder-gray-400 border border-white/20 rounded-lg p-4 focus:ring-2 focus:ring-[#00E0FF] focus:outline-none transition duration-300"
            placeholder="e.g., 'I have a high fever, a dry cough, and I'm feeling very tired.'"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div className="mt-6 text-center">
          <button
            id="analyze-btn"
            type="submit"
            disabled={isLoading || !symptoms.trim()}
            className="px-8 py-3 bg-transparent border-2 border-[#00E0FF] text-[#00E0FF] font-bold text-lg rounded-full hover:bg-[#00E0FF] hover:text-black transition-all duration-300 hover:shadow-lg hover:shadow-[#00E0FF]/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Analyzing...' : 'Analyze Symptoms'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default SymptomInput;