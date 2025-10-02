import { fileURLToPath } from "url";
import path from "path";
import { createHash } from "crypto";
import { createReadStream } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "files", "fileToCalculateHashFor.txt");

const calculateHash = async () => {
  const hash = createHash("sha256");
  const stream = createReadStream(filePath);

  return new Promise((resolve, _) => {
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => {
      const hasResult = hash.digest("hex");
      console.log(hasResult);
      resolve(hasResult);
    });
  });
};

await calculateHash();
