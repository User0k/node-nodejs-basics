import path from "path";
import { fileURLToPath } from "url";
import { readFile } from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const read = async () => {
  try {
    const filePath = path.join(__dirname, "files", "fileToRead.txt");
    const content = await readFile(filePath, "utf8");
    console.log(content);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await read();
