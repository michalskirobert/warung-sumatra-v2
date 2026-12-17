import { spawnSync } from "node:child_process";
const result = spawnSync("diff", ["-u", "/tmp/ws-base-lock", "yarn.lock"], { encoding: "utf8" });
if (result.status > 1 || result.error) throw new Error("Unable to compare generated lockfile");
for (const line of result.stdout.split("\n")) console.log("WS_LOCK " + JSON.stringify(line));
