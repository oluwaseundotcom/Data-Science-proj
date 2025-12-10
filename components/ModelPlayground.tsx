import React, { useState, useEffect } from 'react';
import { IrisFlower } from '../types';
import { SAMPLE_DATA } from '../constants';

interface ModelPlaygroundProps {
  data: IrisFlower[];
}

interface PredictionResult {
  species: string;
  confidence: number;
}

export const ModelPlayground: React.FC<ModelPlaygroundProps> = ({ data }) => {
  const [inputs, setInputs] = useState({
    sepalLength: 5.8,
    sepalWidth: 3.0,
    petalLength: 4.3,
    petalWidth: 1.3,
  });

  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  const handleSliderChange = (key: string, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  // Simple k-Nearest Neighbors (k-NN) algorithm implementation
  useEffect(() => {
    if (!data || data.length === 0) return;

    const k = 5; // Number of neighbors to check

    // Calculate distances between input point and all data points
    const distances = data.map((flower) => {
      const d = Math.sqrt(
        Math.pow(flower.sepalLength - inputs.sepalLength, 2) +
        Math.pow(flower.sepalWidth - inputs.sepalWidth, 2) +
        Math.pow(flower.petalLength - inputs.petalLength, 2) +
        Math.pow(flower.petalWidth - inputs.petalWidth, 2)
      );
      return { species: flower.species, distance: d };
    });

    // Sort by distance (ascending) and take top k
    const nearestNeighbors = distances.sort((a, b) => a.distance - b.distance).slice(0, k);

    // Count votes
    const votes: Record<string, number> = {};
    nearestNeighbors.forEach((neighbor) => {
      votes[neighbor.species] = (votes[neighbor.species] || 0) + 1;
    });

    // Find winner
    let winner = '';
    let maxVotes = 0;
    for (const species in votes) {
      if (votes[species] > maxVotes) {
        maxVotes = votes[species];
        winner = species;
      }
    }

    setPrediction({
      species: winner,
      confidence: (maxVotes / k) * 100,
    });
  }, [inputs, data]);

  const getSpeciesColor = (species: string) => {
    switch (species) {
      case 'setosa': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'versicolor': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'virginica': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Step 6: Model Playground</h2>
        <p className="text-slate-600 mt-2">
          This is a live <strong>k-Nearest Neighbors (k-NN)</strong> model running right in your browser!
          Adjust the sliders below to create a "new" flower, and the model will compare it to the {data.length} flowers in our dataset to guess its species.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 overflow-auto p-2">
        {/* Input Panel */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="font-semibold text-lg text-slate-700">Flower Measurements</h3>
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">Input Data</span>
          </div>

          {[
            { label: 'Sepal Length', key: 'sepalLength', min: 4.0, max: 8.0 },
            { label: 'Sepal Width', key: 'sepalWidth', min: 2.0, max: 4.5 },
            { label: 'Petal Length', key: 'petalLength', min: 1.0, max: 7.0 },
            { label: 'Petal Width', key: 'petalWidth', min: 0.1, max: 2.5 },
          ].map((field) => (
            <div key={field.key}>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-600">{field.label}</label>
                <span className="text-sm font-bold text-blue-600">{(inputs as any)[field.key]} cm</span>
              </div>
              <input
                type="range"
                min={field.min}
                max={field.max}
                step={0.1}
                value={(inputs as any)[field.key]}
                onChange={(e) => handleSliderChange(field.key, parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between mt-1 text-xs text-slate-400">
                <span>{field.min}cm</span>
                <span>{field.max}cm</span>
              </div>
            </div>
          ))}
        </div>

        {/* Prediction Panel */}
        <div className="flex flex-col space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-xl shadow-lg flex flex-col items-center justify-center text-center flex-1">
            <h3 className="text-slate-400 text-sm uppercase tracking-widest mb-4">Predicted Species</h3>
            
            {prediction ? (
              <div className="animate-in fade-in zoom-in duration-300">
                <div className={`text-5xl font-extrabold mb-2 capitalize bg-clip-text text-transparent bg-gradient-to-r 
                  ${prediction.species === 'setosa' ? 'from-purple-400 to-indigo-400' : 
                    prediction.species === 'versicolor' ? 'from-teal-400 to-green-400' : 
                    'from-orange-400 to-red-400'}`}>
                  {prediction.species}
                </div>
                <div className="inline-block px-4 py-1 rounded-full bg-white/10 text-sm font-medium mt-2">
                  {prediction.confidence.toFixed(0)}% Confidence
                </div>
              </div>
            ) : (
              <span className="text-slate-500">Adjust sliders to predict...</span>
            )}
            
            <div className="mt-8 text-xs text-slate-500 max-w-xs">
              * Based on the 5 nearest neighbors found in the loaded dataset using Euclidean distance.
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
             <h4 className="font-bold text-yellow-800 text-sm mb-1">Try this:</h4>
             <p className="text-yellow-700 text-sm">
               Set <strong>Petal Length</strong> to roughly <strong>1.5cm</strong>. 
               The model should predict <em>Setosa</em> with high confidence because Setosas are uniquely small.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};