export interface VideoConfig {
  fps: number;
  durationPerSlide: number;
  width: number;
  height: number;
  transitionDuration: number;
  transitionType: "fade" | "slide" | "zoom" | "none";
  backgroundColor: string;
  includeAudio: boolean;
  audioUrl?: string;
}

export interface SlideData {
  id: string;
  title: string;
  imageUrl: string;
}

export interface VideoExportConfig extends VideoConfig {
  title: string;
  description?: string;
  outputFormat: "mp4" | "webm" | "gif";
  quality: "low" | "medium" | "high";
}

export const DEFAULT_VIDEO_CONFIG: VideoConfig = {
  fps: 30,
  durationPerSlide: 3,
  width: 1920,
  height: 1080,
  transitionDuration: 0.5,
  transitionType: "fade",
  backgroundColor: "#000000",
  includeAudio: false,
};

export const QUALITY_PRESETS = {
  low: { crf: 28, bitrate: "1M" },
  medium: { crf: 23, bitrate: "5M" },
  high: { crf: 18, bitrate: "10M" },
};
