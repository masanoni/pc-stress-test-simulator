import React from 'react';
import type { TestState } from '../types';

interface ControlsProps {
  testState: TestState;
  onStart: (isSingleCycle: boolean) => void;
  onStop: () => void;
  onExport: () => void;
  durationMinutes: number;
  setDurationMinutes: (duration: number) => void;
  progress: number;
  elapsedTime: number;
  totalDuration: number;
  isHardwareLoading: boolean;
}

const Button: React.FC<{ onClick?: () => void; disabled?: boolean; children: React.ReactNode; className: string }> = ({ onClick, disabled, children, className }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`w-full px-4 py-3 font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${className}`}
    >
        {children}
    </button>
);

const Controls: React.FC<ControlsProps> = ({ testState, onStart, onStop, onExport, durationMinutes, setDurationMinutes, progress, elapsedTime, totalDuration, isHardwareLoading }) => {
    const isRunning = testState === 'testing' || testState === 'resting';
    
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg p-6 border border-gray-700">
      <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-cyan-400"><path d="M12.22 2h-4.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.44.25a2 2 0 0 1-2 1.73V20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.29a2 2 0 0 1-2-1.73l-.44-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2h-4.44"></path><path d="M7 14h10"></path></svg>
        Test Controls
      </h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-300 mb-1">
            Test Duration (minutes)
          </label>
          <input
            type="number"
            id="duration"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            disabled={isRunning || isHardwareLoading}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
            <Button onClick={() => onStart(true)} disabled={isRunning || isHardwareLoading} className="bg-yellow-500 hover:bg-yellow-400 text-black focus:ring-yellow-400">
                Quick Test
            </Button>
            <Button onClick={() => onStart(false)} disabled={isRunning || isHardwareLoading} className="bg-cyan-500 hover:bg-cyan-400 text-black focus:ring-cyan-500">
                Start Test
            </Button>
            <Button onClick={onStop} disabled={!isRunning} className="col-span-2 bg-red-600 hover:bg-red-500 text-white focus:ring-red-500">
                Stop Test
            </Button>
        </div>

        {isRunning && (
          <div className="pt-4">
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-cyan-400 capitalize">{testState}...</span>
                <span className="text-sm font-medium text-gray-300">{formatTime(elapsedTime)} / {formatTime(totalDuration)}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        )}
        
        {testState === 'finished' && <p className="text-center text-green-400 font-semibold pt-2">Test Completed!</p>}

        <div className="pt-2">
            <Button onClick={onExport} disabled={isRunning || isHardwareLoading} className="bg-gray-600 hover:bg-gray-500 text-white focus:ring-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Export CSV
            </Button>
        </div>
      </div>
    </div>
  );
};

export default Controls;