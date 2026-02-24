import { execSync } from "child_process";
import fs from "fs";
import "./static-server.js";
import { startGitPoll } from "./git-poll.js";

const BRANCH = process.env.PREVIEW_BRANCH || "main";
const REPO_URL = process.env.REPO_URL;

process.chdir("/app"); // 🔑 FORCE cwd

if (!REPO_URL) {
  console.error("[supervisor] REPO_URL is required to start the preview");
  process.exit(1);
}

function run(cmd) {
  execSync(cmd, { stdio: "inherit", cwd: "/app" });
}

console.log("[supervisor] ensuring git repo");

if (!fs.existsSync(".git")) {
  run("git init");
}

// make sure origin exists and points to REPO_URL
try {
  run("git remote get-url origin");
  run(`git remote set-url origin ${REPO_URL}`);
} catch {
  run(`git remote add origin ${REPO_URL}`);
}

run(`git fetch origin ${BRANCH} --depth=1`);
run(`git reset --hard origin/${BRANCH}`);
run("git clean -fd");

console.log("[supervisor] static preview running");

// 🔑 start polling ONLY after git is ready
startGitPoll();
