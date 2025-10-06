import { fileURLToPath } from "url";
import path from "path";
import { fork } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const script = path.join(__dirname, "files", "script.js");

const spawnChildProcess = async (args) => {
  fork(script, args);
};

spawnChildProcess(["Hello", "world", 33]);
