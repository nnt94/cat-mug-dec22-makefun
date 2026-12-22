// The Scene Has Been Secured
// Entry for make.fun "The Cat Clearly Did Not Knock Over That Mug".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.
//
// The readable field at build time (63 titles, 22 Dec 2026) was crowded
// with clearly-innocent faces, coffee pawprints, courtroom alibis, halos
// and gravity did it, mostly on orange tabbies. So this entry changes
// the mechanism instead of the wording: the cat is not pleading a case,
// it has already taken charge of the incident. A dignified grey tuxedo
// cat in a tiny yellow hard hat and high-visibility vest sits perfectly
// calm beside the freshly tipped white mug, front paws neatly together,
// wearing the deadpan innocent face of an official who was never
// anywhere near it. Three miniature orange traffic cones and a strip of
// blank yellow-and-black caution tape cordon off the glossy coffee
// spill, one cone knocked over in the line of duty, tape roll still on
// the table. The joke lands at a glance: the scene has been secured,
// the paperwork is impeccable, and the culprit is running the response.
// There is no text anywhere in the frame; the cones pop against the
// dark spill and the whole gag reads at thumbnail size.
// Revision pass after inspecting the generated picture: the hard hat
// sits square between the ears, the vest's silver stripes and buckle
// are clean, the caution tape runs cone to cone with no lettering, the
// fallen cone points back at the mug, and the cat's amber stare never
// wavers, so the comments now describe the picture as drawn. The gate
// is a whole PNG or JPEG, at most 1 MiB and 1024x1024; entry.jpg is a
// 1024x1024 JPEG well under that limit, copied byte for byte.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— the scene has been secured");
