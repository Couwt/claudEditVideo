import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Self-hosted from public/fonts via @remotion/fonts, so renders need no
// network access.
//   - Montserrat: bold UI/caption text (search bar, ingredient labels, CTA)
//   - EB Garamond: the elegant italic serif for "documentary" narration
export const FONT_FAMILY = "Montserrat";
export const SERIF_FONT_FAMILY = "EB Garamond";

await Promise.all([
  loadFont({ family: FONT_FAMILY, url: staticFile("fonts/Montserrat-Regular.woff2"), weight: "400" }),
  loadFont({ family: FONT_FAMILY, url: staticFile("fonts/Montserrat-Medium.woff2"), weight: "500" }),
  loadFont({ family: FONT_FAMILY, url: staticFile("fonts/Montserrat-SemiBold.woff2"), weight: "600" }),
  loadFont({ family: FONT_FAMILY, url: staticFile("fonts/Montserrat-Bold.woff2"), weight: "700" }),
  loadFont({ family: FONT_FAMILY, url: staticFile("fonts/Montserrat-ExtraBold.woff2"), weight: "800" }),
  loadFont({ family: FONT_FAMILY, url: staticFile("fonts/Montserrat-Black.woff2"), weight: "900" }),
  loadFont({ family: SERIF_FONT_FAMILY, url: staticFile("fonts/EBGaramond-Regular.woff2"), weight: "400" }),
  loadFont({
    family: SERIF_FONT_FAMILY,
    url: staticFile("fonts/EBGaramond-Italic.woff2"),
    weight: "400",
    style: "italic",
  }),
  loadFont({ family: SERIF_FONT_FAMILY, url: staticFile("fonts/EBGaramond-Bold.woff2"), weight: "700" }),
]);
