import { SlideData, VideoConfig, VideoExportConfig, QUALITY_PRESETS } from "../types";

export interface VideoRenderJob {
  id: string;
  status: "pending" | "rendering" | "completed" | "error";
  progress: number;
  outputUrl?: string;
  error?: string;
}

export function calculateTotalDuration(
  slides: SlideData[],
  config: VideoConfig
): number {
  return slides.length * config.durationPerSlide;
}

export function calculateTotalFrames(
  slides: SlideData[],
  config: VideoConfig
): number {
  return Math.ceil(calculateTotalDuration(slides, config) * config.fps);
}

export function getCompositionProps(
  slides: SlideData[],
  config: VideoConfig
) {
  return {
    slides,
    config,
    durationInFrames: calculateTotalFrames(slides, config),
    fps: config.fps,
    width: config.width,
    height: config.height,
  };
}

export function generateVideoPreviewUrl(
  slides: SlideData[],
  config: VideoConfig
): string {
  // For preview, return the first slide image
  if (slides.length > 0 && slides[0].imageUrl) {
    return slides[0].imageUrl;
  }
  return "";
}

export function getExportSettings(config: VideoExportConfig) {
  const quality = QUALITY_PRESETS[config.quality];

  return {
    codec: config.outputFormat === "gif" ? "gif" : "h264",
    outputFormat: config.outputFormat,
    crf: quality.crf,
    videoBitrate: quality.bitrate,
    fps: config.fps,
    width: config.width,
    height: config.height,
  };
}

export async function exportVideoAsBlob(
  slides: SlideData[],
  config: VideoExportConfig,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  // This is a client-side stub that prepares the data for rendering
  // Actual rendering would happen server-side or via Remotion Lambda

  const compositionProps = getCompositionProps(slides, config);
  const exportSettings = getExportSettings(config);

  // Simulate progress for now
  if (onProgress) {
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      onProgress(i);
    }
  }

  // Return a placeholder blob with the configuration
  const configData = JSON.stringify({
    compositionProps,
    exportSettings,
    timestamp: Date.now(),
  });

  return new Blob([configData], { type: "application/json" });
}

export function createRenderJob(
  slides: SlideData[],
  config: VideoExportConfig
): VideoRenderJob {
  return {
    id: `render-${Date.now()}-${Math.random().toString(36).substring(7)}`,
    status: "pending",
    progress: 0,
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function estimateFileSize(
  slides: SlideData[],
  config: VideoExportConfig
): string {
  const duration = calculateTotalDuration(slides, config);
  const bitrate = parseInt(QUALITY_PRESETS[config.quality].bitrate);
  const estimatedMB = (duration * bitrate) / 8;

  if (estimatedMB < 1) {
    return `~${Math.round(estimatedMB * 1024)} KB`;
  }
  return `~${Math.round(estimatedMB)} MB`;
}
