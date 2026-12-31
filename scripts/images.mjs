import sharp from "sharp";
import { mkdir } from "node:fs/promises";

await mkdir("public/optimized", { recursive: true });
for (const [name, width] of Object.entries({
  "careers-hr-team": 1200,
  "help-support-person": 960,
  "mingalarpar-workers-hero": 1200,
  "mingalarpar-logo-transparent": 320,
  "mingalarpar-app-preview": 720,
  "splash-cross-border-portrait-v2": 1440,
})) {
  await sharp("public/" + name + ".png")
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 89 })
    .toFile("public/optimized/" + name + ".webp");
}
