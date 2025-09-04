/// <reference path="webgpu.d.ts" />

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useHardwareInfo } from './hooks/useHardwareInfo';
import Header from './components/Header';
import SpecsDisplay from './components/SpecsDisplay';
import Controls from './components/Controls';
import ResultsDisplay from './components/ResultsDisplay';
import type { TestDataPoint, TestState } from './types';

// --- Constants for the workload ---
const GPU_FRAMES_TO_RENDER = 720; // Number of frames to render per cycle for GPU test
const CPU_WORKLOAD_ITEMS = 3_000_000; // Increased items for more measurable load
const MEMORY_HOG_MB = 256; // MB of memory to simulate using per cycle

const App: React.FC = () => {
    const [hardwareInfo, isLoadingHardware] = useHardwareInfo();
    const [testState, setTestState] = useState<TestState>('idle');
    const [testData, setTestData] = useState<TestDataPoint[]>([]);
    const [durationMinutes, setDurationMinutes] = useState(60);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [selectedGpuIndex, setSelectedGpuIndex] = useState(0);

    const workersRef = useRef<Worker[]>([]);
    const animationFrameRef = useRef<number>(0);
    const simulatedTemperatureRef = useRef<number>(35);
    const cycleCounterRef = useRef<number>(0);
    const memoryHogRef = useRef<any[] | null>(null);

    const totalDurationSeconds = durationMinutes * 60;

    const cleanup = useCallback(() => {
        workersRef.current.forEach(worker => worker.terminate());
        workersRef.current = [];
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = 0;
        }
        memoryHogRef.current = null; // Release memory
    }, []);

    const workerScript = `
        self.onmessage = (e) => {
            if (e.data.command === 'start') {
                const data = new Array(e.data.workloadItems).fill(0).map((_, i) => Math.sin(i) * Math.sqrt(i));
                let result = 0;
                for (let i = 0; i < data.length; i++) {
                    result += Math.atan(data[i]) * Math.cos(data[i]);
                }
                self.postMessage({ result });
            }
        };
    `;
    
    const wgslShader = `
        struct Uniforms {
            resolution: vec2<f32>,
            time: f32,
        };

        @group(0) @binding(0) var<uniform> uniforms: Uniforms;

        fn random(st : vec2<f32>) -> f32 {
            return fract(sin(dot(st.xy, vec2<f32>(12.9898,78.233))) * 43758.5453123);
        }

        fn noise(st : vec2<f32>) -> f32 {
            let i : vec2<f32> = floor(st);
            let f : vec2<f32> = fract(st);

            let a = random(i);
            let b = random(i + vec2<f32>(1.0, 0.0));
            let c = random(i + vec2<f32>(0.0, 1.0));
            let d = random(i + vec2<f32>(1.0, 1.0));

            let u : vec2<f32> = f*f*(3.0-2.0*f);
            return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
        }

        @vertex
        fn vs_main(@builtin(vertex_index) in_vertex_index: u32) -> @builtin(position) vec4<f32> {
            let pos = array<vec2<f32>, 4>(
                vec2<f32>(-1.0, -1.0),
                vec2<f32>(1.0, -1.0),
                vec2<f32>(-1.0, 1.0),
                vec2<f32>(1.0, 1.0),
            );
            return vec4<f32>(pos[in_vertex_index], 0.0, 1.0);
        }

        @fragment
        fn fs_main(@builtin(position) frag_coord: vec4<f32>) -> @location(0) vec4<f32> {
            var st = frag_coord.xy / uniforms.resolution.xy;
            st.x = st.x * (uniforms.resolution.x / uniforms.resolution.y);
            st = st + st + sin(uniforms.time * 0.1);
            let color = noise(st * 5.0 + uniforms.time * 0.2);
            return vec4<f32>(color, color * 0.5, sin(color + uniforms.time), 1.0);
        }
    `;
    
    const runGpuTest = (adapter: GPUAdapter | null): Promise<number> => {
        return new Promise(async (resolve, reject) => {
            if (!adapter || !('requestDevice' in adapter)) {
                return reject(new Error("WebGPU not supported or adapter is invalid."));
            }
            
            const startTime = performance.now();
            const device = await adapter.requestDevice();
            
            const canvas = document.createElement('canvas');
            canvas.width = 256;
            canvas.height = 256;
            // FIX: Explicitly cast the context to GPUCanvasContext to fix type errors on 'configure' and 'getCurrentTexture'.
            // FIX: Cast via `unknown` to fix TypeScript error for incompatible types.
            const context = canvas.getContext('webgpu') as unknown as GPUCanvasContext | null;
            if(!context) return reject(new Error("Could not get WebGPU context."));

            const presentationFormat = navigator.gpu.getPreferredCanvasFormat();
            context.configure({ device, format: presentationFormat });

            const shaderModule = device.createShaderModule({ code: wgslShader });
            const pipeline = device.createRenderPipeline({
                layout: 'auto',
                vertex: { module: shaderModule, entryPoint: 'vs_main' },
                fragment: { module: shaderModule, entryPoint: 'fs_main', targets: [{ format: presentationFormat }] },
                primitive: { topology: 'triangle-strip' },
            });

            const uniformBufferSize = 2 * 4 + 4 + 4; // vec2 + f32 + padding
            const uniformBuffer = device.createBuffer({
                size: uniformBufferSize,
                usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
            });

            const bindGroup = device.createBindGroup({
                layout: pipeline.getBindGroupLayout(0),
                entries: [{ binding: 0, resource: { buffer: uniformBuffer }}],
            });

            let framesRendered = 0;
            const render = (time: number) => {
                if (framesRendered >= GPU_FRAMES_TO_RENDER || testState === 'stopping') {
                    const endTime = performance.now();
                    const durationSeconds = (endTime - startTime) / 1000;
                    device.destroy();
                    resolve(durationSeconds);
                    return;
                }
                
                const uniformData = new Float32Array([canvas.width, canvas.height, time * 0.001]);
                device.queue.writeBuffer(uniformBuffer, 0, uniformData);

                const commandEncoder = device.createCommandEncoder();
                const passEncoder = commandEncoder.beginRenderPass({
                    colorAttachments: [{ view: context.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store', clearValue: { r: 0, g: 0, b: 0, a: 1 }}],
                });
                passEncoder.setPipeline(pipeline);
                passEncoder.setBindGroup(0, bindGroup);
                passEncoder.draw(4);
                passEncoder.end();
                device.queue.submit([commandEncoder.finish()]);

                framesRendered++;
                animationFrameRef.current = requestAnimationFrame(render);
            };
            animationFrameRef.current = requestAnimationFrame(render);
        });
    }

    useEffect(() => {
        let timeoutId: number;

        if (testState === 'testing') {
            const runTestCycle = async () => {
                const cycleStartTime = Date.now();
                
                // Simulate Memory Load
                const memoryHogSize = (MEMORY_HOG_MB * 1024 * 1024) / 8; // 8 bytes per number
                memoryHogRef.current = new Array(memoryHogSize).fill(0).map(() => Math.random());
                
                // Start CPU Workers
                const cores = hardwareInfo?.cpuCores || 1;
                const blob = new Blob([workerScript], { type: 'application/javascript' });
                const workerUrl = URL.createObjectURL(blob);
                workersRef.current = Array.from({ length: cores }, () => new Worker(workerUrl));
                
                const cpuStartTime = performance.now();
                const cpuPromises = workersRef.current.map(worker => {
                    return new Promise(resolve => {
                        worker.onmessage = (e) => resolve(e.data.result);
                        worker.postMessage({ command: 'start', workloadItems: CPU_WORKLOAD_ITEMS });
                    });
                });

                // Start GPU Test on selected adapter
                const selectedAdapter = hardwareInfo?.gpus[selectedGpuIndex]?.adapter;
                const gpuPromise = runGpuTest(selectedAdapter);

                const cpuResults = await Promise.all(cpuPromises);
                const cpuEndTime = performance.now();
                const cpuDurationSeconds = (cpuEndTime - cpuStartTime) / 1000;
                const totalCpuOps = CPU_WORKLOAD_ITEMS * cores;
                const cpuPerformance = cpuDurationSeconds > 0 ? (totalCpuOps / cpuDurationSeconds) / 1_000_000 : 0; // M-ops/s

                const gpuDuration = await gpuPromise;
                const gpuFps = gpuDuration > 0 ? GPU_FRAMES_TO_RENDER / gpuDuration : 0;
                
                const cycleEndTime = Date.now();
                const duration = (cycleEndTime - cycleStartTime) / 1000;
                
                cleanup();

                simulatedTemperatureRef.current = Math.min(95, simulatedTemperatureRef.current + Math.random() * 4 + 2);
                const isThrottled = simulatedTemperatureRef.current > 85;
                
                const newData: TestDataPoint = {
                    cycle: cycleCounterRef.current + 1,
                    timestamp: new Date().toLocaleTimeString(),
                    duration: parseFloat(duration.toFixed(2)),
                    temperature: parseFloat(simulatedTemperatureRef.current.toFixed(1)),
                    status: isThrottled ? 'Throttled' : 'OK',
                    memoryUsage: MEMORY_HOG_MB,
                    memoryTotal: (hardwareInfo?.memory || 0) * 1024,
                    cpuPerformance: parseFloat(cpuPerformance.toFixed(2)),
                    gpuFps: parseFloat(gpuFps.toFixed(1))
                };
                setTestData(prev => [...prev, newData]);
                setElapsedTime(prev => prev + duration + 6); // Test duration + rest
                setTestState('resting');
            };
            
            runTestCycle().catch(error => {
                console.error("Test cycle failed:", error);
                handleStop();
            });

        } else if (testState === 'resting') {
            simulatedTemperatureRef.current = Math.max(35, simulatedTemperatureRef.current - Math.random() * 2 - 1); // Decrease temp
            cycleCounterRef.current++;

            if (durationMinutes > 0 && elapsedTime >= totalDurationSeconds) {
                setTestState('finished');
                return;
            }
            if (durationMinutes === 0.3 && cycleCounterRef.current >=1){ // Quick test ends after 1 cycle
                setTestState('finished');
                return;
            }

            timeoutId = window.setTimeout(() => {
                setTestState('testing');
            }, 6000);
        }

        return () => {
            clearTimeout(timeoutId);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [testState, hardwareInfo, selectedGpuIndex]);

    const handleStart = (isSingleCycle: boolean) => {
        if(!hardwareInfo) return;
        setTestData([]);
        cycleCounterRef.current = 0;
        setElapsedTime(0);
        simulatedTemperatureRef.current = 35;
        if (isSingleCycle) {
            setDurationMinutes(0.3); // Special value for single cycle
        }
        setTestState('testing');
    };

    const handleStop = () => {
        setTestState('stopping');
        cleanup();
        setTimeout(() => setTestState('idle'), 100);
    };

    const handleExport = () => {
        if (testData.length === 0 || !hardwareInfo) return;

        // System Specs
        const specsHeader = `System Specification,Value\n`;
        const cpuSpec = `CPU Cores,${hardwareInfo.cpuCores || 'N/A'}\n`;
        const selectedGpuName = hardwareInfo.gpus[selectedGpuIndex]?.name || 'N/A';
        const gpuSpec = `GPU (Tested),"${selectedGpuName}"\n`; // Quote GPU name in case it contains commas
        const memSpec = `Memory (GB),${hardwareInfo.memory || 'N/A'}\n`;
        const specsContent = specsHeader + cpuSpec + gpuSpec + memSpec;

        // Test Data
        const headers = Object.keys(testData[0]).join(',');
        const rows = testData.map(row => Object.values(row).join(','));
        const dataContent = [headers, ...rows].join('\n');
        
        const csvContent = `${specsContent}\n\n${dataContent}`;
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `stress-test-report-${new Date().toISOString()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <Header />
                <main className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 flex flex-col gap-8">
                        <SpecsDisplay 
                            hardwareInfo={hardwareInfo} 
                            isLoading={isLoadingHardware}
                            selectedGpuIndex={selectedGpuIndex}
                            setSelectedGpuIndex={setSelectedGpuIndex}
                            isTestRunning={testState !== 'idle' && testState !== 'finished'}
                        />
                        <Controls
                            testState={testState}
                            onStart={handleStart}
                            onStop={handleStop}
                            onExport={handleExport}
                            durationMinutes={durationMinutes}
                            setDurationMinutes={setDurationMinutes}
                            progress={totalDurationSeconds > 0 ? (elapsedTime / totalDurationSeconds) * 100 : 0}
                            elapsedTime={elapsedTime}
                            totalDuration={totalDurationSeconds}
                            isHardwareLoading={isLoadingHardware}
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <ResultsDisplay data={testData} />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;