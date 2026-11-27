import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";

mkdirSync("css", { recursive: true });

const tailwind = spawn(
  "pnpm",
  ["exec", "tailwindcss", "-i", "./css/input.css", "-o", "./css/styles.css", "--watch"],
  { stdio: "inherit" },
);

const server = spawn("pnpm", ["exec", "serve", ".", "-l", "4321"], { stdio: "inherit" });

function shutdown() {
  tailwind.kill();
  server.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
