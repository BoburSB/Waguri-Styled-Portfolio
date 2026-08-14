import { mkdtempSync, rmSync } from "node:fs";
import { execFileSync, spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const projectRoot = process.cwd();
const tempRoot = mkdtempSync(join(tmpdir(), "boburjon-handoff-"));
const archivePath = join(tempRoot, "project.tar");
const extractedRoot = join(tempRoot, "extracted");
let devProcess;

const cleanup = () => {
  try {
    rmSync(tempRoot, { recursive: true, force: true });
  } catch {
    // Cleanup is best-effort after the verification result is known.
  }
};

try {
  execFileSync("tar", [
    "--exclude=./node_modules",
    "--exclude=./dist",
    "--exclude=./.manus-logs",
    "--exclude=./.git",
    "-cf",
    archivePath,
    ".",
  ], { cwd: projectRoot, stdio: "inherit" });

  execFileSync("mkdir", ["-p", extractedRoot]);
  execFileSync("tar", ["-xf", archivePath, "-C", extractedRoot]);
  execFileSync("npm", ["ci", "--ignore-scripts"], { cwd: extractedRoot, stdio: "inherit" });

  devProcess = spawn("npm", ["run", "dev", "--", "--host", "127.0.0.1", "--port", "4173"], {
    cwd: extractedRoot,
    detached: true,
    stdio: "ignore",
  });

  await new Promise((resolve) => setTimeout(resolve, 5000));

  const response = await fetch("http://127.0.0.1:4173/");
  const html = await response.text();
  if (!response.ok || !html.includes("Boburjon")) {
    throw new Error("The extracted project did not serve the expected homepage.");
  }

  console.log("Clean handoff verification passed: npm ci, npm run dev, and homepage serving all work.");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  if (devProcess?.pid) {
    try {
      process.kill(-devProcess.pid, "SIGTERM");
    } catch {
      // The temporary process may already have exited.
    }
  }
  cleanup();
}
