import express, { type RequestHandler } from "express";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("../../../../", import.meta.url)));
const moduleDirectories = new Set(["gs", "fo", "pos", "acr", "fin", "hk", "bqt", "mm", "hr", "mnt", "admin"]);
const rootFiles = new Set([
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
]);
const serveFile = express.static(projectRoot, {
  dotfiles: "deny",
  index: false,
  fallthrough: true,
  setHeaders: (res, path) => {
    if (path.endsWith(".webmanifest")) res.setHeader("Content-Type", "application/manifest+json");
  }
});

export const frontendStatic: RequestHandler = (req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    next();
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(req.path).replace(/^\/+/, "") || "index.html";
  } catch {
    next();
    return;
  }

  const segments = pathname.split("/");
  if (segments.some(segment => segment === "." || segment === ".." || segment.includes("\\"))) {
    next();
    return;
  }

  const extension = pathname.slice(pathname.lastIndexOf(".") + 1).toLowerCase();
  const allowedExtension = ["html", "css", "js", "png", "webmanifest"].includes(extension);
  const allowedPath = segments.length === 1
    ? rootFiles.has(pathname)
    : moduleDirectories.has(segments[0]) && allowedExtension;
  if (!allowedPath) {
    next();
    return;
  }

  serveFile(req, res, next);
};
