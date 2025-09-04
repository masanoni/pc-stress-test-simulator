/// <reference path="webgpu.d.ts" />

export interface GpuInfo {
  name: string;
  adapter: GPUAdapter | null;
}

export interface HardwareInfo {
  cpuCores: number;
  memory: number;
  gpus: GpuInfo[];
}

export interface TestDataPoint {
  cycle: number;
  timestamp: string;
  duration: number; // Time in seconds to complete the workload
  temperature: number;
  status: 'OK' | 'Throttled' | 'Error';
  memoryUsage: number; // Simulated memory usage in MB
  memoryTotal: number; // Total system memory in MB
  cpuPerformance: number; // M-ops / second
  gpuFps: number; // Calculated GPU Frames Per Second
}

export type TestState = 'idle' | 'testing' | 'resting' | 'stopping' | 'finished';
