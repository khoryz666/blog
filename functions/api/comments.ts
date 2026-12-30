// The whole server side of the comments: one Cloudflare Pages Function and one D1 table.
//
//   GET    /api/comments?page=/posts/x/   the comments of a page
//   POST   /api/comments                  a new comment. No account needed.
//   GET    /api/comments?all              everything, for /moderate/     needs the key
//   PATCH  /api/comments?id=1             approve                        needs the key
//   DELETE /api/comments?id=1             delete, with its replies       needs the key
//
// Settings: DB (the database), COMMENTS_KEY (secret, for moderating), GOOGLE_CLIENT_ID (optional). See README.

interface Statement { bind(...v: unknown[]): Statement; all<T>(): Promise<{ results: T[] }>; first<T>(): Promise<T | null>; run(): Promise<unknown> }
interface Env { DB: { prepare(sql: string): Statement }; ASSETS: { fetch(r: Request): Promise<Response> }; COMMENTS_KEY?: string; GOOGLE_CLIENT_ID?: string }
interface Context { request: Request; env: Env }
interface Row { id: number; page: string; parent: number | null; name: string; text: string; time: number; author: number; signed: number; waiting: number }

const TEXT = 4000, NAME = 40;             // longest comment and name
const LIMIT = 5, WINDOW = 10 * 60 * 1000; // at most 5 comments in 10 minutes from one address
const FLOOD = 30;                         // and 30 from everyone together: one IPv6 connection has more addresses than anyone can count
const DAY = 86400 * 1000;
const MINE = /^(hongye|红叶|khoryuzhuang|许淯粧)$/i; // names only the owner can use
// Compared without spaces and invisible characters, and with full-width letters as plain ones, so a copy cannot look the same.
const isMine = (name: string) => MINE.test(name.normalize("NFKC").replace(/[\s\p{Default_Ignorable_Code_Point}]/gu, ""));

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (error: string, status = 400) => json({ error }, status);
const COLUMNS = "id, page, parent, name, text, time, author, signed, waiting";
const view = (r: Row) => ({ ...r, author: !!r.author, signed: !!r.signed, waiting: !!r.waiting });

