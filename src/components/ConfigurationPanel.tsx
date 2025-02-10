import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";

interface ConfigurationPanelProps {
  scormVersion?: string;
  title?: string;
  description?: string;
  autoProgress?: boolean;
  slideDelay?: number;
  objectives?: Array<{ id: string; title: string }>;
  onSave?: () => void;
}

const ConfigurationPanel = ({
  scormVersion = "1.2",
  title = "My SCORM Course",
  description = "A sample SCORM course",
  autoProgress = false,
  slideDelay = 5,
  objectives = [
    { id: "1", title: "Understand basic concepts" },
    { id: "2", title: "Learn key principles" },
    { id: "3", title: "Master advanced topics" },
  ],
  onSave = () => {},
}: ConfigurationPanelProps) => {
  return (
    <ScrollArea className="h-screen w-[320px] border-l bg-background">
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-4">SCORM Configuration</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="scorm-version">SCORM Version</Label>
              <Select defaultValue={scormVersion}>
                <SelectTrigger id="scorm-version">
                  <SelectValue placeholder="Select version" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1.2">SCORM 1.2</SelectItem>
                  <SelectItem value="2004">SCORM 2004</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Course Title</Label>
              <Input id="title" defaultValue={title} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" defaultValue={description} />
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h2 className="text-lg font-semibold mb-4">Progression Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-progress">Auto Progress Slides</Label>
              <Switch id="auto-progress" checked={autoProgress} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slide-delay">Slide Delay (seconds)</Label>
              <Input
                id="slide-delay"
                type="number"
                defaultValue={slideDelay}
                min={1}
                max={60}
              />
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h2 className="text-lg font-semibold mb-4">Learning Objectives</h2>
          <Card>
            <CardHeader>
              <CardTitle>Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {objectives.map((objective) => (
                  <div
                    key={objective.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <Input defaultValue={objective.title} />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive"
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-2">
                  Add Objective
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="pt-4">
          <Button className="w-full" onClick={onSave}>
            Save Configuration
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
};

export default ConfigurationPanel;
