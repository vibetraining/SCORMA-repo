import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

interface TrackingDashboardProps {
  completionPercentage?: number;
  timePerSlide?: Array<{ slideNumber: number; timeSpent: number }>;
}

const TrackingDashboard = ({
  completionPercentage = 45,
  timePerSlide = [
    { slideNumber: 1, timeSpent: 120 },
    { slideNumber: 2, timeSpent: 85 },
    { slideNumber: 3, timeSpent: 150 },
    { slideNumber: 4, timeSpent: 60 },
  ],
}: TrackingDashboardProps) => {
  return (
    <div className="w-full bg-background p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Completion Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Progress value={completionPercentage} />
              <p className="text-sm text-muted-foreground text-right">
                {completionPercentage}% Complete
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Time per Slide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {timePerSlide.map((slide) => (
                <div key={slide.slideNumber} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Slide {slide.slideNumber}</span>
                    <span>{Math.round(slide.timeSpent / 60)} minutes</span>
                  </div>
                  <Progress
                    value={
                      (slide.timeSpent /
                        Math.max(...timePerSlide.map((s) => s.timeSpent))) *
                      100
                    }
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TrackingDashboard;
