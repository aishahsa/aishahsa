// Captions come from file names. A file is called "NN Caption.ext": NN is the slot number the
// page's JSON points at ("/assets/images/<folder>/NN"), everything after it is the caption.
import fs from "node:fs";

const MEDIA = /\.(jpe?g|png|gif|webp|mp4|webm)$/i;

export function image(fig) {
  if (!fig || !fig.src) return fig;
  const cut = fig.src.lastIndexOf("/");
  const dir = fig.src.slice(0, cut), slot = fig.src.slice(cut + 1);
  const found = fs.readdirSync("." + dir)
    .filter((f) => MEDIA.test(f) && f.startsWith(`${slot} `));
  if (found.length !== 1) {
    throw new Error(`${found.length ? "More than one file" : "No file"} numbered "${slot}" in ${dir.slice(1)}. Name it "${slot} Your caption.jpg".`);
  }
  const file = found[0].normalize("NFC");
  return {
    ...fig,
    file: `${dir}/${found[0]}`,
    src: `${dir}/${encodeURIComponent(file)}`,
    kind: /\.(mp4|webm)$/i.test(file) ? "video" : "image",
    // macOS stores a "/" typed in Finder as ":"
    caption: file.replace(MEDIA, "").slice(slot.length).trim().replace(/:/g, "/"),
  };
}

// Every numbered file in a folder, in number order. Adding or renumbering files needs no JSON edit.
export function folder(dir) {
  const slots = fs.readdirSync("." + dir)
    .filter((f) => MEDIA.test(f) && /^\d+ /.test(f))
    .map((f) => f.slice(0, f.indexOf(" ")))
    .sort((a, b) => a - b);
  return slots.map((slot) => {
    const fig = image({ src: `${dir}/${slot}` });
    return { ...fig, alt: fig.caption };
  });
}
