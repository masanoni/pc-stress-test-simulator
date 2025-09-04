// Type definitions for non-npm package WebGPU API 1.0
// Project: https://gpuweb.github.io/gpuweb/
// Definitions by: Olivier Crandall <https://github.com/imoya>
//                 Kai Ninomiya <https://github.com/kainino0x>
//                 Jean-Yves Dupuis <https://github.com/j-y-dupuis>
// Definitions: https://github.com/DefinitelyTyped/DefinitelyTyped

/// <reference lib="dom" />

type GPUIntegerCoordinate = number;
type GPUIndex32 = number;
type GPUSize32 = number;
type GPUSize64 = number;
type GPUSignedOffset32 = number;
type GPUSampleMask = number;
type GPUFlagsConstant = number;

interface GPUBindingResource { }
interface GPUPipelineErrorInit {
    reason: GPUPipelineErrorReason;
}
interface GPUCanvasConfiguration {
    device: GPUDevice;
    format: GPUTextureFormat;
    usage?: GPUTextureUsageFlags;
    viewFormats?: GPUTextureFormat[];
    colorSpace?: PredefinedColorSpace;
    alphaMode?: GPUCanvasAlphaMode;
}
interface GPUColorDict {
    r: number;
    g: number;
    b: number;
    a: number;
}
// FIX: Add missing definition for GPUQueueDescriptor.
interface GPUQueueDescriptor extends GPUObjectDescriptorBase {}
interface GPUDeviceDescriptor extends GPUObjectDescriptorBase {
    requiredFeatures?: GPUFeatureName[];
    requiredLimits?: Record<string, GPUSize64>;
    defaultQueue?: GPUQueueDescriptor;
}
interface GPUImageDataLayout {
    offset?: GPUSize64;
    bytesPerRow?: GPUSize32;
    rowsPerImage?: GPUSize32;
}
interface GPUObjectDescriptorBase {
    label?: string;
}
interface GPUOrigin2DDict {
    x?: GPUIntegerCoordinate;
    y?: GPUIntegerCoordinate;
}
interface GPUOrigin3DDict {
    x?: GPUIntegerCoordinate;
    y?: GPUIntegerCoordinate;
    z?: GPUIntegerCoordinate;
}
interface GPUPipelineDescriptorBase extends GPUObjectDescriptorBase {
    layout: GPUPipelineLayout | "auto";
}
interface GPURequestAdapterOptions {
    powerPreference?: GPUPowerPreference;
    forceFallbackAdapter?: boolean;
}
interface GPUSamplerDescriptor extends GPUObjectDescriptorBase {
    addressModeU?: GPUAddressMode;
    addressModeV?: GPUAddressMode;
    addressModeW?: GPUAddressMode;
    magFilter?: GPUFilterMode;
    minFilter?: GPUFilterMode;
    mipmapFilter?: GPUMipmapFilterMode;
    lodMinClamp?: number;
    lodMaxClamp?: number;
    compare?: GPUCompareFunction;
    maxAnisotropy?: number;
}
interface GPUSupportedLimits {
    readonly maxTextureDimension1D: number;
    readonly maxTextureDimension2D: number;
    readonly maxTextureDimension3D: number;
    readonly maxTextureArrayLayers: number;
    readonly maxBindGroups: number;
    readonly maxDynamicUniformBuffersPerPipelineLayout: number;
    readonly maxDynamicStorageBuffersPerPipelineLayout: number;
    readonly maxSampledTexturesPerShaderStage: number;
    readonly maxSamplersPerShaderStage: number;
    readonly maxStorageBuffersPerShaderStage: number;
    readonly maxStorageTexturesPerShaderStage: number;
    readonly maxUniformBuffersPerShaderStage: number;
    readonly maxUniformBufferBindingSize: number;
    readonly maxStorageBufferBindingSize: number;
    readonly minUniformBufferOffsetAlignment: number;
    readonly minStorageBufferOffsetAlignment: number;
    readonly maxVertexBuffers: number;
    readonly maxVertexAttributes: number;
    readonly maxVertexBufferArrayStride: number;
    readonly maxInterStageShaderComponents: number;
    readonly maxComputeWorkgroupStorageSize: number;
    readonly maxComputeInvocationsPerWorkgroup: number;
    readonly maxComputeWorkgroupSizeX: number;
    readonly maxComputeWorkgroupSizeY: number;
    readonly maxComputeWorkgroupSizeZ: number;
    readonly maxComputeWorkgroupsPerDimension: number;
}
interface GPUTextureViewDescriptor extends GPUObjectDescriptorBase {
    format?: GPUTextureFormat;
    dimension?: GPUTextureViewDimension;
    aspect?: GPUTextureAspect;
    baseMipLevel?: GPUSize32;
    mipLevelCount?: GPUSize32;
    baseArrayLayer?: GPUSize32;
    arrayLayerCount?: GPUSize32;
}
interface GPUObjectBase {
    label: string | null;
}
interface GPUAdapter {
    readonly features: GPUSupportedFeatures;
    readonly limits: GPUSupportedLimits;
    readonly isFallbackAdapter: boolean;
    requestDevice(descriptor?: GPUDeviceDescriptor): Promise<GPUDevice>;
    requestAdapterInfo(): Promise<GPUAdapterInfo>;
}
interface GPUAdapterInfo {
    readonly vendor: string;
    readonly architecture: string;
    readonly device: string;
    readonly description: string;
}
interface GPUBindGroup extends GPUObjectBase {
    readonly __brand: "GPUBindGroup";
}
interface GPUBindGroupLayout extends GPUObjectBase {
    readonly __brand: "GPUBindGroupLayout";
}
interface GPUBuffer extends GPUObjectBase {
    readonly __brand: "GPUBuffer";
    readonly size: GPUSize64;
    readonly usage: GPUBufferUsageFlags;
    readonly mapState: GPUBufferMapState;
    getMappedRange(offset?: GPUSize64, size?: GPUSize64): ArrayBuffer;
    mapAsync(mode: GPUMapModeFlags, offset?: GPUSize64, size?: GPUSize64): Promise<void>;
    unmap(): void;
    destroy(): void;
}
interface GPUCanvasContext {
    readonly canvas: HTMLCanvasElement | OffscreenCanvas;
    configure(configuration: GPUCanvasConfiguration): void;
    unconfigure(): void;
    getCurrentTexture(): GPUTexture;
}
interface GPUCommandBuffer extends GPUObjectBase {
    readonly __brand: "GPUCommandBuffer";
}
interface GPUCommandEncoder extends GPUObjectBase {
    readonly __brand: "GPUCommandEncoder";
    beginRenderPass(descriptor: GPURenderPassDescriptor): GPURenderPassEncoder;
    beginComputePass(descriptor?: GPUComputePassDescriptor): GPUComputePassEncoder;
    copyBufferToBuffer(
        source: GPUBuffer,
        sourceOffset: GPUSize64,
        destination: GPUBuffer,
        destinationOffset: GPUSize64,
        size: GPUSize64,
    ): void;
    copyBufferToTexture(
        source: GPUImageCopyBuffer,
        destination: GPUImageCopyTexture,
        copySize: GPUExtent3D,
    ): void;
    copyTextureToBuffer(
        source: GPUImageCopyTexture,
        destination: GPUImageCopyBuffer,
        copySize: GPUExtent3D,
    ): void;
    copyTextureToTexture(
        source: GPUImageCopyTexture,
        destination: GPUImageCopyTexture,
        copySize: GPUExtent3D,
    ): void;
    pushDebugGroup(groupLabel: string): void;
    popDebugGroup(): void;
    insertDebugMarker(markerLabel: string): void;
    writeTimestamp(querySet: GPUQuerySet, queryIndex: GPUSize32): void;
    resolveQuerySet(
        querySet: GPUQuerySet,
        firstQuery: GPUSize32,
        queryCount: GPUSize32,
        destination: GPUBuffer,
        destinationOffset: GPUSize64,
    ): void;
    finish(descriptor?: GPUCommandBufferDescriptor): GPUCommandBuffer;
}
interface GPUComputePassEncoder {
    readonly __brand: "GPUComputePassEncoder";
    setPipeline(pipeline: GPUComputePipeline): void;
    dispatchWorkgroups(workgroupCountX: GPUSize32, workgroupCountY?: GPUSize32, workgroupCountZ?: GPUSize32): void;
    dispatchWorkgroupsIndirect(indirectBuffer: GPUBuffer, indirectOffset: GPUSize64): void;
    end(): void;
}
interface GPUComputePipeline extends GPUObjectBase {
    readonly __brand: "GPUComputePipeline";
    getBindGroupLayout(index: number): GPUBindGroupLayout;
}
interface GPUDevice extends EventTarget, GPUObjectBase {
    readonly __brand: "GPUDevice";
    readonly features: GPUSupportedFeatures;
    readonly limits: GPUSupportedLimits;
    readonly queue: GPUQueue;
    destroy(): void;
    createBuffer(descriptor: GPUBufferDescriptor): GPUBuffer;
    createTexture(descriptor: GPUTextureDescriptor): GPUTexture;
    createSampler(descriptor?: GPUSamplerDescriptor): GPUSampler;
    createBindGroupLayout(descriptor: GPUBindGroupLayoutDescriptor): GPUBindGroupLayout;
    createPipelineLayout(descriptor: GPUPipelineLayoutDescriptor): GPUPipelineLayout;
    createBindGroup(descriptor: GPUBindGroupDescriptor): GPUBindGroup;
    createShaderModule(descriptor: GPUShaderModuleDescriptor): GPUShaderModule;
    createComputePipeline(descriptor: GPUComputePipelineDescriptor): GPUComputePipeline;
    createRenderPipeline(descriptor: GPURenderPipelineDescriptor): GPURenderPipeline;
    createComputePipelineAsync(descriptor: GPUComputePipelineDescriptor): Promise<GPUComputePipeline>;
    createRenderPipelineAsync(descriptor: GPURenderPipelineDescriptor): Promise<GPURenderPipeline>;
    createCommandEncoder(descriptor?: GPUCommandEncoderDescriptor): GPUCommandEncoder;
    createRenderBundleEncoder(descriptor: GPURenderBundleEncoderDescriptor): GPURenderBundleEncoder;
    createQuerySet(descriptor: GPUQuerySetDescriptor): GPUQuerySet;
    readonly lost: Promise<GPUDeviceLostInfo>;
    pushErrorScope(filter: GPUErrorFilter): void;
    popErrorScope(): Promise<GPUError | null>;
    onuncapturederror: ((this: GPUDevice, ev: GPUUncapturedErrorEvent) => any) | null;
}
interface GPUDeviceLostInfo {
    readonly reason: "destroyed" | undefined;
    readonly message: string;
}
interface GPUFence extends GPUObjectBase {
    readonly __brand: "GPUFence";
    getCompletedValue(): GPUSize64;
    onCompletion(completionValue: GPUSize64): Promise<void>;
}
interface GPUQueue extends GPUObjectBase {
    readonly __brand: "GPUQueue";
    submit(commandBuffers: GPUCommandBuffer[]): void;
    onSubmittedWorkDone(): Promise<void>;
    writeBuffer(
        buffer: GPUBuffer,
        bufferOffset: GPUSize64,
        data: BufferSource | SharedArrayBuffer,
        dataOffset?: GPUSize64,
        size?: GPUSize64,
    ): void;
    writeTexture(
        destination: GPUImageCopyTexture,
        data: BufferSource | SharedArrayBuffer,
        dataLayout: GPUImageDataLayout,
        size: GPUExtent3D,
    ): void;
    copyExternalImageToTexture(
        source: GPUImageCopyExternalImage,
        destination: GPUImageCopyTextureTagged,
        copySize: GPUExtent3D,
    ): void;
}
interface GPUPipelineLayout extends GPUObjectBase {
    readonly __brand: "GPUPipelineLayout";
}
interface GPUQuerySet extends GPUObjectBase {
    readonly __brand: "GPUQuerySet";
    destroy(): void;
    readonly count: GPUSize32;
    readonly type: GPUQueryType;
}
interface GPURenderBundle extends GPUObjectBase {
    readonly __brand: "GPURenderBundle";
}
interface GPURenderBundleEncoder {
    readonly __brand: "GPURenderBundleEncoder";
    draw(
        vertexCount: GPUSize32,
        instanceCount?: GPUSize32,
        firstVertex?: GPUSize32,
        firstInstance?: GPUSize32,
    ): void;
    drawIndexed(
        indexCount: GPUSize32,
        instanceCount?: GPUSize32,
        firstIndex?: GPUSize32,
        baseVertex?: GPUSignedOffset32,
        firstInstance?: GPUSize32,
    ): void;
    drawIndirect(indirectBuffer: GPUBuffer, indirectOffset: GPUSize64): void;
    drawIndexedIndirect(indirectBuffer: GPUBuffer, indirectOffset: GPUSize64): void;
    finish(descriptor?: GPURenderBundleDescriptor): GPURenderBundle;
}
// FIX: Add missing methods `setPipeline`, `setBindGroup`, and `draw` to GPURenderPassEncoder.
interface GPURenderPassEncoder {
    readonly __brand: "GPURenderPassEncoder";
    setPipeline(pipeline: GPURenderPipeline): void;
    setBindGroup(index: GPUIndex32, bindGroup: GPUBindGroup, dynamicOffsets?: Iterable<number>): void;
    draw(vertexCount: GPUSize32, instanceCount?: GPUSize32, firstVertex?: GPUSize32, firstInstance?: GPUSize32): void;
    setViewport(x: number, y: number, width: number, height: number, minDepth: number, maxDepth: number): void;
    setScissorRect(x: GPUIntegerCoordinate, y: GPUIntegerCoordinate, width: GPUIntegerCoordinate, height: GPUIntegerCoordinate): void;
    setBlendConstant(color: GPUColor): void;
    setStencilReference(reference: GPUSampleMask): void;
    beginOcclusionQuery(queryIndex: GPUSize32): void;
    endOcclusionQuery(): void;
    executeBundles(bundles: GPURenderBundle[]): void;
    end(): void;
}
interface GPURenderPipeline extends GPUObjectBase {
    readonly __brand: "GPURenderPipeline";
    getBindGroupLayout(index: number): GPUBindGroupLayout;
}
interface GPUSampler extends GPUObjectBase {
    readonly __brand: "GPUSampler";
}
interface GPUShaderModule extends GPUObjectBase {
    readonly __brand: "GPUShaderModule";
    compilationInfo(): Promise<GPUCompilationInfo>;
}
interface GPUCompilationMessage {
    readonly message: string;
    readonly type: GPUCompilationMessageType;
    readonly lineNum: number;
    readonly linePos: number;
    readonly offset: number;
    readonly length: number;
}
interface GPUCompilationInfo {
    readonly messages: readonly GPUCompilationMessage[];
}
interface GPUSupportedFeatures {
    readonly size: number;
    has(value: GPUFeatureName): boolean;
    forEach(
        callbackfn: (value: GPUFeatureName, value2: GPUFeatureName, set: Set<GPUFeatureName>) => void,
        thisArg?: any,
    ): void;
}
interface GPUTexture extends GPUObjectBase {
    readonly __brand: "GPUTexture";
    createView(descriptor?: GPUTextureViewDescriptor): GPUTextureView;
    destroy(): void;
    readonly width: GPUSize32;
    readonly height: GPUSize32;
    readonly depthOrArrayLayers: GPUSize32;
    readonly mipLevelCount: GPUSize32;
    readonly sampleCount: GPUSize32;
    readonly dimension: GPUTextureDimension;
    readonly format: GPUTextureFormat;
    readonly usage: GPUTextureUsageFlags;
}
interface GPUTextureView extends GPUObjectBase {
    readonly __brand: "GPUTextureView";
}
interface GPUUncapturedErrorEvent extends Event {
    readonly error: GPUError;
}
interface GPU extends GPUObjectBase {
    readonly __brand: "GPU";
    requestAdapter(options?: GPURequestAdapterOptions): Promise<GPUAdapter | null>;
    getPreferredCanvasFormat(): GPUTextureFormat;
}
declare var GPUBufferUsage: {
    readonly MAP_READ: 0x0001;
    readonly MAP_WRITE: 0x0002;
    readonly COPY_SRC: 0x0004;
    readonly COPY_DST: 0x0008;
    readonly INDEX: 0x0010;
    readonly VERTEX: 0x0020;
    readonly UNIFORM: 0x0040;
    readonly STORAGE: 0x0080;
    readonly INDIRECT: 0x0100;
    readonly QUERY_RESOLVE: 0x0200;
};
declare var GPUMapMode: {
    readonly READ: 0x0001;
    readonly WRITE: 0x0002;
};
declare var GPUShaderStage: {
    readonly VERTEX: 0x1;
    readonly FRAGMENT: 0x2;
    readonly COMPUTE: 0x4;
};
declare var GPUTextureUsage: {
    readonly COPY_SRC: 0x01;
    readonly COPY_DST: 0x02;
    readonly TEXTURE_BINDING: 0x04;
    readonly STORAGE_BINDING: 0x08;
    readonly RENDER_ATTACHMENT: 0x10;
};
interface Navigator {
    readonly gpu: GPU;
}
interface WorkerNavigator {
    readonly gpu: GPU;
}

