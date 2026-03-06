import { fileURLToPath } from "url";
import path from "node:path";
import { release, version } from "node:os";
import { createServer as createServerHttp } from "node:http";

import "./files/c.cjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const random = Math.random();

async function loadRandomJson() {
  if (random > 0.5) {
    const { default: a } = await import("./files/a.json", {
      with: { type: "json" },
    });
    return a;
  }

  const { default: b } = await import("./files/a.json", {
    with: { type: "json" },
  });
  return b;
}

export const unknownObject = await loadRandomJson();

console.log(`Release ${release()}`);
console.log(`Version ${version()}`);
console.log(`Path segment separator is "${path.sep}"`);

console.log(`Path to current file is ${__filename}`);
console.log(`Path to current directory is ${__dirname}`);

const myServer = createServerHttp((_, res) => {
  res.end("Request accepted");
});

const PORT = 3000;

console.log(unknownObject);

export const server = myServer.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
  console.log("To terminate it, use Ctrl+C combination");
});
