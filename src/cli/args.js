const parseArgs = () => {
  const args = process.argv.slice(2);
  const output = [];

  for (let i = 0; i < args.length; i += 2) {
    const key = args[i];
    const value = args[i + 1];
    if (key.startsWith("--") && args[i + 1]) {
      output.push(`${key.slice(2)} is ${value}`);
    }
  }

  console.log(output.join(", "));
};

parseArgs();
