import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Assets for the generated icons and OG image (next/og needs TTF/OTF, not WOFF2).
 * Gelasio static TTFs come from the upstream SorkinType/Gelasio repo, under the OFL (assets/fonts/OFL.txt).
 * Geist (OFL) is copied from next/og's bundle, because passing custom fonts drops its built-in default.
 * Read with top-level await so the files load at module evaluation and the images can be prerendered.
 */
const asset = (...parts: string[]) => readFile(join(process.cwd(), ...parts));

export const gelasio = await asset("assets", "fonts", "Gelasio-Regular.ttf");
export const gelasioItalic = await asset("assets", "fonts", "Gelasio-Italic.ttf");
export const geist = await asset("assets", "fonts", "Geist-Regular.ttf");
export const parentLogo = `data:image/png;base64,${(await asset("public", "brand", "iwil-ignite-logo.png")).toString("base64")}`;

export const brand = {
  navy: "#110045",
  accent: "#168FF0",
  accentSoft: "#7CC0F7",
} as const;
