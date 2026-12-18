const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

for (const dir of ["client", "server"]) {
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
}

for (const dir of [".", "client", "server"]) {
  const cwd = dir === "." ? __dirname : path.join(__dirname, dir);
  const label = dir === "." ? "root" : dir;
  console.log(`Installing dependencies in ${label}...`);
  const result = spawnSync("npm", ["install"], {
    cwd,
    stdio: "inherit",
    shell: true
  });
  if (result.status !== 0) process.exit(result.status || 1);
}
