// File: components/ResultCard.tsx

import React from 'react';
// Import the type definition for the data we receive
import { DiseasePrediction } from '../services/geminiService';
import CircularProgressBar from './CircularProgressBar';

interface ResultCardProps {
  // The 'result' prop is an object matching the DiseasePrediction structure
  result: DiseasePrediction;
  animationDelay: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, animationDelay }) => {
  // --- DATA TRANSFORMATION LOGIC ---
  // Here, we convert the API data into the format the UI needs to render.

  // 1. Split the symptom and treatment strings into arrays.
  // This regex splits by a comma followed by an optional space.
  const commonSymptoms = result.Symptoms ? result.Symptoms.split(/,\s*/) : [];
  const commonTreatments = result.Treatments ? result.Treatments.split(/,\s*/) : [];

  // 2. Create the 'tags' array based on the boolean values from the API.
  const tags = [];
  if (result.Chronic) tags.push('Chronic');
  if (result.Contagious) tags.push('Contagious');
  
  // 3. Convert the similarity score (a float from 0.0 to 1.0) into a percentage.
  const confidenceScore = result.Similarity ? Math.round(result.Similarity * 100) : 0;

  return (
    <div
      className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 opacity-0 animate-fade-in-up shadow-lg"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
        {/* Use the correct property 'Name' for the disease title */}
        <h2 className="text-3xl font-bold text-white flex-1">{result.Name}</h2>
        <div className="flex flex-col items-center">
          {/* Use the calculated percentage for the progress bar */}
          <CircularProgressBar progress={confidenceScore} />
          <p className="text-sm text-[#B0B0B0] mt-2">Confidence Score</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-[#B0B0B0] mb-2">Common Symptoms</h3>
          <ul className="list-disc list-inside space-y-1 text-[#B0B0B0]">
            {/* Now we can safely map over the 'commonSymptoms' array we created */}
            {commonSymptoms.map((symptom, index) => (
              <li key={`symptom-${index}`}>{symptom}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[#B0B0B0] mb-2">Common Treatments</h3>
          <ul className="list-disc list-inside space-y-1 text-[#B0B0B0]">
            {/* And map over the 'commonTreatments' array */}
            {commonTreatments.map((treatment, index) => (
              <li key={`treatment-${index}`}>{treatment}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {/* And map over the 'tags' array we created */}
        {tags.map((tag, index) => (
          <span key={`tag-${index}`} className="bg-[#00E0FF]/10 text-[#00E0FF] text-xs font-medium px-2.5 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ResultCard;