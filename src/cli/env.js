const parseEnv = () => {
  const output = [];
  const env = process.env;

  for (let key in env) {
    if (key.startsWith("RSS_")) {
      output.push(`${key}=${env[key]}`);
    }
  }

  console.log(output.join("; "));
};

parseEnv();
