import sharp from "sharp";
import { createRequire } from "module";
import { readFileSync, writeFileSync, statSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

async function compressImage(inputPath, outputPath, options = {}) {
  const inputAbs = resolve(root, inputPath);
  const outputAbs = resolve(root, outputPath);

  const before = statSync(inputAbs).size;

  await sharp(inputAbs)
    .webp({ quality: options.quality ?? 82, effort: 5 })
    .resize(options.width ?? null, options.height ?? null, { withoutEnlargement: true })
    .toFile(outputAbs);

  const after = statSync(outputAbs).size;
  const saved = (((before - after) / before) * 100).toFixed(1);
  console.log(
    `✅ ${inputPath} → ${outputPath}  (${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB, -${saved}%)`
  );
}

// Compress the PNG memoji (3.5 MB) → WebP
await compressImage(
  "src/assets/tanishq-mememojis.png",
  "src/assets/tanishq-mememojis.webp",
  { quality: 85 }
);

// Also update the public copy used by LoadingScreen
await compressImage(
  "src/assets/tanishq-mememojis.png",
  "public/assets/tanishq-mememojis.webp",
  { quality: 85 }
);

console.log("\n⚠️  GIF (portfolio-pfp.gif) cannot be converted to WebP with animation via sharp.");
console.log("   Consider using a tool like ffmpeg or gifski to convert to WebP animation.");
console.log("   For now, we will keep the GIF but it will be lazy-loaded where not above fold.\n");
