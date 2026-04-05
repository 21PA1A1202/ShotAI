import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { PromptAgent } from "./PromptAgent";
import { CodeAgent } from "./CodeAgent";

export async function buildProject(prompt: string): Promise<{ frontendUrl: string; backendUrl: string }> {
  const projectId = `project-${Date.now()}`;
  const basePath = path.join(__dirname, "..", "projects", projectId);
console.log("ecdsx");
  const filePrompts = await PromptAgent.getFilePrompts(prompt);

  for (const { filename, prompt: filePrompt } of filePrompts) {
    const code = await CodeAgent.generateCode(filePrompt);
    const fullPath = path.join(basePath, filename);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, code, "utf8");
  }
console.log("Project files generated at:", basePath);
  installAndStart(basePath);
  console.log("Project installed and started");

  return {
    frontendUrl: "http://localhost:6767/",
    backendUrl: "http://localhost:3001/",
  };
}

import { spawn } from "child_process";

function installAndStart(basePath: string) {
  const frontend = path.join(basePath, "frontend");
  const backend = path.join(basePath, "backend");

  if (fs.existsSync(frontend)) {
    execSync("npm install", { cwd: frontend, stdio: "inherit" });
    console.log("Frontend dependencies installed");

    // ✅ Spawn non-blocking dev server
    const frontendDev = spawn("npm", ["run", "dev", "--", "--port", "6767"], {
      cwd: frontend,
      stdio: "inherit",
      shell: true,
    });

    frontendDev.on("error", (err) => {
      console.error("Frontend failed to start:", err);
    });
  }

  if (fs.existsSync(backend)) {
    execSync("npm install", { cwd: backend, stdio: "inherit" });
    console.log("Backend dependencies installed");

    const backendServer = spawn("node", ["server.js"], {
      cwd: backend,
      stdio: "inherit",
      shell: true,
    });

    backendServer.on("error", (err) => {
      console.error("Backend failed to start:", err);
    });
  }
}

