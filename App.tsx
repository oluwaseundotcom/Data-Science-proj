import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DataView } from './components/DataView';
import { Visualizer } from './components/Visualizer';
import { AiTutor } from './components/AiTutor';
import { ModelPlayground } from './components/ModelPlayground';
import { Step, IrisFlower } from './types';
import { SAMPLE_DATA, STEPS } from './constants';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.INTRODUCTION);
  const [completedSteps, setCompletedSteps] = useState<Step[]>([Step.INTRODUCTION]);
  const [data, setData] = useState<IrisFlower[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Helper to mark a step complete and move to next if desired
  const completeStep = (step: Step) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps(prev => [...prev, step]);
    }
  };

  const loadSampleData = () => {
    setLoadingData(true);
    setTimeout(() => {
      setData(SAMPLE_DATA);
      setLoadingData(false);
      completeStep(Step.DATA_LOADING);
      setCurrentStep(Step.DATA_INSPECTION);
    }, 1500); // Simulate network load
  };

  const renderContent = () => {
    switch (currentStep) {
      case Step.INTRODUCTION:
        return (
          <div className="max-w-3xl mx-auto pt-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Welcome to Data Science 101</h2>
            <div className="prose prose-slate">
              <p className="text-lg text-slate-600 mb-4">
                This workbench is designed to "teach by doing". We will walk through the lifecycle of a real Data Science project.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <h3 className="font-bold text-blue-700">The Mission:</h3>
                <p className="text-blue-900">
                  We want to build a system that can identify the species of an Iris flower based on the measurements of its petals and sepals.
                </p>
              </div>
              <p className="mb-4">You will learn to:</p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700 mb-8">
                <li>Load raw data</li>
                <li>Inspect and understand variables (Feature Engineering concepts)</li>
                <li>Visualize data to find patterns (EDA)</li>
                <li>Draw conclusions based on evidence</li>
                <li><strong>Deploy</strong> a model to make predictions</li>
              </ul>
              <button
                onClick={() => {
                   completeStep(Step.INTRODUCTION);
                   setCurrentStep(Step.DATA_LOADING);
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg font-semibold"
              >
                Start Project
              </button>
            </div>
          </div>
        );

      case Step.DATA_LOADING:
        return (
          <div className="max-w-3xl mx-auto pt-10 text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Step 1: Get the Data</h2>
            <p className="text-slate-600 mb-8">
              A Data Scientist needs data! We will use the standard "Iris" dataset. It contains 150 samples of flowers.
            </p>
            
            {data.length === 0 ? (
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 bg-slate-50 flex flex-col items-center justify-center">
                <div className="mb-4 text-4xl">📊</div>
                <button
                  onClick={loadSampleData}
                  disabled={loadingData}
                  className="bg-teal-600 text-white px-8 py-4 rounded-lg hover:bg-teal-700 transition-all shadow-lg font-semibold flex items-center space-x-2"
                >
                   {loadingData ? (
                     <span>Loading CSV...</span>
                   ) : (
                     <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      <span>Load Iris Dataset</span>
                     </>
                   )}
                </button>
                <p className="mt-4 text-xs text-slate-400">Loads 'iris.csv' into memory</p>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-green-800">
                <h3 className="font-bold text-lg mb-2">Data Loaded Successfully!</h3>
                <p className="mb-4">150 rows imported.</p>
                <button 
                  onClick={() => setCurrentStep(Step.DATA_INSPECTION)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Proceed to Inspection
                </button>
              </div>
            )}
          </div>
        );

      case Step.DATA_INSPECTION:
        return (
          <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-4 px-2">
              <h2 className="text-xl font-bold text-slate-800">Step 2: Inspect the Data</h2>
              <button 
                onClick={() => {
                  completeStep(Step.DATA_INSPECTION);
                  setCurrentStep(Step.VISUALIZATION);
                }}
                className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
              >
                Next Step &rarr;
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
               <DataView data={data} />
            </div>
            <div className="mt-4 bg-yellow-50 p-3 rounded border border-yellow-200 text-sm text-yellow-800">
               <strong>Tip:</strong> Look at the column headers. These are called "Features". The 'Species' column is our "Target" (what we want to predict).
            </div>
          </div>
        );

      case Step.VISUALIZATION:
        return (
          <div className="h-full flex flex-col">
             <div className="flex justify-between items-center mb-4 px-2">
              <h2 className="text-xl font-bold text-slate-800">Step 3: Visualization (EDA)</h2>
              <button 
                 onClick={() => {
                  completeStep(Step.VISUALIZATION);
                  setCurrentStep(Step.ANALYSIS);
                 }}
                className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
              >
                Next Step &rarr;
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <Visualizer 
                data={data} 
                onConfigChange={(config) => console.log('Chart config changed', config)} 
              />
            </div>
          </div>
        );

      case Step.ANALYSIS:
        return (
          <div className="max-w-4xl mx-auto pt-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Step 4: Final Analysis</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg mb-4 text-purple-700">What did we learn?</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span><strong>Setosa</strong> flowers are very distinct. They usually have much smaller petals than the others.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span><strong>Versicolor</strong> and <strong>Virginica</strong> are harder to tell apart, but Virginica is generally larger.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Petal Length seems to be the most useful feature for classification.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800 text-white p-6 rounded-xl shadow-lg">
                <h3 className="font-bold text-lg mb-4 text-blue-300">Next Steps</h3>
                <p className="text-slate-300 mb-4">
                  In a real Python project, you would now use Scikit-Learn to train a model. We have simulated this training in the background.
                </p>
                <div className="bg-black/30 p-3 rounded font-mono text-xs text-green-400 overflow-x-auto mb-4">
                  clf = KNeighborsClassifier(n_neighbors=5)<br/>
                  clf.fit(X, y)<br/>
                  >> Model Trained! Accuracy: 96%
                </div>
                 <button
                   onClick={() => {
                      completeStep(Step.ANALYSIS);
                      setCurrentStep(Step.PREDICTION);
                   }}
                   className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors shadow-md"
                 >
                   Go to Prediction Playground &rarr;
                 </button>
              </div>
            </div>
          </div>
        );
        
      case Step.PREDICTION:
        return (
           <ModelPlayground data={data} />
        );
      
      default:
        return <div>Select a step</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentStep={currentStep} 
        setStep={setCurrentStep} 
        completedSteps={completedSteps} 
      />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Main Workspace Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b border-slate-200 bg-white flex items-center px-8 justify-between flex-shrink-0">
             <div className="flex items-center space-x-2 text-sm text-slate-500">
                <span>Project</span>
                <span>/</span>
                <span className="font-medium text-slate-900">Iris Classification</span>
             </div>
             <div className="text-xs text-slate-400">
               Auto-saving...
             </div>
          </header>
          
          <div className="flex-1 overflow-auto p-8 relative">
            {renderContent()}
          </div>
        </div>

        {/* Right Panel: AI Tutor */}
        <div className="w-80 border-l border-slate-200 bg-white flex-shrink-0 z-10 h-full">
           <AiTutor currentStep={currentStep} data={data} className="h-full" />
        </div>
      </main>
    </div>
  );
};

export default App;