// Helper types
type GPUBufferUsageFlags = number;
type GPUColor = number[] | GPUColorDict;
type GPUOrigin2D = [GPUIntegerCoordinate, GPUIntegerCoordinate] | GPUOrigin2DDict;
type GPUOrigin3D = [GPUIntegerCoordinate, GPUIntegerCoordinate, GPUIntegerCoordinate] | GPUOrigin3DDict;
type GPUExtent3D = [GPUIntegerCoordinate, GPUIntegerCoordinate, GPUIntegerCoordinate] | GPUExtent3DDict;
type GPUExtent3DDict = {
    width: GPUIntegerCoordinate;
    height?: GPUIntegerCoordinate;
    depthOrArrayLayers?: GPUIntegerCoordinate;
};
type GPUMapModeFlags = number;
type GPUPowerPreference = "low-power" | "high-performance";
type GPUShaderStageFlags = number;
type GPUTextureUsageFlags = number;

// Descriptors
type GPUBufferDescriptor = GPUObjectDescriptorBase & {
    size: GPUSize64;
    usage: GPUBufferUsageFlags;
    mappedAtCreation?: boolean;
};
type GPUTextureDescriptor = GPUObjectDescriptorBase & {
    size: GPUExtent3D;
    mipLevelCount?: GPUSize32;
    sampleCount?: GPUSize32;
    dimension?: GPUTextureDimension;
    format: GPUTextureFormat;
    usage: GPUTextureUsageFlags;
    viewFormats?: GPUTextureFormat[];
};
type GPUBindGroupLayoutDescriptor = GPUObjectDescriptorBase & {
    entries: GPUBindGroupLayoutEntry[];
};
type GPUBindGroupLayoutEntry = {
    binding: GPUIndex32;
    visibility: GPUShaderStageFlags;
    buffer?: GPUBufferBindingLayout;
    sampler?: GPUSamplerBindingLayout;
    texture?: GPUTextureBindingLayout;
    storageTexture?: GPUStorageTextureBindingLayout;
    externalTexture?: GPUExternalTextureBindingLayout;
};
type GPUPipelineLayoutDescriptor = GPUObjectDescriptorBase & {
    bindGroupLayouts: GPUBindGroupLayout[];
};
type GPUBindGroupDescriptor = GPUObjectDescriptorBase & {
    layout: GPUBindGroupLayout;
    entries: GPUBindGroupEntry[];
};
type GPUBindGroupEntry = {
    binding: GPUIndex32;
    resource: GPUBindingResource;
};
type GPUShaderModuleDescriptor = GPUObjectDescriptorBase & {
    code: string | Uint32Array;
    sourceMap?: any;
    hints?: Record<string, GPUShaderModuleCompilationHint>;
};
type GPUShaderModuleCompilationHint = {
    layout?: GPUPipelineLayout | "auto";
};
type GPUComputePipelineDescriptor = GPUPipelineDescriptorBase & {
    compute: GPUProgrammableStage;
};
type GPURenderPipelineDescriptor = GPUPipelineDescriptorBase & {
    vertex: GPUVertexState;
    primitive?: GPUPrimitiveState;
    depthStencil?: GPUDepthStencilState;
    multisample?: GPUMultisampleState;
    fragment?: GPUFragmentState;
};
type GPUCommandEncoderDescriptor = GPUObjectDescriptorBase;
type GPURenderBundleEncoderDescriptor = GPUObjectDescriptorBase & {
    colorFormats: (GPUTextureFormat | null)[];
    depthStencilFormat?: GPUTextureFormat;
    sampleCount?: GPUSize32;
    depthReadOnly?: boolean;
    stencilReadOnly?: boolean;
};
type GPUQuerySetDescriptor = GPUObjectDescriptorBase & {
    type: GPUQueryType;
    count: GPUSize32;
};
type GPURenderPassDescriptor = GPUObjectDescriptorBase & {
    colorAttachments: (GPURenderPassColorAttachment | null)[];
    depthStencilAttachment?: GPURenderPassDepthStencilAttachment;
    occlusionQuerySet?: GPUQuerySet;
    timestampWrites?: GPURenderPassTimestampWrites;
};
type GPUComputePassDescriptor = GPUObjectDescriptorBase & {
    timestampWrites?: GPUComputePassTimestampWrites;
};
type GPURenderBundleDescriptor = GPUObjectDescriptorBase;
type GPUCommandBufferDescriptor = GPUObjectDescriptorBase;

