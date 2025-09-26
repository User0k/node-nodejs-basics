import path from "path";
import { fileURLToPath } from "url";
import { cp, access } from "fs/promises";

const copy = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const dirToCopy = path.join(__dirname, "files");
  const destPath = path.join(__dirname, "files_copy");

  try {
    await access(dirToCopy);
  } catch (error) {
    throw new Error("FS operation failed");
  }

  try {
    await access(destPath);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    await cp(dirToCopy, destPath, {
      recursive: true,
      errorOnExist: true,
    });
  }
};

await copy();
