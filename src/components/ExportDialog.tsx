import React from "react";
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
import { ScrollArea } from "./ui/scroll-area";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Package, FileJson, Settings } from "lucide-react";

interface ExportDialogProps {
  open?: boolean;
  onClose?: () => void;
  onExport?: () => void;
}

const ExportDialog = ({
  open = true,
  onClose = () => {},
  onExport = () => {},
}: ExportDialogProps) => {
  const mockPackageContents = [
    { name: "index.html", size: "24 KB" },
    { name: "scorm.js", size: "156 KB" },
    { name: "assets/", size: "2.1 MB" },
    { name: "manifest.xml", size: "4 KB" },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Export SCORM Package</DialogTitle>
          <DialogDescription>
            Review your package contents and configure export settings before
            generating the final SCORM package.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Package className="h-5 w-5" />
                <h3 className="font-medium">Package Contents</h3>
              </div>
              <ScrollArea className="h-[120px] w-full rounded-md border p-4">
                <div className="space-y-2">
                  {mockPackageContents.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <FileJson className="h-4 w-4 text-muted-foreground" />
                        <span>{item.name}</span>
                      </div>
                      <span className="text-muted-foreground">{item.size}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5" />
                <h3 className="font-medium">Export Settings</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox id="tracking" defaultChecked />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="tracking">Enable progress tracking</Label>
                    <p className="text-sm text-muted-foreground">
                      Track completion status and time spent on each slide
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox id="objectives" defaultChecked />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="objectives">
                      Include learning objectives
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Export mapped learning objectives with the package
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onExport}>Export Package</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportDialog;
