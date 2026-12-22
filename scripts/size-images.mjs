/**
 * Prepares every size of the site's pictures ahead of time, so no visitor waits
 * for the server to resize one. Run `npm run images` after adding a picture to
 * public/devices or public/wall, and commit the result.
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const OUT = "public/sized";
const WIDTHS = [256, 384, 560, 800, 1120];
const sizes = {};

await rm(OUT, { recursive: true, force: true });
for (const folder of ["devices", "wall"]) {
  await mkdir(`${OUT}/${folder}`, { recursive: true });
  const files = (await readdir(`public/${folder}`)).filter((f) => f.endsWith(".webp") && !f.startsWith("shadow-"));
  await Promise.all(
    files.map(async (file) => {
      const source = `public/${folder}/${file}`;
      const { width, height } = await sharp(source).metadata();
      const widths = WIDTHS.filter((w) => w < width && (width < 1000 || w > 256));
      await Promise.all(
        widths.map((w) => sharp(source).resize(w).webp({ quality: 80, effort: 6 }).toFile(`${OUT}/${folder}/${file.replace(".webp", `-${w}.webp`)}`)),
      );
      sizes[`/${folder}/${file}`] = { width, height, widths };
    }),
  );
}
const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
await writeFile("data/pictures.json", `${JSON.stringify(sorted, null, 1)}\n`);
console.log(`${Object.keys(sorted).length} pictures ready`);
