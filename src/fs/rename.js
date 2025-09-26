import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const rename = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const wrongFilePath = path.join(__dirname, "files", "wrongFilename.txt");
  const correctFilePath = path.join(__dirname, "files", "properFilename.md");

  try {
    await fs.access(wrongFilePath);
  } catch (error) {
    throw new Error("FS operation failed");
  }

  try {
    await fs.access(correctFilePath);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    await fs.rename(wrongFilePath, correctFilePath);
  }
};

await rename();
