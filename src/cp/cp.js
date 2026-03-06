import { fileURLToPath } from "url";
import path from "path";
import { fork } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const script = path.join(__dirname, "files", "script.js");

const spawnChildProcess = async (args) => {
  const cp = fork(script, args, { silent: true });
  process.stdin.pipe(cp.stdin);
  cp.stdout.pipe(process.stdout);
};

spawnChildProcess(["Hello", "world", 33]);
