import JSZip from "jszip";

interface ScormConfig {
  version: string;
  title: string;
  description: string;
  objectives: Array<{ id: string; title: string }>;
}

interface SlideData {
  id: string;
  title: string;
  imageUrl: string;
}

export async function generateScormPackage(
  slides: SlideData[],
  config: ScormConfig,
): Promise<Blob> {
  const zip = new JSZip();

  // Add imsmanifest.xml
  zip.file("imsmanifest.xml", generateManifest(config));

  // Add index.html
  zip.file("index.html", generateIndexHtml(slides, config));

  // Add scorm API wrapper
  zip.file("scorm-wrapper.js", generateScormWrapper(config.version));

  // Add slides data
  zip.file("slides-data.js", `window.slidesData = ${JSON.stringify(slides)};`);

  // Add assets folder
  const assets = zip.folder("assets");
  for (const slide of slides) {
    const imageData = slide.imageUrl.split(",")[1];
    assets.file(`slide-${slide.id}.png`, imageData, { base64: true });
  }

  // Generate zip file
  return await zip.generateAsync({ type: "blob" });
}

function generateManifest(config: ScormConfig): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="com.figma.scorm" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                      http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                      http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>${config.version}</schemaversion>
  </metadata>
  <organizations default="default_org">
    <organization identifier="default_org">
      <title>${config.title}</title>
      <item identifier="item_1" identifierref="resource_1">
        <title>${config.title}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="resource_1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
      <file href="scorm-wrapper.js"/>
      <file href="slides-data.js"/>
    </resource>
  </resources>
</manifest>`;
}

function generateIndexHtml(slides: SlideData[], config: ScormConfig): string {
  return `<!DOCTYPE html>
<html>
<head>
  <title>${config.title}</title>
  <script src="scorm-wrapper.js"></script>
  <script src="slides-data.js"></script>
</head>
<body>
  <div id="content">
    <!-- Slides will be loaded here -->
  </div>
  <script>
    // Initialize SCORM
    window.onload = function() {
      ScormWrapper.init();
    };

    window.onunload = function() {
      ScormWrapper.finish();
    };
  </script>
</body>
</html>`;
}

function generateScormWrapper(version: string): string {
  return `// SCORM wrapper for version ${version}
const ScormWrapper = {
  init() {
    // Initialize SCORM connection
  },

  finish() {
    // Complete SCORM session
  },

  setValue(key, value) {
    // Set SCORM value
  },

  getValue(key) {
    // Get SCORM value
  }
};
`;
}
