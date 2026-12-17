import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const original = readFileSync("/tmp/ws-base-lock", "utf8");
const generated = readFileSync("yarn.lock", "utf8");
const parse = (value) => value.trimEnd().split("\n\n");
const key = (block) => block.split("\n", 1)[0];
const previous = new Map(parse(original).map((block) => [key(block), block]));
const next = parse(generated);
const payload = JSON.stringify({
  order: next.map(key),
  changed: next.filter((block) => previous.get(key(block)) !== block),
  suffix: generated.slice(generated.trimEnd().length),
  sha256: createHash("sha256").update(generated).digest("hex"),
});
const chunks = payload.match(/[\s\S]{1,1400}/g) ?? [];
chunks.forEach((chunk, index) => console.log("WS_LOCK_CHUNK " + index + "/" + chunks.length + " " + JSON.stringify(chunk)));
