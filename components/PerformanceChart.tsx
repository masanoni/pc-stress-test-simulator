import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TestDataPoint } from '../types';

interface PerformanceChartProps {
  data: TestDataPoint[];
}

const commonTooltipProps = {
    contentStyle: { 
        backgroundColor: 'rgba(31, 41, 55, 0.8)', 
        borderColor: '#4A5568',
        backdropFilter: 'blur(4px)'
    }, 
    labelStyle: { color: '#E5E7EB' }
};

const commonLegendProps = {
    wrapperStyle: { paddingTop: '10px' }
};

const ChartTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-sm font-semibold text-gray-300 text-center mb-1">{children}</h3>
);

const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between">
      {/* Performance Chart */}
      <div className="flex-1 min-h-0">
        <ChartTitle>GPU &amp; Cycle Performance</ChartTitle>
        <ResponsiveContainer>
          <LineChart data={data} syncId="stressTestCharts" margin={{ top: 5, right: 20, left: -5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="cycle" stroke="#A0AEC0" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" stroke="#FBBF24" label={{ value: 's', angle: -90, position: 'insideLeft', fill: '#FBBF24' }} tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" stroke="#60A5FA" label={{ value: 'FPS', angle: -90, position: 'insideRight', fill: '#60A5FA' }} tick={{ fontSize: 12 }}/>
            <Tooltip {...commonTooltipProps} />
            <Legend {...commonLegendProps} />
            <Line yAxisId="left" type="monotone" dataKey="duration" name="Duration (s)" stroke="#FBBF24" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="gpuFps" name="GPU FPS" stroke="#60A5FA" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* CPU Chart */}
      <div className="flex-1 min-h-0 mt-4">
        <ChartTitle>CPU Performance</ChartTitle>
        <ResponsiveContainer>
          <LineChart data={data} syncId="stressTestCharts" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="cycle" stroke="#A0AEC0" tick={{ fontSize: 12 }}/>
            <YAxis stroke="#4ADE80" label={{ value: 'M-ops/s', angle: -90, position: 'insideLeft', fill: '#4ADE80' }} tick={{ fontSize: 12 }} />
            <Tooltip {...commonTooltipProps} />
            <Legend {...commonLegendProps} />
            <Line type="monotone" dataKey="cpuPerformance" name="CPU Perf (M-ops/s)" stroke="#4ADE80" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Temperature Chart */}
      <div className="flex-1 min-h-0 mt-4">
        <ChartTitle>Simulated Temperature</ChartTitle>
        <ResponsiveContainer>
          <LineChart data={data} syncId="stressTestCharts" margin={{ top: 5, right: 20, left: -5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="cycle" stroke="#A0AEC0" tick={{ fontSize: 12 }}/>
            <YAxis stroke="#F87171" label={{ value: '°C', angle: -90, position: 'insideLeft', fill: '#F87171' }} tick={{ fontSize: 12 }} />
            <Tooltip {...commonTooltipProps} />
            <Legend {...commonLegendProps} />
            <Line type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#F87171" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Memory Chart */}
      <div className="flex-1 min-h-0 mt-4">
        <ChartTitle>Simulated Memory Usage</ChartTitle>
        <ResponsiveContainer>
          <LineChart data={data} syncId="stressTestCharts" margin={{ top: 5, right: 20, left: -5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="cycle" stroke="#A0AEC0" label={{ value: 'Cycle', position: 'insideBottom', offset: -5, fill: '#A0AEC0' }} tick={{ fontSize: 12 }} />
            <YAxis stroke="#38BDF8" label={{ value: 'MB', angle: -90, position: 'insideLeft', fill: '#38BDF8' }} tick={{ fontSize: 12 }}/>
            <Tooltip {...commonTooltipProps} />
            <Legend {...commonLegendProps} />
            <Line type="monotone" dataKey="memoryUsage" name="Memory (MB)" stroke="#38BDF8" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;