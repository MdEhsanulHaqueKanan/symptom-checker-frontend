// File: services/geminiService.ts

// This is the URL of your locally running Flask API.
const API_URL = 'https://disease-diagnosis-api.onrender.com/predict';

// This defines the structure of the data we expect from the API.
// It must match the keys in the JSON from your app.py.
export interface DiseasePrediction {
  Name: string;
  Symptoms: string;
  Treatments: string;
  Contagious: boolean;
  Chronic: boolean;
  Similarity: number;
}

// This is the function our React components will call.
export const analyzeSymptoms = async (symptoms: string): Promise<DiseasePrediction[]> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // We send the symptoms in a JSON object with the key "symptoms"
      body: JSON.stringify({ symptoms: symptoms }),
    });

    // Handle cases where the API returns an error (like a 400 or 500 status)
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'The server returned an error.');
    }

    // If the request was successful, parse the JSON and return it
    const data: DiseasePrediction[] = await response.json();
    return data;

  } catch (error) {
    console.error("Error calling the diagnosis API:", error);
    // Re-throw the error so the UI component can catch it and display an error message
    throw error;
  }
};