// Layouts and States
type GPUBufferBindingLayout = {
    type?: GPUBufferBindingType;
    hasDynamicOffset?: boolean;
    minBindingSize?: GPUSize64;
};
type GPUSamplerBindingLayout = {
    type?: GPUSamplerBindingType;
};
type GPUTextureBindingLayout = {
    sampleType?: GPUTextureSampleType;
    viewDimension?: GPUTextureViewDimension;
    multisampled?: boolean;
};
type GPUStorageTextureBindingLayout = {
    access?: GPUStorageTextureAccess;
    format: GPUTextureFormat;
    viewDimension?: GPUTextureViewDimension;
};
type GPUExternalTextureBindingLayout = {};
type GPUProgrammableStage = {
    module: GPUShaderModule;
    entryPoint: string;
    constants?: Record<string, number>;
};
type GPUVertexState = GPUProgrammableStage & {
    buffers?: (GPUVertexBufferLayout | null)[];
};
type GPUVertexBufferLayout = {
    arrayStride: GPUSize64;
    stepMode?: GPUVertexStepMode;
    attributes: GPUVertexAttribute[];
};
type GPUVertexAttribute = {
    format: GPUVertexFormat;
    offset: GPUSize64;
    shaderLocation: GPUIndex32;
};
type GPUPrimitiveState = {
    topology?: GPUPrimitiveTopology;
    stripIndexFormat?: GPUIndexFormat;
    frontFace?: GPUFrontFace;
    cullMode?: GPUCullMode;
    unclippedDepth?: boolean;
};
type GPUDepthStencilState = {
    format: GPUTextureFormat;
    depthWriteEnabled?: boolean;
    depthCompare?: GPUCompareFunction;
    stencilFront?: GPUStencilFaceState;
    stencilBack?: GPUStencilFaceState;
    stencilReadMask?: GPUSampleMask;
    stencilWriteMask?: GPUSampleMask;
    depthBias?: GPUSignedOffset32;
    depthBiasSlopeScale?: number;
    depthBiasClamp?: number;
};
type GPUStencilFaceState = {
    compare?: GPUCompareFunction;
    failOp?: GPUStencilOperation;
    depthFailOp?: GPUStencilOperation;
    passOp?: GPUStencilOperation;
};
type GPUMultisampleState = {
    count?: GPUSize32;
    mask?: GPUSampleMask;
    alphaToCoverageEnabled?: boolean;
};
type GPUFragmentState = GPUProgrammableStage & {
    targets: (GPUColorTargetState | null)[];
};
type GPUColorTargetState = {
    format: GPUTextureFormat;
    blend?: GPUBlendState;
    writeMask?: GPUColorWriteFlags;
};
type GPUBlendState = {
    color: GPUBlendComponent;
    alpha: GPUBlendComponent;
};
type GPUBlendComponent = {
    operation?: GPUBlendOperation;
    srcFactor?: GPUBlendFactor;
    dstFactor?: GPUBlendFactor;
};

