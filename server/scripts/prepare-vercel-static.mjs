import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { extname, resolve } from "node:path";

const serverRoot = process.cwd();
const projectRoot = resolve(serverRoot, "..");
const outputRoot = resolve(serverRoot, "vercel-static");
const rootFiles = [
  "index.html",
  "base.css",
  "suite.css",
  "suite.js",
  "admin-export-mode.js",
  "fn_schema.js",
  "sw.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png"
];
const moduleDirectories = ["gs", "fo", "pos", "acr", "fin", "hk", "bqt", "mm", "hr", "mnt", "admin"];
const allowedExtensions = new Set([".html", ".css", ".js", ".png", ".webmanifest"]);

function copyAllowedFiles(source, destination) {
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;

    const sourcePath = resolve(source, entry.name);
    const destinationPath = resolve(destination, entry.name);

    if (entry.isDirectory()) {
      copyAllowedFiles(sourcePath, destinationPath);
    } else if (allowedExtensions.has(extname(entry.name).toLowerCase())) {
      mkdirSync(destination, { recursive: true });
      copyFileSync(sourcePath, destinationPath);
    }
  }
}

rmSync(outputRoot, { recursive: true, force: true });
mkdirSync(outputRoot, { recursive: true });

for (const file of rootFiles) {
  copyFileSync(resolve(projectRoot, file), resolve(outputRoot, file));
}

for (const directory of moduleDirectories) {
  copyAllowedFiles(resolve(projectRoot, directory), resolve(outputRoot, directory));
}

console.info("Prepared Vercel static assets.");
