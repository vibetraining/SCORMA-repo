import { once } from "@create-figma-plugin/utilities";

figma.showUI(__html__, { width: 800, height: 600 });

interface SlideData {
  id: string;
  title: string;
  imageUrl: string;
}

interface ScormConfig {
  version: string;
  title: string;
  description: string;
  objectives: Array<{ id: string; title: string }>;
}

async function exportFrame(frame: FrameNode): Promise<string> {
  const bytes = await frame.exportAsync({
    format: "PNG",
    constraint: { type: "SCALE", value: 2 },
  });

  // Convert bytes to base64
  return `data:image/png;base64,${figma.base64Encode(bytes)}`;
}

figma.ui.onmessage = async (msg: { type: string; config?: ScormConfig }) => {
  if (msg.type === "export-scorm") {
    const slides: SlideData[] = [];

    // Get all top-level frames
    for (const page of figma.root.children) {
      for (const frame of page.children) {
        if (frame.type === "FRAME") {
          const imageUrl = await exportFrame(frame);
          slides.push({
            id: frame.id,
            title: frame.name,
            imageUrl,
          });
        }
      }
    }

    // Send slides data back to UI
    figma.ui.postMessage({
      type: "slides-data",
      slides,
      config: msg.config,
    });
  }

  if (msg.type === "complete") {
    figma.closePlugin("SCORM package exported successfully!");
  }
};