// Image Copy
type GPUImageCopyBuffer = GPUImageDataLayout & {
    buffer: GPUBuffer;
};
type GPUImageCopyTexture = {
    texture: GPUTexture;
    mipLevel?: GPUSize32;
    origin?: GPUOrigin3D;
    aspect?: GPUTextureAspect;
};
type GPUImageCopyExternalImage = {
    source: ImageBitmap | HTMLVideoElement | HTMLCanvasElement | OffscreenCanvas;
    origin?: GPUOrigin2D;
    flipY?: boolean;
};
type GPUImageCopyTextureTagged = GPUImageCopyTexture & {
    colorSpace?: PredefinedColorSpace;
    premultipliedAlpha?: boolean;
};

// Render Pass
type GPURenderPassColorAttachment = {
    view: GPUTextureView;
    resolveTarget?: GPUTextureView;
    clearValue?: GPUColor;
    loadOp: GPULoadOp;
    storeOp: GPUStoreOp;
};
type GPURenderPassDepthStencilAttachment = {
    view: GPUTextureView;
    depthClearValue?: number;
    depthLoadOp?: GPULoadOp;
    depthStoreOp?: GPUStoreOp;
    depthReadOnly?: boolean;
    stencilClearValue?: GPUSize32;
    stencilLoadOp?: GPULoadOp;
    stencilStoreOp?: GPUStoreOp;
    stencilReadOnly?: boolean;
};
type GPURenderPassTimestampWrites = {
    querySet: GPUQuerySet;
    beginningOfPassWriteIndex?: GPUSize32;
    endOfPassWriteIndex?: GPUSize32;
};
type GPUComputePassTimestampWrites = {
    querySet: GPUQuerySet;
    beginningOfPassWriteIndex?: GPUSize32;
    endOfPassWriteIndex?: GPUSize32;
};

