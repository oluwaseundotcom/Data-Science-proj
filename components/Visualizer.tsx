import React, { useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { IrisFlower, ChartConfig } from '../types';

interface VisualizerProps {
  data: IrisFlower[];
  onConfigChange: (config: ChartConfig) => void;
}

export const Visualizer: React.FC<VisualizerProps> = ({ data, onConfigChange }) => {
  // Extract numeric keys
  const keys = data.length > 0 ? Object.keys(data[0]).filter(k => typeof data[0][k] === 'number') : [];
  
  const [xAxis, setXAxis] = useState<string>(keys[0] || '');
  const [yAxis, setYAxis] = useState<string>(keys[1] || '');
  const [chartType, setChartType] = useState<'scatter' | 'bar'>('scatter');

  const handleConfigUpdate = (newX: string, newY: string, newType: 'scatter' | 'bar') => {
    setXAxis(newX);
    setYAxis(newY);
    setChartType(newType);
    onConfigChange({ xAxis: newX, yAxis: newY, chartType: newType });
  };

  // Group data by species for coloring in scatter plot
  const speciesGroups = ['setosa', 'versicolor', 'virginica'];
  const colors = { setosa: '#8884d8', versicolor: '#82ca9d', virginica: '#ff7300' };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm items-center">
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 mb-1">X Axis</label>
          <select 
            value={xAxis} 
            onChange={(e) => handleConfigUpdate(e.target.value, yAxis, chartType)}
            className="border border-slate-300 rounded px-2 py-1 text-sm bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {keys.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 mb-1">Y Axis</label>
          <select 
            value={yAxis} 
            onChange={(e) => handleConfigUpdate(xAxis, e.target.value, chartType)}
            className="border border-slate-300 rounded px-2 py-1 text-sm bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {keys.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 mb-1">Chart Type</label>
          <div className="flex bg-slate-100 rounded p-1">
             <button
               onClick={() => handleConfigUpdate(xAxis, yAxis, 'scatter')}
               className={`px-3 py-1 text-xs rounded transition-all ${chartType === 'scatter' ? 'bg-white shadow text-blue-600 font-medium' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Scatter
             </button>
             <button
               onClick={() => handleConfigUpdate(xAxis, yAxis, 'bar')}
               className={`px-3 py-1 text-xs rounded transition-all ${chartType === 'bar' ? 'bg-white shadow text-blue-600 font-medium' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Bar (Avg)
             </button>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white p-4 rounded-lg border border-slate-200 shadow-sm min-h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'scatter' ? (
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey={xAxis} name={xAxis} unit="cm" label={{ value: xAxis, position: 'insideBottomRight', offset: -10 }} />
              <YAxis type="number" dataKey={yAxis} name={yAxis} unit="cm" label={{ value: yAxis, angle: -90, position: 'insideLeft' }} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              {speciesGroups.map((species) => (
                <Scatter
                  key={species}
                  name={species}
                  data={data.filter(d => d.species === species)}
                  fill={colors[species as keyof typeof colors]}
                />
              ))}
            </ScatterChart>
          ) : (
            <BarChart
              data={data.slice(0, 20)} // Limit for bar chart cleanliness
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="species" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={xAxis} fill="#8884d8" name={xAxis} />
              <Bar dataKey={yAxis} fill="#82ca9d" name={yAxis} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};