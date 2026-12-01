import fs from "node:fs/promises";
import { spawn, execSync } from "node:child_process";

console.log("building icons");
execSync("npm run build --workspace @ether/icons", { stdio: "inherit" });

console.log("building ui");
execSync("npm run build --workspace @ether/ui", { stdio: "inherit" });

console.log("cloning dist files: icons");
await fs.mkdir("cdn/icons", { recursive: true });
await fs.copyFile("packages/icons/dist/fonts/ether-icons.woff", "cdn/icons/ether-icons.woff");
await fs.copyFile("packages/icons/dist/fonts/ether-icons.woff2", "cdn/icons/ether-icons.woff2");
await fs.copyFile("packages/icons/dist/ether-icons.json", "cdn/icons/ether-icons.json");
console.log("cloning main icon css and fixing paths");
let c = await fs.readFile("packages/icons/dist/css/ether-icons.css", "utf8");
console.log("minifying css");
c = c.replaceAll('url("../fonts', 'url(".')    // fix font paths
    .replace(/\/\*[\s\S]*?\*\//g, "")     // comments
    .replace(/\s+/g, " ")                 // whitespace
    .replace(/\s*([{}:;,>+~])\s*/g, "$1") // spaces around punctuation
    .replace(/;}/g, "}")                  // trailing semicolons before closing brackets
    .trim();
await fs.writeFile("cdn/icons/ether-icons.css", c, "utf8");

console.log("cloning dist files: ui");
await fs.mkdir("cdn/ui", { recursive: true });
await fs.copyFile("packages/ui/dist/index.js", "cdn/ui/ether.min.js");
await fs.copyFile("packages/ui/dist/styles/index.css", "cdn/ui/ether.min.css");

console.log("getting domain");
const domain = (await fs.readFile("CNAME", "utf8")).trim();

console.log("deploying to " + domain);
execSync(`surge ./ ${domain}`, { stdio: "inherit" });
console.log("deployed");