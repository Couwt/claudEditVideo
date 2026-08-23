import { continueRender, delayRender, staticFile } from "remotion";

// Self-hosted from public/fonts (no network access needed at render time --
// these .woff2 files are the actual deliverable asset).
//   - Montserrat: bold UI/caption text (search bar, ingredient labels, CTA)
//   - EB Garamond: the elegant italic serif for "documentary" narration
//     captions (the reference's cursive investigative-reveal style)
export const FONT_FAMILY = "Montserrat";
export const SERIF_FONT_FAMILY = "EB Garamond";

const faces: { family: string; weight: string; style?: string; file: string }[] = [
  { family: FONT_FAMILY, weight: "400", file: "Montserrat-Regular.woff2" },
  { family: FONT_FAMILY, weight: "500", file: "Montserrat-Medium.woff2" },
  { family: FONT_FAMILY, weight: "600", file: "Montserrat-SemiBold.woff2" },
  { family: FONT_FAMILY, weight: "700", file: "Montserrat-Bold.woff2" },
  { family: FONT_FAMILY, weight: "800", file: "Montserrat-ExtraBold.woff2" },
  { family: FONT_FAMILY, weight: "900", file: "Montserrat-Black.woff2" },
  { family: SERIF_FONT_FAMILY, weight: "400", file: "EBGaramond-Regular.woff2" },
  { family: SERIF_FONT_FAMILY, weight: "400", style: "italic", file: "EBGaramond-Italic.woff2" },
  { family: SERIF_FONT_FAMILY, weight: "700", file: "EBGaramond-Bold.woff2" },
];

let loaded = false;

export const ensureFontsLoaded = () => {
  if (loaded) return;
  loaded = true;

  const handle = delayRender("Loading fonts");

  Promise.all(
    faces.map(async ({ family, weight, style, file }) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, {
        weight,
        style: style ?? "normal",
      });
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
