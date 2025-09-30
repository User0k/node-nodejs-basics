import { fileURLToPath } from "url";
import path from "path";
import { createWriteStream } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileToWrite = path.join(__dirname, "files", "fileToWrite.txt");

const write = async () => {
  process.stdin.pipe(createWriteStream(fileToWrite));
};

await write();
