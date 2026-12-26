// Draws every recipe with the FlowGrid library, and checks that its files are complete.
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const { LIBRARY, renderFiles } = await import(resolve(process.argv[2], "tools/plantuml.mjs"));
const names = readdirSync("recipes").filter((f) => f.endsWith(".puml")).map((f) => f.slice(0, -5));
const readme = readFileSync("README.md", "utf8");
const work = mkdtempSync(join(tmpdir(), "recipes-"));
const problems = [];

const files = names.map((name) => {
  for (const type of ["svg", "png"]) {
    if (!existsSync(`recipes/${name}.${type}`)) problems.push(`recipes/${name}.${type} is missing`);
  }
  if (!readme.includes(`(recipes/${name}.puml)`)) problems.push(`${name} is not in README.md`);
  const source = readFileSync(`recipes/${name}.puml`, "utf8");
  const file = join(work, `${name}.puml`);
  const local = source.replace(/^@startuml.*$/m, "@startuml").replace(/^!include .*flowgrid\.puml$/m, `!include ${LIBRARY}`);
  if (/^!include(?!.*flowgrid\.puml$)/m.test(local)) problems.push(`${name} includes another file`);
  writeFileSync(file, local);
  return file;
});
await renderFiles(files, work);
for (const name of names) {
  const svg = readFileSync(join(work, `${name}.svg`), "utf8");
  if (!svg.includes("<path")) problems.push(`${name} does not draw a grid`);
  const error = svg.match(/FlowGrid[^<]*E\d\d[^<]*/);
  if (error) problems.push(`${name}: ${error[0]}`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${names.length} recipes are fine`);
