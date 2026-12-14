import { existsSync } from "node:fs";
import { resolve } from "node:path";

const requiredAssets = [
  "public/albara-fahed-alharissy-cv.pdf",
  "public/images/Albarafahed.jpg",
];

const missing = requiredAssets.filter((asset) => !existsSync(resolve(process.cwd(), asset)));

if (missing.length > 0) {
  console.error("Missing required public assets:", missing.join(", "));
  process.exit(1);
}

console.log("Verified CV PDF and profile photo are present.");
