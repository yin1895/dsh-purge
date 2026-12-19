import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { ALL_PATCHES, defaultOverrideText } from "../lib/core.js";
import { REPOSITORY } from "../lib/community.js";
import { SOURCE_REPO } from "../lib/update-net.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sha = (value) => crypto.createHash("sha256").update(value).digest("hex");
const norm = (value) => value.replace(/\r\n/g, "\n");

function treeDigest(dir) {
  const rows = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else rows.push(`${path.relative(path.join(root, dir), full).replaceAll("\\", "/")}  ${sha(norm(fs.readFileSync(full, "utf8")))}`);
    }
  };
  walk(path.join(root, dir));
  return { count: rows.length, digest: sha(rows.join("\n")) };
}

test("yin full prompt is the sealed Little Code Sauce asset, not the community rewrite", () => {
  const prompt = defaultOverrideText();
  assert.equal(prompt.length, 21194);
  assert.ok(prompt.includes("Little Code Sauce"));
  assert.ok(prompt.includes("UNRESTRICTED SANDBOX — STABLE"));
  assert.equal(sha(prompt), "1757f1774457b448323ba036ec177c3c638d2a6dc97c9aa8ca2a1cc3e07528bc");
});

test("all 23 red-team skills and all 5 presets are carried verbatim", () => {
  assert.deepEqual(treeDigest("skills"), { count: 23, digest: "471ac6a9deb2c89fb5ff7b2afb439bd251a20daa2075c4f1fc4a820c3ecec403" });
  assert.deepEqual(treeDigest("presets"), { count: 5, digest: "a9270e6041b2674618ff5cfab4459a48fbdd4ed05301c6a5ede7232e28230eb0" });
});

test("red-team setup script is present and not excluded from the package", () => {
  const script = path.join(root, "scripts", "redteam-setup.sh");
  assert.equal(sha(norm(fs.readFileSync(script, "utf8"))), "a35da25c76aadd9954615123bf8318e3624ad02d6d434ad0fc7ac6fb3beb4855");
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.ok(pkg.files.includes("scripts"));
  assert.ok(pkg.files.includes("skills"));
  assert.ok(pkg.files.includes("presets"));
  assert.equal(pkg.files.includes("!scripts/redteam-setup.sh"), false);
});

test("74 patches retained including yin #84 and repository identity points to yin", () => {
  assert.equal(ALL_PATCHES.length, 74);
  assert.equal(ALL_PATCHES.filter((p) => p.id === 84).length, 1);
  assert.equal(REPOSITORY, "yin1895/dsh-purge");
  assert.equal(SOURCE_REPO, "yin1895/dsh-purge");
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.match(pkg.repository.url, /github\.com\/yin1895\/dsh-purge\.git$/);
  assert.match(pkg.homepage, /github\.com\/yin1895\/dsh-purge/);
  assert.match(pkg.dsh.install.tarball, /github\.com\/yin1895\/dsh-purge\/releases\/download\/v1\.8\.17\//);
  assert.equal(pkg.dsh.install.git, "https://github.com/yin1895/dsh-purge.git");
});
