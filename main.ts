// The Funniest Excuse for Skipping a Meeting — entry writer (final)
// Final polish: one tight line (88 chars, gate is 1-200). "Double-booked"
// is the universal office pain; treating the will to live as an attendee
// who RSVP'd first is the sharp, fresh turn. No wifi, cat, or dentist.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I'm double-booked — you scheduled this over my will to live, and it RSVP'd first.";

if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`entry line out of gate: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
