// The rules of the comment server, against a real SQLite database (D1 is SQLite too).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import * as api from "../functions/api/comments.ts";

const PAGE = "/posts/hello/";
function server(settings = {}) {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../migrations/0001_comments.sql", import.meta.url), "utf8"));
  const prepare = (sql: string, v: any[] = []): any => ({
    bind: (...x: unknown[]) => prepare(sql, x),
    all: async () => ({ results: db.prepare(sql).all(...v) }), first: async () => db.prepare(sql).get(...v) ?? null, run: async () => db.prepare(sql).run(...v),
  });
  const ASSETS = { fetch: async (r: Request) => new Response("", { status: ["/", "/posts/", "/posts/hello/", "/posts/你好/", "/friends/"].includes(decodeURI(new URL(r.url).pathname)) ? 200 : 404 }) };
  const env = { DB: { prepare }, ASSETS, COMMENTS_KEY: "secret", ...settings };
  const send = async (method: string, query = "", body?: object, headers = {}) => {
    const request = new Request(`https://blog.test/api/comments?${query}`, { method, body: body && JSON.stringify(body), headers: { Origin: "https://blog.test", "CF-Connecting-IP": "1.2.3.4", ...headers } });
    const r = await (api as any)[`onRequest${method[0]}${method.slice(1).toLowerCase()}`]({ request, env });
    return { status: r.status, ...(await r.json()) };
  };
  return { db, post: (body: object, headers = {}) => send("POST", "", { page: PAGE, ...body }, headers), get: (page = PAGE) => send("GET", `page=${page}`), send };
}
const KEY = { Authorization: "Bearer secret" };

test("anyone can comment, with or without a name", async () => {
  const s = server();
  assert.equal((await s.post({ text: "hi" })).status, 201);
  assert.equal((await s.post({ text: "你好", name: "  Ruby  " })).comment.name, "Ruby");
  const { comments } = await s.get();
  assert.deepEqual(comments.map((c: any) => [c.name, c.text, c.author]), [["", "hi", false], ["Ruby", "你好", false]]);
  assert.equal("sender" in comments[0], false);
});
test("comments with links wait for approval", async () => {
  const s = server(), { comment } = await s.post({ text: "see https://spam.example" });
  assert.equal(comment.waiting, true);
  assert.equal((await s.get()).comments.length, 0);
  assert.equal((await s.send("PATCH", `id=${comment.id}`)).status, 401);
  assert.equal((await s.send("PATCH", `id=${comment.id}`, undefined, KEY)).status, 200);
  assert.equal((await s.get()).comments.length, 1);
});
test("replies stay on their page, and go when the comment goes", async () => {
  const s = server(), { comment } = await s.post({ text: "one" });
  assert.equal((await s.post({ text: "two", parent: comment.id })).comment.parent, comment.id);
  assert.equal((await s.post({ text: "three", parent: comment.id, page: "/friends/" })).status, 400);
  assert.equal((await s.send("DELETE", `id=${comment.id}`)).status, 401);
  await s.send("DELETE", `id=${comment.id}`, undefined, KEY);
  assert.equal((await s.get()).comments.length, 0);
});
test("only the key writes as the author", async () => {
  const s = server();
  for (const name of ["hongye", "HONGYE", "红叶", "Khor  Yu Zhuang", "hongye​", "hong­ye", "ｈongye", "许淯粧️"]) assert.equal((await s.post({ text: "x", name })).status, 400);
  assert.equal((await s.post({ text: "x", name: "hongyeah" })).status, 201);
  const { comment } = await s.post({ text: "https://ok.example", name: "whatever" }, KEY);
  assert.deepEqual([comment.name, comment.author, comment.waiting], ["hongye", true, false]);
  assert.equal((await s.post({ text: "x" }, { Authorization: "Bearer wrong" })).comment.author, false);
  assert.equal((await s.send("GET", "all")).status, 401);
  assert.equal((await server({ COMMENTS_KEY: undefined }).send("GET", "all", undefined, { Authorization: "Bearer undefined" })).status, 503);
});
test("spam is stopped", async () => {
  const s = server();
  assert.equal((await s.post({ text: "x", website: "bot" })).status, 400);
  assert.equal((await s.post({ text: " " })).status, 400);
  assert.equal((await s.post({ text: "x".repeat(4001) })).status, 400);
  assert.equal((await s.post({ text: "x", page: "/posts/made-up/" })).status, 400);
  assert.equal((await s.post({ text: "x", page: "/about/" })).status, 400);
  assert.equal((await s.post({ text: "x" }, { Origin: "https://evil.example" })).status, 403);
  for (let i = 0; i < 5; i++) assert.equal((await s.post({ text: "x" })).status, 201);
  assert.equal((await s.post({ text: "x" })).status, 429);
  assert.equal((await s.post({ text: "x" }, { "CF-Connecting-IP": "5.6.7.8" })).status, 201);
});
test("a page has one spelling", async () => {
  const s = server();
  for (const page of ["/posts/./", "/posts/../", "/posts/%2e/", "/posts/hel\nlo/", "/posts/hell%6f/", "/posts/你好/", "/posts/%e4%bd%a0%e5%a5%bd/"]) assert.equal((await s.post({ text: "x", page })).status, 400, page);
  assert.equal((await s.post({ text: "x", page: "/posts/%E4%BD%A0%E5%A5%BD/" })).status, 201); // as Hugo writes it
});
test("many addresses together are stopped too, but not the author", async () => {
  const s = server(), from = (i: number) => s.post({ text: "x" }, { "CF-Connecting-IP": `2001:db8::${i}` });
  for (let i = 0; i < 30; i++) assert.equal((await from(i)).status, 201);
  assert.equal((await from(30)).status, 429);
  assert.equal((await s.post({ text: "x" }, KEY)).status, 201);
  s.db.exec("UPDATE comments SET time = time - 600001");
  assert.equal((await from(30)).status, 201);
});
test("a Google name counts only when Google signed it, for this blog", async () => {
  const rsa = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
  const pair = await crypto.subtle.generateKey({ ...rsa, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["sign", "verify"]);
  const jwk = { ...(await crypto.subtle.exportKey("jwk", pair.publicKey)), kid: "k" };
  const load = (async () => Response.json({ keys: [jwk] })) as unknown as typeof fetch;
  const b64 = (b: string | Uint8Array) => Buffer.from(b).toString("base64url");
  const sign = async (claims: object) => {
    const body = `${b64('{"kid":"k"}')}.${b64(JSON.stringify({ aud: "me", iss: "https://accounts.google.com", exp: Date.now() / 1000 + 60, name: "小红", ...claims }))}`;
    return `${body}.${b64(new Uint8Array(await crypto.subtle.sign(rsa, pair.privateKey, new TextEncoder().encode(body))))}`;
  };
  const good = await sign({});
  assert.equal(await api.googleName(good, "me", load), "小红");
  assert.equal(await api.googleName(good, "other", load), null);
  assert.equal(await api.googleName(await sign({ exp: 1 }), "me", load), null);
  assert.equal(await api.googleName(await sign({ iss: "evil" }), "me", load), null);
  const [h, , s] = good.split(".");
  assert.equal(await api.googleName(`${h}.${(await sign({ name: "someone else" })).split(".")[1]}.${s}`, "me", load), null);
  assert.equal(await api.googleName("rubbish", "me", load), null);
});
