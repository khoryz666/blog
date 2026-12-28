// Brings in data/water.json, the commits per week behind the water: nix run .#water
//
// The bot in khoryz666/khoryz666 makes it every six hours. .github/workflows/water.yml runs this once a day.
// When it cannot be downloaded, or holds anything but the numbers it should, the last good file stays.
import { writeFileSync } from "node:fs";

const FROM = process.env.WATER || "https://raw.githubusercontent.com/khoryz666/khoryz666/main/assets/water.json";

// Throws unless the water is exactly { from, projects: { key: { weeks: 26 counts, month, last } } }.
// A public repo that joined by itself also has the name and the line GitHub shows for it.
export function check(water: any) {
  const need = (ok: unknown, why: string) => { if (!ok) throw new Error(`water.json: ${why}`); };
  const only = (o: any, names: string) => need(o && typeof o === "object" && Object.keys(o).sort().join() === names, "unexpected fields");
  const count = (n: unknown) => need(Number.isInteger(n) && (n as number) >= 0, "a count is not a number");
  const date = (s: unknown) => need(typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s)), "a date is not a date");
  only(water, "from,projects"); date(water.from);
  need(water.projects && Object.keys(water.projects).length, "no projects");
  for (const [key, p] of Object.entries<any>(water.projects)) {
    need(/^[a-z0-9._-]+$/.test(key), "a key that is not a key");
    if (p?.name !== undefined) need(typeof p.line === "string" && p.line && String(p.name).toLowerCase() === key, "a name or a line that is not one");
    only(p, p?.name === undefined ? "last,month,weeks" : "last,line,month,name,weeks"); count(p.month); date(p.last);
    need(Array.isArray(p.weeks) && p.weeks.length === 26, "not 26 weeks");
    p.weeks.forEach(count);
  }
  return water;
}

if (import.meta.main) {
  let text: string | undefined;
  try {
    const answer = await fetch(FROM, { signal: AbortSignal.timeout(30_000) });
    if (!answer.ok) throw new Error(`it answered ${answer.status}`);
    text = await answer.text();
  } catch (e) { console.log(`::warning::The water was not downloaded, so the last one stays: ${(e as Error).message}`); }
  // A wrong file is a fault to look at, so that fails the job.
  if (text !== undefined) writeFileSync("data/water.json", `${JSON.stringify(check(JSON.parse(text)))}\n`);
}
