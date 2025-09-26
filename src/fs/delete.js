import path from "path";
import { fileURLToPath } from "url";
import { unlink } from "fs/promises";

const remove = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  try {
    await unlink(path.join(__dirname, "files", "fileToRemove.txt"));
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await remove();