// Errors
type GPUError = GPUOutOfMemoryError | GPUValidationError;
type GPUOutOfMemoryError = {
    readonly __brand: "GPUOutOfMemoryError";
};
type GPUValidationError = {
    readonly __brand: "GPUValidationError";
    readonly message: string;
};
type GPUPipelineError = {
    readonly __brand: "GPUPipelineError";
    readonly reason: GPUPipelineErrorReason;
    readonly message: string;
};
type GPUUncapturedErrorEventInit = EventInit & {
    error: GPUError;
};

// Enums
type GPUCanvasAlphaMode = "opaque" | "premultiplied";
type GPUAddressMode = "clamp-to-edge" | "repeat" | "mirror-repeat";
type GPUFilterMode = "nearest" | "linear";
type GPUMipmapFilterMode = "nearest" | "linear";
type GPUCompareFunction = "never" | "less" | "equal" | "less-equal" | "greater" | "not-equal" | "greater-equal" | "always";
type GPUTextureViewDimension = "1d" | "2d" | "2d-array" | "cube" | "cube-array" | "3d";
type GPUTextureAspect = "all" | "stencil-only" | "depth-only";
type GPUTextureDimension = "1d" | "2d" | "3d";
type GPUFeatureName =
    | "depth-clip-control"
    | "depth32float-stencil8"
    | "texture-compression-bc"
    | "texture-compression-etc2"
    | "texture-compression-astc"
    | "timestamp-query"
    | "indirect-first-instance"
    | "shader-f16"
    | "rg11b10ufloat-renderable";
