// File: components/ResultsDisplay.tsx

import React from 'react';
// Import the correct data type definition from your API service file
import { DiseasePrediction } from '../services/geminiService'; 
import ResultCard from './ResultCard';
import Loader from './Loader';

interface ResultsDisplayProps {
  // Use the correct type for the data received from the API
  results: DiseasePrediction[] | null;
  isLoading: boolean;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, isLoading }) => {
  if (isLoading) {
    return (
        <section id="results-container" className="w-full max-w-4xl mx-auto mt-12">
            <Loader />
        </section>
    );
  }

  if (!results || results.length === 0) {
    return null; 
  }

  return (
    <section id="results-container" className="w-full max-w-4xl mx-auto mt-12">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Potential Matches</h2>
      <div className="space-y-6">
        {/* FIX: Use result.Name for the key, which is the unique identifier from our API */}
        {results.map((result, index) => (
          <ResultCard key={result.Name} result={result} animationDelay={index * 150} />
        ))}
      </div>
    </section>
  );
};

export default ResultsDisplay;