const digest = async (text: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
const hash = async (text: string) => [...(await digest(text))].map((b) => b.toString(16).padStart(2, "0")).join("");
const equalBytes = (a: Uint8Array, b: Uint8Array) => {
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length && i < b.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
};
// Hashes are compared in constant time, not raw keys, so timing says nothing about the key.
const owner = async ({ request, env }: Context) => {
  const given = request.headers.get("Authorization")?.replace(/^Bearer /, "");
  return !!given && !!env.COMMENTS_KEY && equalBytes(await digest(given), await digest(env.COMMENTS_KEY));
};
const idOf = (request: Request) => Number(new URL(request.url).searchParams.get("id")) || 0;

export async function onRequestGet(ctx: Context) {
  const { env, request } = ctx, query = new URL(request.url).searchParams;
  if (query.has("all")) {
    if (!env.COMMENTS_KEY) return fail("No key is set up.", 503);
    if (!(await owner(ctx))) return fail("Wrong key.", 401);
    const { results } = await env.DB.prepare(`SELECT ${COLUMNS} FROM comments ORDER BY waiting DESC, time DESC LIMIT 200`).all<Row>();
    return json({ comments: results.map(view) });
  }
  const { results } = await env.DB.prepare(`SELECT ${COLUMNS} FROM comments WHERE page = ? AND waiting = 0 ORDER BY time`).bind(query.get("page") ?? "").all<Row>();
  return json({ comments: results.map(view), google: env.GOOGLE_CLIENT_ID ?? "" });
}

export async function onRequestPost(ctx: Context) {
  const { env, request } = ctx, here = new URL(request.url);
  if (request.headers.get("Origin") !== here.origin) return fail("Comments can only be posted from the blog.", 403);
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return fail("That could not be read.");
  if (body.website) return fail("Your comment looked like spam."); // the trap field

  const mine = await owner(ctx);
  const text = String(body.text ?? "").trim(), page = String(body.page ?? "");
  let name = String(body.name ?? "").replace(/\s+/g, " ").trim().slice(0, NAME), signed = false;
  if (!text) return fail("Write something first.");
  if (text.length > TEXT) return fail(`That is too long. The limit is ${TEXT} characters.`);

  // Only pages that exist and have comments, so nobody can fill the database with made-up ones.
  // Each in one spelling, the one Hugo gives it: /posts/./ and /posts/hell%6f/ open too, but comments there would show nowhere.
  if (!/^\/(posts\/([^/?#%]|%[89A-F][0-9A-F])+|friends)\/$/.test(page) || new URL(page, here).pathname !== page) return fail("There are no comments on that page.");
  if ((await env.ASSETS.fetch(new Request(new URL(page, here)))).status !== 200) return fail("There are no comments on that page.");

  if (mine) name = "hongye";
  else if (body.credential) {
    const google = env.GOOGLE_CLIENT_ID && await googleName(String(body.credential), env.GOOGLE_CLIENT_ID);
    if (!google) return fail("Your Google sign-in has expired. Refresh the page to sign in again.", 401);
    name = google.slice(0, NAME); signed = true;
  }
  if (!mine && isMine(name)) return fail("That name is taken. Please use another one.");

  const parent = Number(body.parent) || null;
  if (parent && !(await env.DB.prepare("SELECT id FROM comments WHERE id = ? AND page = ? AND parent IS NULL AND waiting = 0").bind(parent, page).first())) return fail("The comment you replied to is gone.");

  // The address itself is never stored, only a scrambled form that changes every day.
  const time = Date.now(), sender = await hash(`${request.headers.get("CF-Connecting-IP")} ${Math.floor(time / DAY)} ${env.COMMENTS_KEY ?? ""}`);
  if (!mine) {
    const recent = await env.DB.prepare("SELECT count(*) AS everyone, count(CASE WHEN sender = ? THEN 1 END) AS sender FROM comments WHERE author = 0 AND time > ?").bind(sender, time - WINDOW).first<{ everyone: number; sender: number }>();
    if (recent!.sender >= LIMIT || recent!.everyone >= FLOOD) return fail("That is a lot of comments at once. Try again in ten minutes.", 429);
  }
  await env.DB.prepare("UPDATE comments SET sender = NULL WHERE sender IS NOT NULL AND time < ?").bind(time - DAY).run();

  const waiting = !mine && /https?:\/\/|www\./i.test(`${name} ${text}`); // links are what spam is for
  const row = await env.DB.prepare(`INSERT INTO comments (page, parent, name, text, time, author, signed, waiting, sender) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING ${COLUMNS}`)
    .bind(page, parent, name, text, time, +mine, +signed, +waiting, sender).first<Row>();
  return json({ comment: view(row!) }, 201);
}

export async function onRequestPatch(ctx: Context) {
  if (!(await owner(ctx))) return fail("Wrong key.", 401);
  await ctx.env.DB.prepare("UPDATE comments SET waiting = 0 WHERE id = ?").bind(idOf(ctx.request)).run();
  return json({});
}

export async function onRequestDelete(ctx: Context) {
  if (!(await owner(ctx))) return fail("Wrong key.", 401);
  const id = idOf(ctx.request);
  await ctx.env.DB.prepare("DELETE FROM comments WHERE id = ? OR parent = ?").bind(id, id).run();
  return json({});
}

// Checks a Google sign-in: signed by Google, for this blog, still valid. Returns the name, or null.
// https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
export async function googleName(credential: string, client: string, load: typeof fetch = fetch): Promise<string | null> {
  try {
    const [head, claims, signature] = credential.split(".");
    const bytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const read = (s: string) => JSON.parse(new TextDecoder().decode(bytes(s)));
    const { kid } = read(head), who = read(claims);
    const { keys } = await (await load("https://www.googleapis.com/oauth2/v3/certs")).json() as { keys: (JsonWebKey & { kid: string })[] };
    const jwk = keys.find((k) => k.kid === kid);
    if (!jwk) return null;
    const rsa = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, rsa, false, ["verify"]);
    const real = await crypto.subtle.verify(rsa, key, bytes(signature), new TextEncoder().encode(`${head}.${claims}`));
    const ours = who.aud === client && ["accounts.google.com", "https://accounts.google.com"].includes(who.iss) && who.exp * 1000 > Date.now();
    return real && ours && who.name ? String(who.name) : null;
  } catch { return null; }
}
