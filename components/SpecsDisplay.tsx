import React from 'react';
import type { HardwareInfo } from '../types';

interface SpecsDisplayProps {
  hardwareInfo: HardwareInfo | null;
  isLoading: boolean;
  selectedGpuIndex: number;
  setSelectedGpuIndex: (index: number) => void;
  isTestRunning: boolean;
}

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: string | number; unit: string }> = ({ icon, label, value, unit }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex items-center">
      <span className="text-cyan-400">{icon}</span>
      <span className="ml-3 font-medium text-gray-300">{label}</span>
    </div>
    <span className="font-mono text-lg text-white break-all text-right">{value} <span className="text-sm text-gray-400">{unit}</span></span>
  </div>
);

const SpecsDisplay: React.FC<SpecsDisplayProps> = ({ hardwareInfo, isLoading, selectedGpuIndex, setSelectedGpuIndex, isTestRunning }) => {
  if (isLoading) {
    return (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg p-6 border border-gray-700 flex items-center justify-center h-64">
             <div className="flex flex-col items-center">
                <svg className="animate-spin h-8 w-8 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="mt-3 text-gray-400">Detecting hardware...</p>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg p-6 border border-gray-700">
      <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-cyan-400"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect><rect x="6" y="6" width="4" height="4"></rect><rect x="14" y="6" width="4" height="4"></rect><rect x="6" y="14" width="4" height="4"></rect><rect x="14" y="14" width="4" height="4"></rect></svg>
        System Specifications
      </h2>
      <div className="divide-y divide-gray-700">
        <InfoRow 
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>}
            label="CPU Cores" 
            value={hardwareInfo?.cpuCores || 'N/A'} 
            unit="Logical" 
        />
        <div className="py-3">
             <div className="flex items-center">
                <span className="text-cyan-400"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12H3L3 5a2 2 0 0 1 2-2h3"></path><path d="M19 12h2L21 5a2 2 0 0 0-2-2h-3"></path><path d="M5 16v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"></path><line x1="4" y1="8" x2="20" y2="8"></line><line x1="12" y1="4" x2="12" y2="8"></line></svg></span>
                <span className="ml-3 font-medium text-gray-300">GPU (Select to Test)</span>
            </div>
            <div className="mt-2 space-y-2 pl-9">
                {hardwareInfo?.gpus && hardwareInfo.gpus.length > 0 ? (
                    hardwareInfo.gpus.map((gpu, index) => (
                        <label key={index} className={`flex items-center text-sm ${isTestRunning ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
                            <input
                                type="radio"
                                name="gpu-selection"
                                className="h-4 w-4 text-cyan-500 bg-gray-700 border-gray-600 focus:ring-cyan-600"
                                checked={selectedGpuIndex === index}
                                onChange={() => setSelectedGpuIndex(index)}
                                disabled={isTestRunning}
                            />
                            <span className="ml-2 text-gray-300">{gpu.name}</span>
                        </label>
                    ))
                ) : (
                     <p className="text-gray-400 text-sm">No compatible GPU found.</p>
                )}
            </div>
        </div>
        <InfoRow
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"></path><path d="M12 2v20"></path></svg>}
            label="Memory" 
            value={hardwareInfo?.memory || 'N/A'} 
            unit="GB (Approx.)" 
        />
      </div>
    </div>
  );
};

export default SpecsDisplay;