// The water: what may come in from the bot, and what is here now.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { check } from "../scripts/water.ts";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const good = () => ({ from: "2026-07-06", projects: { ytcut: { weeks: Array(26).fill(1), month: 4, last: "2026-12-26" } } }) as any;

test("the water in this repo is good, and its projects are on the list", () => {
  const list = read("content/projects.md");
  for (const key of Object.keys(check(JSON.parse(read("data/water.json"))).projects)) assert.match(list, new RegExp(`^  - key: ${key}$`, "m"));
});
test("anything else is refused", () => {
  check(good());
  for (const spoil of [
    (w: any) => { w.repo = "a/b"; }, (w: any) => { w.projects.ytcut.repo = "a/b"; }, (w: any) => { w.projects["a/b"] = w.projects.ytcut; },
    (w: any) => { w.projects.ytcut.weeks.push(1); }, (w: any) => { w.projects.ytcut.weeks[0] = "<b>"; }, (w: any) => { w.projects.ytcut.last = "main"; },
    (w: any) => { w.projects = {}; },
  ]) { const w = good(); spoil(w); assert.throws(() => check(w)); }
});
test("every project has the fields the pages and the bot read", () => {
  const items = read("content/projects.md").split(/^  - key: /m).slice(1);
  assert.ok(items.length);
  for (const item of items) for (const field of ["group", "name", "line"]) assert.match(item, new RegExp(`^    ${field}: \\S`, "m"));
});
