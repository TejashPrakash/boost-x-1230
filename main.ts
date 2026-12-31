import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  const inputPath = join(botDir, "POSTS.json");
  const content = readFileSync(inputPath, "utf8");
  const data = JSON.parse(content);

  if (
    !data ||
    typeof data !== "object" ||
    !Array.isArray(data.posts) ||
    data.posts.length < 2 ||
    data.posts.length > 4
  ) {
    throw new Error("POSTS.json must contain a 'posts' array with 2 to 4 URLs");
  }

  const urlRegex = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
  for (const url of data.posts) {
    if (typeof url !== "string" || !urlRegex.test(url)) {
      throw new Error(`Invalid post URL format: ${url}`);
    }
  }

  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "POSTS.json");
  writeFileSync(outputPath, content, "utf8");

  console.log(`Copied ${data.posts.length} post URLs.`);
} catch (err: any) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
