import { cp, mkdir } from "node:fs/promises";

const outputDirectory = new URL("../dist/", import.meta.url);

await mkdir(outputDirectory, { recursive: true });
await cp(
  new URL("../index.html", import.meta.url),
  new URL("index.html", outputDirectory),
);
await cp(
  new URL("../styles.css", import.meta.url),
  new URL("styles.css", outputDirectory),
);

console.log("Static site built in dist/.");
