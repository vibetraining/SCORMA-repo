import React, { useState } from "react";
import NavigationBar from "./NavigationBar";
import TrackingDashboard from "./TrackingDashboard";
import { Card } from "./ui/card";

interface PreviewAreaProps {
  slides?: Array<{
    id: number;
    title: string;
    imageUrl: string;
  }>;
  onSlideChange?: (slideNumber: number) => void;
}

const PreviewArea = ({
  slides = [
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
  onSlideChange = () => {},
}: PreviewAreaProps) => {
  const [currentSlide, setCurrentSlide] = useState(1);

  const handlePrevious = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
      onSlideChange(currentSlide - 1);
    }
  };

  const handleNext = () => {
    if (currentSlide < slides.length) {
      setCurrentSlide(currentSlide + 1);
      onSlideChange(currentSlide + 1);
    }
  };

  const currentSlideData = slides[currentSlide - 1];

  return (
    <div className="w-full h-full bg-background flex flex-col relative">
      <div className="flex-1 overflow-auto p-6">
        <Card className="w-full max-w-4xl mx-auto bg-white p-6 mb-6">
          <div className="aspect-video relative overflow-hidden rounded-lg">
            <img
              src={currentSlideData.imageUrl}
              alt={currentSlideData.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4">
              <h2 className="text-xl font-semibold">
                {currentSlideData.title}
              </h2>
              <p className="text-sm">
                Slide {currentSlide} of {slides.length}
              </p>
            </div>
          </div>
        </Card>

        <div className="max-w-4xl mx-auto">
          <TrackingDashboard />
        </div>
      </div>

      <NavigationBar
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
};

export default PreviewArea;
