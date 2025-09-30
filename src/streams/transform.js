import { Transform } from "stream";
import { pipeline } from "stream/promises";

const transform = async () => {
  const ts = new Transform({
    transform(chunk, _, cb) {
      const reversedChunk = chunk
        .toString()
        .trim()
        .split("")
        .reverse()
        .join("");

      cb(null, reversedChunk + "\n");
    },
  });

  pipeline(process.stdin, ts, process.stdout);
};

await transform();
