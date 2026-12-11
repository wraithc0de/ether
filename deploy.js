import fs from "node:fs/promises";
import { spawn, execSync } from "node:child_process";
import { dirname } from "node:path";

console.log("\x1b[1mBUILDING ICONS\x1b[0m");
execSync("npm run build --workspace @etherui/icons", { stdio: "inherit" });

console.log("\x1b[1mBUILDING UI\x1b[0m");
execSync("npm run build --workspace @etherui/ui", { stdio: "inherit" });

console.log("\x1b[1mCLONING DIST FILES - ICONS\x1b[0m");
await fs.mkdir("cdn/icons", { recursive: true });
await fs.copyFile("packages/icons/dist/fonts/ether-icons.woff", "cdn/icons/ether-icons.woff");
await fs.copyFile("packages/icons/dist/fonts/ether-icons.woff2", "cdn/icons/ether-icons.woff2");
await fs.copyFile("packages/icons/dist/ether-icons.json", "cdn/icons/ether-icons.json");
console.log("\x1b[0mCloning main icon CSS and fixing paths\x1b[0m");
let c = await fs.readFile("packages/icons/dist/css/ether-icons.css", "utf8");
console.log("\x1b[1mMinifying CSS\x1b[0m");
c = c.replaceAll('url("../fonts', 'url(".')    // fix font paths
    .replace(/\/\*[\s\S]*?\*\//g, "")     // comments
    .replace(/\s+/g, " ")                 // whitespace
    .replace(/\s*([{}:;,>+~])\s*/g, "$1") // spaces around punctuation
    .replace(/;}/g, "}")                  // trailing semicolons before closing brackets
    .trim();
await fs.writeFile("cdn/icons/ether-icons.min.css", c, "utf8");

console.log("\x1b[1mCLONING DIST FILES - UI\x1b[0m");
await fs.mkdir("cdn/ui", { recursive: true }); 
await fs.copyFile("packages/ui/dist/index.js", "cdn/ui/ether.min.js");
await fs.copyFile("packages/ui/dist/styles/index.css", "cdn/ui/ether.min.css");

console.log("\x1b[1mCLONING DEV PAGES TO ROOT\x1b[0m");
let pages = ["docs/index.html", "icons/index.html", "404.html", "index.html", "demo/index.html"];
for (const page of pages) {
    let devPage = "dev/" + page;
    let pc = await fs.readFile(devPage, "utf8");
    pc = pc.replaceAll("/packages/ui/src/index.js", "/cdn/ui/ether.min.js")
           .replaceAll("/packages/ui/src/styles/index.css", "/cdn/ui/ether.min.css")
           .replaceAll("/packages/icons/dist/css/ether-icons.css", "/cdn/icons/ether-icons.min.css")
           .replace(/<script\s+type=["']importmap["'][^>]*>[\s\S]*?<\/script>\s*/gi, "");
    await fs.mkdir(dirname(page), { recursive: true });
    await fs.writeFile(page, pc, "utf8");
}

console.log("\x1b[0mGetting domain\x1b[0m");
const domain = (await fs.readFile("CNAME", "utf8")).trim();

console.log("\x1b[1mDEPLOYING TO " + domain + "\x1b[0m");
execSync(`surge ./ ${domain}`, { stdio: "inherit" });
console.log("\x1b[1mDEPLOYED\x1b[0m");