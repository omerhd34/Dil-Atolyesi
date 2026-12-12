import { execSync } from "node:child_process";
import fs from "node:fs";

const head = execSync("git show HEAD:web/messages/tr.json", { encoding: "utf8" });
const marker = '"AppNav"';
const index = head.indexOf(marker);
if (index < 0) {
 throw new Error("AppNav not in HEAD");
}
const prefix = head.slice(0, index);
const current = fs.readFileSync("messages/tr.json", "utf8");
if (!current.includes(marker)) {
 throw new Error("AppNav missing in working copy");
}
if (current.includes('"Meta"')) {
 console.log("Meta already present");
 process.exit(0);
}
const rest = current.slice(current.indexOf(marker));
fs.writeFileSync("messages/tr.json", `${prefix}${rest}`);
console.log("restored prefix", prefix.length);
