// Generates the résumé and CV PDFs from the built /resume and /cv pages.
//
//   npm run build && npm run pdf      (or: npm run build:all)
//
// Serves out/ on a local port, prints each page with headless Chrome or Edge,
// and writes the PDFs to public/ (kept for the next build) and out/ (this build).
import { spawn } from "node:child_process";
import { createReadStream, existsSync, statSync, copyFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const outDir = join(root, "out");
const publicDir = join(root, "public");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const jobs = [
  { route: "/resume/", file: "Priyadharshini_Arumugam_Resume.pdf" },
  { route: "/cv/", file: "Priyadharshini_Arumugam_CV.pdf" },
];

const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".txt": "text/plain",
};

if (!existsSync(join(outDir, "resume", "index.html"))) {
  console.error("out/resume/index.html not found. Run `npm run build` first.");
  process.exit(1);
}
const browser = browsers.find((b) => existsSync(b));
if (!browser) {
  console.error("Chrome or Edge not found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (basePath && path.startsWith(basePath)) path = path.slice(basePath.length) || "/";
  let file = normalize(join(outDir, path));
  if (!file.startsWith(outDir)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const { port } = server.address();

function print(url, target) {
  return new Promise((done, fail) => {
    const child = spawn(browser, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=4000",
      `--print-to-pdf=${target}`,
      url,
    ]);
    child.on("error", fail);
    child.on("exit", (code) => (code === 0 && existsSync(target) ? done() : fail(new Error(`Chrome exited with ${code}`))));
  });
}

try {
  for (const job of jobs) {
    const target = join(publicDir, job.file);
    await print(`http://127.0.0.1:${port}${basePath}${job.route}`, target);
    copyFileSync(target, join(outDir, job.file));
    console.log(`${job.file.padEnd(40)} ${(statSync(target).size / 1024).toFixed(1)} KB`);
  }
} finally {
  server.close();
}