type GPUBufferMapState = "unmapped" | "pending" | "mapped";
type GPUQueryType = "occlusion" | "timestamp";
type GPUCompilationMessageType = "error" | "warning" | "info";
type GPUErrorFilter = "validation" | "out-of-memory" | "internal";
type GPUPipelineErrorReason = "validation" | "internal";
type GPUBufferBindingType = "uniform" | "storage" | "read-only-storage";
type GPUSamplerBindingType = "filtering" | "non-filtering" | "comparison";
type GPUTextureSampleType = "float" | "unfilterable-float" | "depth" | "sint" | "uint";
type GPUStorageTextureAccess = "write-only";
type GPUVertexStepMode = "vertex" | "instance";
type GPUPrimitiveTopology = "point-list" | "line-list" | "line-strip" | "triangle-list" | "triangle-strip";
type GPUIndexFormat = "uint16" | "uint32";
type GPUFrontFace = "ccw" | "cw";
type GPUCullMode = "none" | "front" | "back";
type GPUStencilOperation = "keep" | "zero" | "replace" | "invert" | "increment-clamp" | "decrement-clamp" | "increment-wrap" | "decrement-wrap";
type GPUBlendOperation = "add" | "subtract" | "reverse-subtract" | "min" | "max";
type GPUBlendFactor = "zero" | "one" | "src" | "one-minus-src" | "src-alpha" | "one-minus-src-alpha" | "dst" | "one-minus-dst" | "dst-alpha" | "one-minus-dst-alpha" | "src-alpha-saturated" | "constant" | "one-minus-constant";
type GPULoadOp = "load" | "clear";
type GPUStoreOp = "store" | "discard";

