import React, { useState } from "react";
import ConfigurationPanel from "./ConfigurationPanel";
import PreviewArea from "./PreviewArea";
import ExportDialog from "./ExportDialog";
import VideoExportDialog from "./VideoExportDialog";
import { Button } from "./ui/button";
import { Download, Video } from "lucide-react";

interface HomeProps {
  initialSlides?: Array<{
    id: number;
    title: string;
    imageUrl: string;
  }>;
}

const Home = ({
  initialSlides = [
    {
      id: 1,
      title: "Introduction",
      imageUrl:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600",
    },
    {
      id: 2,
      title: "Key Concepts",
      imageUrl:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600",
    },
    {
      id: 3,
      title: "Examples",
      imageUrl:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600",
    },
    {
      id: 4,
      title: "Summary",
      imageUrl:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600",
    },
  ],
}: HomeProps) => {
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showVideoExportDialog, setShowVideoExportDialog] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);

  const handleSlideChange = (slideNumber: number) => {
    setCurrentSlide(slideNumber);
  };

  const handleExport = () => {
    // Handle export logic here
    setShowExportDialog(false);
  };

  const handleVideoExport = () => {
    // Handle video export logic here
    setShowVideoExportDialog(false);
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="flex-1 flex flex-col">
        <div className="h-14 border-b flex items-center justify-end px-4 bg-background gap-2">
          <Button
            variant="outline"
            onClick={() => setShowVideoExportDialog(true)}
            className="gap-2"
          >
            <Video className="h-4 w-4" />
            Export Video
          </Button>
          <Button onClick={() => setShowExportDialog(true)} className="gap-2">
            <Download className="h-4 w-4" />
            Export SCORM Package
          </Button>
        </div>

        <div className="flex-1 relative">
          <PreviewArea
            slides={initialSlides}
            onSlideChange={handleSlideChange}
          />
        </div>
      </div>

      <ConfigurationPanel />

      <ExportDialog
        open={showExportDialog}
        onClose={() => setShowExportDialog(false)}
        onExport={handleExport}
      />

      <VideoExportDialog
        open={showVideoExportDialog}
        onClose={() => setShowVideoExportDialog(false)}
        onExport={handleVideoExport}
        slides={initialSlides.map((slide) => ({
          id: String(slide.id),
          title: slide.title,
          imageUrl: slide.imageUrl,
        }))}
      />
    </div>
  );
};

export default Home;
