import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { Progress } from "./ui/progress";
import { Video, Settings, Clock, Film } from "lucide-react";
import {
  VideoExportConfig,
  DEFAULT_VIDEO_CONFIG,
  SlideData,
} from "../skills/remotion/types";
import {
  calculateTotalDuration,
  formatDuration,
  estimateFileSize,
  exportVideoAsBlob,
} from "../skills/remotion/lib/video-generator";

interface VideoExportDialogProps {
  open?: boolean;
  onClose?: () => void;
  onExport?: (config: VideoExportConfig) => void;
  slides?: SlideData[];
}

const VideoExportDialog = ({
  open = true,
  onClose = () => {},
  onExport = () => {},
  slides = [],
}: VideoExportDialogProps) => {
  const [config, setConfig] = useState<VideoExportConfig>({
    ...DEFAULT_VIDEO_CONFIG,
    title: "Exported Video",
    outputFormat: "mp4",
    quality: "medium",
  });

  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);

    try {
      const blob = await exportVideoAsBlob(slides, config, (progress) => {
        setExportProgress(progress);
      });

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${config.title}.${config.outputFormat}`;
      link.click();
      URL.revokeObjectURL(url);

      onExport(config);
      onClose();
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const totalDuration = calculateTotalDuration(slides, config);
  const estimatedSize = estimateFileSize(slides, config);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            Export Video
          </DialogTitle>
          <DialogDescription>
            Configure your video settings and export your slides as a video
            file.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Film className="h-5 w-5" />
                <h3 className="font-medium">Video Settings</h3>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={config.title}
                      onChange={(e) =>
                        setConfig({ ...config, title: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="format">Format</Label>
                    <Select
                      value={config.outputFormat}
                      onValueChange={(value: "mp4" | "webm" | "gif") =>
                        setConfig({ ...config, outputFormat: value })
                      }
                    >
                      <SelectTrigger id="format">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mp4">MP4</SelectItem>
                        <SelectItem value="webm">WebM</SelectItem>
                        <SelectItem value="gif">GIF</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="resolution">Resolution</Label>
                    <Select
                      value={`${config.width}x${config.height}`}
                      onValueChange={(value) => {
                        const [width, height] = value.split("x").map(Number);
                        setConfig({ ...config, width, height });
                      }}
                    >
                      <SelectTrigger id="resolution">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1920x1080">
                          1080p (1920x1080)
                        </SelectItem>
                        <SelectItem value="1280x720">720p (1280x720)</SelectItem>
                        <SelectItem value="854x480">480p (854x480)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quality">Quality</Label>
                    <Select
                      value={config.quality}
                      onValueChange={(value: "low" | "medium" | "high") =>
                        setConfig({ ...config, quality: value })
                      }
                    >
                      <SelectTrigger id="quality">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5" />
                <h3 className="font-medium">Timing & Transitions</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Duration per slide</Label>
                    <span className="text-sm text-muted-foreground">
                      {config.durationPerSlide}s
                    </span>
                  </div>
                  <Slider
                    value={[config.durationPerSlide]}
                    onValueChange={([value]) =>
                      setConfig({ ...config, durationPerSlide: value })
                    }
                    min={1}
                    max={10}
                    step={0.5}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="transition">Transition Type</Label>
                    <Select
                      value={config.transitionType}
                      onValueChange={(
                        value: "fade" | "slide" | "zoom" | "none"
                      ) => setConfig({ ...config, transitionType: value })}
                    >
                      <SelectTrigger id="transition">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="fade">Fade</SelectItem>
                        <SelectItem value="slide">Slide</SelectItem>
                        <SelectItem value="zoom">Zoom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Transition duration</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        value={[config.transitionDuration]}
                        onValueChange={([value]) =>
                          setConfig({ ...config, transitionDuration: value })
                        }
                        min={0}
                        max={2}
                        step={0.1}
                        disabled={config.transitionType === "none"}
                      />
                      <span className="text-sm text-muted-foreground w-10">
                        {config.transitionDuration}s
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="audio">Include audio</Label>
                  <Switch
                    id="audio"
                    checked={config.includeAudio}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, includeAudio: checked })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5" />
                <h3 className="font-medium">Summary</h3>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{slides.length}</p>
                  <p className="text-sm text-muted-foreground">Slides</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {formatDuration(totalDuration)}
                  </p>
                  <p className="text-sm text-muted-foreground">Duration</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{estimatedSize}</p>
                  <p className="text-sm text-muted-foreground">Est. Size</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {isExporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Exporting video...</span>
                <span>{exportProgress}%</span>
              </div>
              <Progress value={exportProgress} />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isExporting}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={isExporting}>
            {isExporting ? "Exporting..." : "Export Video"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default VideoExportDialog;
