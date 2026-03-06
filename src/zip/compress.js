import path from "path";
import { fileURLToPath } from "url";
import { createReadStream, createWriteStream } from "fs";
import { createGzip } from "zlib";
import { pipeline } from "stream/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileToCompress = path.join(__dirname, "files", "fileToCompress.txt");
const destPath = path.join(__dirname, "files", "archive.gz");

const compress = async () => {
  try {
    const gzip = createGzip();
    const source = createReadStream(fileToCompress);
    const destination = createWriteStream(destPath);

    await pipeline(source, gzip, destination);
  } catch (error) {
    console.error("Unable to compress file!");
  }
};

await compress();
