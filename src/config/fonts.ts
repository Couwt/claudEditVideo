import { continueRender, delayRender, staticFile } from "remotion";

// Montserrat, self-hosted from public/fonts (no network access needed at
// render time -- these .woff2 files are the actual deliverable asset).
const FONT_FAMILY = "Montserrat";

const weights: Record<string, string> = {
  "400": "Montserrat-Regular.woff2",
  "500": "Montserrat-Medium.woff2",
  "600": "Montserrat-SemiBold.woff2",
  "700": "Montserrat-Bold.woff2",
  "800": "Montserrat-ExtraBold.woff2",
  "900": "Montserrat-Black.woff2",
};

let loaded = false;

export const ensureFontsLoaded = () => {
  if (loaded) return;
  loaded = true;

  const handle = delayRender("Loading Montserrat");

  Promise.all(
    Object.entries(weights).map(async ([weight, file]) => {
      const face = new FontFace(
        FONT_FAMILY,
        `url(${staticFile(`fonts/${file}`)})`,
        { weight },
      );
      const loadedFace = await face.load();
      document.fonts.add(loadedFace);
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error("Font loading failed", err);
      continueRender(handle);
    });
};

export const FONT_FAMILY_NAME = FONT_FAMILY;
