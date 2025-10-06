import { fileURLToPath } from "url";
import path from "path";
import { cpus } from "os";
import { Worker } from "worker_threads";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workerPath = path.join(__dirname, "worker.js");

const nthFibonacci = (n) =>
  n < 2 ? n : nthFibonacci(n - 1) + nthFibonacci(n - 2);

const performCalculations = async () => {
  const cores = cpus();
  const workersPromisified = Array(cores.length);
  let numToSend = 10;

  cores.forEach((_, i) => {
    workersPromisified[i] = new Promise((res, rej) => {
      const worker = new Worker(workerPath);
      worker.postMessage(numToSend++);

      worker.on("message", (message) => {
        res(message);
        worker.terminate();
      });

      worker.on("error", (message) => {
        rej(message);
        worker.terminate();
      });
    });
  });

  const result = await Promise.all(workersPromisified);
  console.log(result);
};

await performCalculations();
