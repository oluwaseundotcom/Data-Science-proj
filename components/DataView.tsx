import React from 'react';
import { IrisFlower } from '../types';

interface DataViewProps {
  data: IrisFlower[];
}

export const DataView: React.FC<DataViewProps> = ({ data }) => {
  if (data.length === 0) return <div>No data loaded.</div>;

  const headers = Object.keys(data[0]);

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm bg-white">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {data.slice(0, 10).map((row, idx) => (
            <tr key={idx} className="hover:bg-slate-50 transition-colors">
              {headers.map((header) => (
                <td key={`${idx}-${header}`} className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                  {row[header]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 text-center">
        Showing first 10 rows of {data.length} entries
      </div>
    </div>
  );
};