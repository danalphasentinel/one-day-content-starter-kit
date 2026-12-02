import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const workspace = resolve(process.argv[2] ?? ".");
const home = homedir();
const windows = process.platform === "win32";
const mac = process.platform === "darwin";
const operatingSystem = windows ? "Windows" : mac ? "macOS" : process.platform;

function commandOnPath(command) {
  const result = spawnSync(windows ? "where.exe" : "which", [command], {
    stdio: "ignore", windowsHide: true, timeout: 3000
  });
  return result.status === 0;
}

function describeSkills(label, folder) {
  try {
    const skills = readdirSync(folder, { withFileTypes: true })
      .filter(entry => (entry.isDirectory() || entry.isSymbolicLink()) &&
        existsSync(join(folder, entry.name, "SKILL.md")))
      .map(entry => entry.name)
      .sort();
    console.log(`- ${label}: ${skills.join(", ") || "no skill folders found"}`);
  } catch (error) {
    const result = error.code === "ENOENT" ? "folder absent" : "folder unreadable";
    console.log(`- ${label}: ${result}`);
  }
}

console.log(`Operating system: ${operatingSystem} (${process.arch})`);
console.log(`Node.js: ${process.version}`);
const commands = ["git", "codex", "claude", "code", "ffmpeg", "ffprobe"];
if (mac) commands.push("brew");
for (const command of commands) {
  console.log(`- ${command}: ${commandOnPath(command) ? "on PATH" : "not on PATH"}`);
}
console.log("A desktop app may be available even when its terminal command is missing.");

console.log("\nSkill folders");
describeSkills("Codex project", join(workspace, ".agents", "skills"));
describeSkills("Claude Code project", join(workspace, ".claude", "skills"));
describeSkills("Shared personal", join(home, ".agents", "skills"));
describeSkills("Codex settings", join(process.env.CODEX_HOME || join(home, ".codex"), "skills"));
describeSkills("Claude Code settings", join(process.env.CLAUDE_CONFIG_DIR || join(home, ".claude"), "skills"));

console.log("\nWorkspace files");
for (const file of ["README.md", "INDEX.md", "PROGRESS.md", "plans/PLAN-TEMPLATE.md", "01-brief/BRIEF.md"]) {
  console.log(`- ${file}: ${existsSync(join(workspace, file)) ? "present" : "missing"}`);
}
