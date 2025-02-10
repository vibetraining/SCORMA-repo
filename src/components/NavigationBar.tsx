import React from "react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavigationBarProps {
  currentSlide?: number;
  totalSlides?: number;
  onPrevious?: () => void;
  onNext?: () => void;
}

const NavigationBar = ({
  currentSlide = 1,
  totalSlides = 5,
  onPrevious = () => {},
  onNext = () => {},
}: NavigationBarProps) => {
  const progress = (currentSlide / totalSlides) * 100;

  return (
    <div className="w-full h-[60px] bg-background border-t flex items-center justify-between px-4 fixed bottom-0 left-0">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrevious}
          disabled={currentSlide === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          disabled={currentSlide === totalSlides}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-4 flex-1 max-w-[400px] mx-4">
        <Progress value={progress} className="h-2" />
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          {currentSlide} / {totalSlides}
        </span>
      </div>
    </div>
  );
};

export default NavigationBar;
