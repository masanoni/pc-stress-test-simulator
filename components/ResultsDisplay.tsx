
import React from 'react';
import PerformanceChart from './PerformanceChart';
import DataTable from './DataTable';
import type { TestDataPoint } from '../types';

interface ResultsDisplayProps {
  data: TestDataPoint[];
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg p-4 sm:p-6 border border-gray-700 h-full flex flex-col">
      <h2 className="text-2xl font-semibold text-white mb-4 flex items-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-cyan-400"><path d="M2 12h3v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9h3"></path><path d="M17.5 12V4a2 2 0 0 0-2-2H8.5a2 2 0 0 0-2 2v8"></path></svg>
        Live Performance Data
      </h2>
      {data.length === 0 ? (
        <div className="flex-grow flex items-center justify-center">
            <p className="text-gray-400">Start a test to see live data and charts.</p>
        </div>
      ) : (
        <div className="flex-grow flex flex-col min-h-0">
            {/* Chart Area with fixed height */}
            <div className="flex-shrink-0 h-[600px] xl:h-[700px]">
                <PerformanceChart data={data} />
            </div>
            {/* Table Area that grows and scrolls */}
            <div className="flex-grow mt-6 min-h-0">
                <DataTable data={data} />
            </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;