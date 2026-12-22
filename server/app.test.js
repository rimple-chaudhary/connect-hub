const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, before, test } = require("node:test");
const { createApp } = require("./app");

let server;
let baseUrl;
let uploadDir;

before(async () => {
  uploadDir = fs.mkdtempSync(path.join(os.tmpdir(), "connect-hub-"));
  server = createApp({ uploadDir }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => {
  server.close();
  fs.rmSync(uploadDir, { recursive: true });
});

const send = (files) => {
  const body = new FormData();
  files.forEach(({ content, type, name }) => body.append("files", new Blob([content], { type }), name));
  return fetch(`${baseUrl}/upload`, { method: "POST", body });
};

test("stores an image and serves it back", async () => {
  const res = await send([{ content: "png-bytes", type: "image/png", name: "../../photo.html" }]);
  assert.equal(res.status, 201);

  const { uploadedFiles } = await res.json();
  assert.match(uploadedFiles[0].path, /^\/uploads\/[0-9a-f-]{36}\.png$/);

  const image = await fetch(baseUrl + uploadedFiles[0].path);
  assert.equal(await image.text(), "png-bytes");
});

test("rejects files that are not images", async () => {
  const res = await send([{ content: "<script>", type: "text/html", name: "page.html" }]);
  assert.equal(res.status, 400);
});

test("rejects images over 5 MB", async () => {
  const res = await send([{ content: Buffer.alloc(5 * 1024 * 1024 + 1), type: "image/png", name: "big.png" }]);
  assert.equal(res.status, 400);
});

test("rejects more than 8 images", async () => {
  const res = await send(Array.from({ length: 9 }, () => ({ content: "x", type: "image/png", name: "a.png" })));
  assert.equal(res.status, 400);
});
