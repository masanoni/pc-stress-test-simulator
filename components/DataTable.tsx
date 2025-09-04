import React, { useRef, useEffect } from 'react';
import type { TestDataPoint } from '../types';

interface DataTableProps {
  data: TestDataPoint[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
    const bodyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Auto-scroll to the bottom on new data
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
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
    <div className="h-full flex flex-col bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
        {/* Fixed Header */}
        <div className="flex-shrink-0">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-300 uppercase bg-gray-700/50">
                <tr>
                    <th scope="col" className="px-4 py-3 text-center w-[8%]">Cycle</th>
                    <th scope="col" className="px-4 py-3 w-[12%]">Time</th>
                    <th scope="col" className="px-4 py-3 text-center w-[12%]">Duration (s)</th>
                    <th scope="col" className="px-4 py-3 text-center w-[12%]">Temp (°C)</th>
                    <th scope="col" className="px-4 py-3 text-center w-[13%]">CPU Perf</th>
                    <th scope="col" className="px-4 py-3 text-center w-[13%]">GPU FPS</th>
                    <th scope="col" className="px-4 py-3 text-center w-[20%]">Memory</th>
                    <th scope="col" className="px-4 py-3 w-[10%]">Status</th>
                </tr>
                </thead>
            </table>
        </div>

        {/* Scrollable Body */}
        <div ref={bodyRef} className="flex-grow overflow-y-auto">
            <table className="w-full text-sm text-left text-gray-400">
                <tbody>
                {data.map((row, index) => (
                    <tr key={index} className="border-b border-gray-700 hover:bg-gray-700/30">
                        <td className="px-4 py-2 font-medium text-center text-white w-[8%]">{row.cycle}</td>
                        <td className="px-4 py-2 w-[12%]">{row.timestamp}</td>
                        <td className="px-4 py-2 text-center w-[12%]">{row.duration.toFixed(2)}</td>
                        <td className="px-4 py-2 text-center w-[12%]">{row.temperature.toFixed(1)}</td>
                        <td className="px-4 py-2 text-center w-[13%]">{row.cpuPerformance.toFixed(1)}</td>
                        <td className="px-4 py-2 text-center w-[13%]">{row.gpuFps.toFixed(1)}</td>
                        <td className="px-4 py-2 text-center w-[20%]">{`${row.memoryUsage} / ${(row.memoryTotal / 1024).toFixed(1)} GB`}</td>
                        <td className={`px-4 py-2 font-semibold w-[10%] ${getStatusColor(row.status)}`}>{row.status}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default DataTable;