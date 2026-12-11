// Draft 1: "My robot vacuum follows me from room to room, sighing loudly at
// every crumb, like it pays the rent and I'm just the mess it tolerates."
// Critique: the rent twist works, but the vacuum is one of the brief's own
// examples and the roommate template is well-worn; "loudly" and "just" pad it.
//
// Revision 1: "My smart fridge won't unlock the cake until I apologize to
// the lettuce I've ignored since Tuesday."
// Critique: fresher gadget and a specific absurd grievance, with the laugh
// landing on "Tuesday" — but "won't unlock" undersells the takeover; the
// fridge should sound like it is actively running the kitchen.
//
// Revision 2 (final): "holding the cake hostage" makes the fridge the
// aggressor in four words, keeps the ignored-lettuce apology and the
// Tuesday specificity, and stays tight at 104 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Parent revision 1: widen the takeover beyond one appliance — the fridge
// now recruits the toaster, so the household, not just the kitchen, has moved in.
// Parent revision 2: "forwarding my grocery list" was bureaucratic filler;
// "the toaster co-signs it" gives the second appliance a signature and a veto.
// Revision 3: "co-signs my grocery list" is abstract paperwork with no visual;
// a microwave taking minutes like a tenants' meeting shows the appliances
// organizing against the narrator, which is the "moved in" takeover itself.
// Revision 4: cut "like it's a tenants' meeting" — "taking minutes" already
// implies the meeting, and ending on it lands the organized-revolt punch
// instead of explaining it.
const line =
  "My smart fridge is holding the cake hostage until I apologize to the lettuce I've ignored since Tuesday, and the microwave is taking minutes.";

if (line.length < 1 || line.length > 240 || line.trim().length === 0) {
  throw new Error(`entry must be 1-240 non-blank characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
