// Builds the page lists the templates loop over. Copy lives in the JSON files; nothing to edit here.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { image } from "../src/_lib/images.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(here, p), "utf8"));
const exists = (p) => fs.existsSync(path.join(here, p));
// Every { src } in a project gets its real file and the caption from its name
const withImages = (o) => {
  if (Array.isArray(o)) return o.map(withImages);
  if (!o || typeof o !== "object") return o;
  const out = Object.fromEntries(Object.entries(o).map(([k, v]) => [k, withImages(v)]));
  return out.src ? image(out) : out;
};

export default function () {
  const { projects } = readJson("projectList.json");
  const { cases } = readJson("caseList.json");
  const nextOf = (list, i) => list[(i + 1) % list.length];

  const projectPages = projects
    .map((meta, i) => ({ meta, next: nextOf(projects, i) }))
    .filter(({ meta }) => exists(`projects/${meta.slug}.json`))
    .map(({ meta, next }) => ({ meta, next, page: withImages(readJson(`projects/${meta.slug}.json`)) }));

  const casePages = cases
    .map((meta, i) => ({ meta, next: nextOf(cases, i) }))
    .filter(({ meta }) => exists(`work/${meta.slug}.json`))
    .map(({ meta, next }) => ({ meta, next, page: readJson(`work/${meta.slug}.json`) }));

  return {
    projects,
    cases,
    featurePages: projectPages.filter((p) => p.meta.size === "feature"),
    shortPages: projectPages.filter((p) => p.meta.size === "short"),
    casePages,
  };
}