// Texture Formats
type GPUTextureFormat =
    | "r8unorm" | "r8snorm" | "r8uint" | "r8sint"
    | "r16uint" | "r16sint" | "r16float" | "rg8unorm"
    | "rg8snorm" | "rg8uint" | "rg8sint" | "r32uint"
    | "r32sint" | "r32float" | "rg16uint" | "rg16sint"
    | "rg11b10ufloat" | "rg16float" | "rgba8unorm" | "rgba8unorm-srgb"
    | "rgba8snorm" | "rgba8uint" | "rgba8sint" | "bgra8unorm"
    | "bgra8unorm-srgb" | "rgb9e5ufloat" | "rgb10a2unorm" | "rg32uint"
    | "rg32sint" | "rg32float" | "rgba16uint" | "rgba16sint"
    | "rgba16float" | "rgba32uint" | "rgba32sint" | "rgba32float"
    | "stencil8" | "depth16unorm" | "depth24plus" | "depth24plus-stencil8"
    | "depth32float" | "depth32float-stencil8" | "bc1-rgba-unorm"
    | "bc1-rgba-unorm-srgb" | "bc2-rgba-unorm" | "bc2-rgba-unorm-srgb"
    | "bc3-rgba-unorm" | "bc3-rgba-unorm-srgb" | "bc4-r-unorm"
    | "bc4-r-snorm" | "bc5-rg-unorm" | "bc5-rg-snorm"
    | "bc6h-rgb-ufloat" | "bc6h-rgb-float" | "bc7-rgba-unorm"
    | "bc7-rgba-unorm-srgb" | "etc2-rgb8unorm" | "etc2-rgb8unorm-srgb"
    | "etc2-rgb8a1unorm" | "etc2-rgb8a1unorm-srgb" | "etc2-rgba8unorm"
    | "etc2-rgba8unorm-srgb" | "eac-r11unorm" | "eac-r11snorm"
    | "eac-rg11unorm" | "eac-rg11snorm" | "astc-4x4-unorm"
    | "astc-4x4-unorm-srgb" | "astc-5x4-unorm" | "astc-5x4-unorm-srgb"
    | "astc-5x5-unorm" | "astc-5x5-unorm-srgb" | "astc-6x5-unorm"
    | "astc-6x5-unorm-srgb" | "astc-6x6-unorm" | "astc-6x6-unorm-srgb"
    | "astc-8x5-unorm" | "astc-8x5-unorm-srgb" | "astc-8x6-unorm"
    | "astc-8x6-unorm-srgb" | "astc-8x8-unorm" | "astc-8x8-unorm-srgb"
    | "astc-10x5-unorm" | "astc-10x5-unorm-srgb" | "astc-10x6-unorm"
    | "astc-10x6-unorm-srgb" | "astc-10x8-unorm" | "astc-10x8-unorm-srgb"
    | "astc-10x10-unorm" | "astc-10x10-unorm-srgb" | "astc-12x10-unorm"
    | "astc-12x10-unorm-srgb" | "astc-12x12-unorm" | "astc-12x12-unorm-srgb";

// Vertex Formats
type GPUVertexFormat =
    | "uint8x2" | "uint8x4" | "sint8x2" | "sint8x4"
    | "unorm8x2" | "unorm8x4" | "snorm8x2" | "snorm8x4"
    | "uint16x2" | "uint16x4" | "sint16x2" | "sint16x4"
    | "unorm16x2" | "unorm16x4" | "snorm16x2" | "snorm16x4"
    | "float16x2" | "float16x4" | "float32" | "float32x2"
    | "float32x3" | "float32x4" | "uint32" | "uint32x2"
    | "uint32x3" | "uint32x4" | "sint32" | "sint32x2"
    | "sint32x3" | "sint32x4";

// FIX: Remove duplicate identifier which conflicts with lib.dom.d.ts.
// type PredefinedColorSpace = "srgb";

declare var GPUColorWrite: {
    readonly RED: 0x1;
    readonly GREEN: 0x2;
    readonly BLUE: 0x4;
    readonly ALPHA: 0x8;
    readonly ALL: 0xF;
};
type GPUColorWriteFlags = number;
