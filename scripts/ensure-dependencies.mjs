import { existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const vitePath = join(process.cwd(), "node_modules", "vite");

if (existsSync(vitePath)) {
  process.exit(0);
}

console.log("Dependencies are not installed. Running npm install before starting Vite...");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const result = spawnSync(npmCommand, ["install"], { stdio: "inherit" });
process.exit(result.status ?? 1);
