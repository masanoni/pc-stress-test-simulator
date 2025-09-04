import React, { useRef, useEffect } from 'react';
import type { TestDataPoint } from '../types';

interface DataTableProps {
  data: TestDataPoint[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
    const tableContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (tableContainerRef.current) {
            tableContainerRef.current.scrollTop = tableContainerRef.current.scrollHeight;
        }
    }, [data]);
    
  const getStatusColor = (status: 'OK' | 'Throttled' | 'Error') => {
    switch (status) {
        case 'OK': return 'text-green-400';
        case 'Throttled': return 'text-yellow-400';
        case 'Error': return 'text-red-500';
        default: return 'text-gray-400';
    }
  }

  return (
    <div ref={tableContainerRef} className="h-full overflow-y-auto bg-gray-900/50 rounded-lg border border-gray-700">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase bg-gray-700/50 sticky top-0">
          <tr>
            <th scope="col" className="px-4 py-3 text-center">Cycle</th>
            <th scope="col" className="px-4 py-3">Time</th>
            <th scope="col" className="px-4 py-3 text-center">Duration (s)</th>
            <th scope="col" className="px-4 py-3 text-center">Temp (°C)</th>
            <th scope="col" className="px-4 py-3 text-center">CPU Perf</th>
            <th scope="col" className="px-4 py-3 text-center">GPU FPS</th>
            <th scope="col" className="px-4 py-3 text-center">Memory</th>
            <th scope="col" className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border-b border-gray-700 hover:bg-gray-700/30">
              <td className="px-4 py-2 font-medium text-center text-white">{row.cycle}</td>
              <td className="px-4 py-2">{row.timestamp}</td>
              <td className="px-4 py-2 text-center">{row.duration.toFixed(2)}</td>
              <td className="px-4 py-2 text-center">{row.temperature.toFixed(1)}</td>
              <td className="px-4 py-2 text-center">{row.cpuPerformance.toFixed(1)}</td>
              <td className="px-4 py-2 text-center">{row.gpuFps.toFixed(1)}</td>
              <td className="px-4 py-2 text-center">{`${row.memoryUsage} / ${(row.memoryTotal / 1024).toFixed(1)} GB`}</td>
              <td className={`px-4 py-2 font-semibold ${getStatusColor(row.status)}`}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;