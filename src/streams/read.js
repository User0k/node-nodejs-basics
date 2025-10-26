import { fileURLToPath } from "url";
import path from "path";
import { createReadStream } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileToRead = path.join(__dirname, "files", "fileToRead.txt");

const read = async () => {
  const stream = createReadStream(fileToRead);

  stream.on("data", (chunk) => {
    process.stdout.write(chunk);
  });

  stream.on("end", () => {
    process.stdout.write("\n");
  });
};

await read();
