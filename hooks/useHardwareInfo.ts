/// <reference path="../webgpu.d.ts" />

import { useState, useEffect } from 'react';
import type { HardwareInfo, GpuInfo } from '../types';

export const useHardwareInfo = (): [HardwareInfo | null, boolean] => {
  const [hardwareInfo, setHardwareInfo] = useState<HardwareInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // A safe function to get adapter info. Returns null if the method doesn't exist or fails.
    const getSafeAdapterInfo = async (adapter: GPUAdapter): Promise<GPUAdapterInfo | null> => {
        if (typeof adapter.requestAdapterInfo !== 'function') {
            console.warn("adapter.requestAdapterInfo() is not supported on this browser.");
            return null;
        }
        try {
            return await adapter.requestAdapterInfo();
        } catch (e) {
            console.error("Could not get adapter info:", e);
            return null;
        }
    };

    const getHardwareInfo = async () => {
      setIsLoading(true);
      
      const cpuCores = navigator.hardwareConcurrency || 0;
      const memory = (navigator as any).deviceMemory || 0;
      const gpus: GpuInfo[] = [];

      if ('gpu' in navigator) {
        try {
          // Request both adapters first.
          const highPerfAdapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
          const lowPowerAdapter = await navigator.gpu.requestAdapter({ powerPreference: 'low-power' });

          // Safely get their info.
          const highPerfInfo = highPerfAdapter ? await getSafeAdapterInfo(highPerfAdapter) : null;
          const lowPowerInfo = lowPowerAdapter ? await getSafeAdapterInfo(lowPowerAdapter) : null;

          if (highPerfAdapter) {
            const description = highPerfInfo?.description || 'Unknown High-Performance GPU';
            gpus.push({ name: `(High Performance) ${description}`.trim(), adapter: highPerfAdapter });
          }

          if (lowPowerAdapter) {
            // Avoid adding duplicates if high-perf and low-power are the same GPU.
            // This check is now safe because we are using the info objects we already fetched safely.
            const isDuplicate = highPerfInfo && lowPowerInfo && (highPerfInfo.device === lowPowerInfo.device && highPerfInfo.vendor === lowPowerInfo.vendor);
            
            if (!isDuplicate) {
               const description = lowPowerInfo?.description || 'Unknown Power-Saving GPU';
               gpus.push({ name: `(Power Saving) ${description}`.trim(), adapter: lowPowerAdapter });
            }
          }
        } catch (e) {
            console.error("Could not get WebGPU adapter:", e);
        }
      }
      
      if (gpus.length === 0) {
         let gpuName = 'N/A (WebGPU not available)';
         try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (gl && gl instanceof WebGLRenderingContext) {
              const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
              if (debugInfo) {
                gpuName = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
              }
            }
         } catch (e) {
            console.error("Could not get GPU info via WebGL:", e);
         }
         gpus.push({ name: gpuName, adapter: null });
      }

      setHardwareInfo({ cpuCores, memory, gpus });
      setIsLoading(false);
    };

    getHardwareInfo();
  }, []);

  return [hardwareInfo, isLoading];
};
