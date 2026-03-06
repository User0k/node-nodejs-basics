import path from "path";
import { fileURLToPath } from "url";
import { createReadStream, createWriteStream } from "fs";
import { access } from "fs/promises";
import { createUnzip } from "zlib";
import { pipeline } from "stream/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileToDecompress = path.join(__dirname, "files", "archive.gz");
const destPath = path.join(__dirname, "files", "fileToCompress.txt");

const decompress = async () => {
  try {
    const unzip = createUnzip();
    const source = createReadStream(fileToDecompress);

    await access(fileToDecompress);
    const destination = createWriteStream(destPath);

    await pipeline(source, unzip, destination);
  } catch (error) {
    console.error("Unable to decompress file!");
  }
};

await decompress();
