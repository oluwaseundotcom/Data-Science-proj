import React from 'react';
import { Step } from '../types';
import { STEPS } from '../constants';

interface SidebarProps {
  currentStep: Step;
  setStep: (step: Step) => void;
  completedSteps: Step[];
}

export const Sidebar: React.FC<SidebarProps> = ({ currentStep, setStep, completedSteps }) => {
  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full border-r border-slate-700 flex-shrink-0">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
          DS-101 Workbench
        </h1>
        <p className="text-xs text-slate-400 mt-1">Beginner's Data Science Lab</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul>
          {STEPS.map((step, index) => {
            const isActive = step.id === currentStep;
            const isCompleted = completedSteps.includes(step.id);
            const isAccessible = isCompleted || (index > 0 && completedSteps.includes(STEPS[index - 1].id)) || index === 0;

            return (
              <li key={step.id}>
                <button
                  onClick={() => isAccessible && setStep(step.id)}
                  disabled={!isAccessible}
                  className={`w-full text-left px-6 py-4 transition-colors relative group
                    ${isActive ? 'bg-slate-800 text-blue-300' : 'text-slate-400'}
                    ${!isAccessible ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-800 cursor-pointer'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-xs font-semibold uppercase tracking-wider block mb-1 ${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                        Step {index + 1}
                      </span>
                      <span className="font-medium text-sm block">{step.label}</span>
                    </div>
                    {isCompleted && !isActive && (
                      <span className="text-teal-400 text-xs">✓</span>
                    )}
                  </div>
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded p-3 text-xs text-slate-400">
          <p>Project: <strong>Iris Classification</strong></p>
          <p className="mt-1">Status: <span className="text-yellow-400">In Progress</span></p>
        </div>
      </div>
    </div>
  );
};