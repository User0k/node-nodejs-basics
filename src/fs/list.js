import path from "path";
import { fileURLToPath } from "url";
import { readdir } from "fs/promises";

const list = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  try {
    const files = await readdir(path.join(__dirname, "files"));
    console.log(files);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await list();
