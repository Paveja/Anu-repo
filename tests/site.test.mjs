import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
const styles = await readFile(
  new URL("../dist/styles.css", import.meta.url),
  "utf8",
);

test("the built page has a linked stylesheet and main content", () => {
  assert.match(page, /<link rel="stylesheet" href="styles\.css"/);
  assert.match(page, /<main\b/);
  assert.match(page, /<h1\b/);
});

test("primary navigation links target existing sections", () => {
  const targets = [...page.matchAll(/href="#([^"]+)"/g)].map(
    (match) => match[1],
  );
  const sectionIds = new Set(
    [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  );

  assert.ok(
    targets.length > 0,
    "expected at least one same-page navigation link",
  );
  for (const target of targets) {
    assert.ok(
      sectionIds.has(target),
      `expected #${target} to target an existing element`,
    );
  }
});

test("styles include a narrow-screen layout", () => {
  assert.match(styles, /@media\s*\(max-width:/);
});
