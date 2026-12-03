// Apakah semua air sama? — one-line answer, program/v1.
// Writes exactly one line of Indonesian text to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Gate: UTF-8, 1-140 characters, one line, not only whitespace.
// Judge: witty Indonesian comedy judge, pairwise — on-subject answer
// with a reason first, then wit, sharpness, clarity, originality.
// v1: the line as drafted — answer + concrete contrast (name + numbers
// + props) + consequence cascade + twisted closer.

// v3: verify what was written by reading it back — the gate judges the
// file, not the constant, so the program refuses to exit silently on a
// write it cannot prove. Beats in the line (136 chars, near-full 140):
//   1. answer + reason: "Tidak." — no, with the contrast that follows.
//   2. concrete scene: galon Rp19.000 vs air got, Pak RT, tiap pagi.
//   3. consequence cascade: sekali minum got -> tiga hari di toilet,
//      tagihan Rp2 juta.
//   4. twisted closer: "Sama-sama bening." — looks the same, costs
//      everything. Specificity kit: NAME Pak RT, NUMBERS Rp19.000 /
//      tiga hari / Rp2 juta, PROPS galon, got, toilet.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak. Air galon Rp19.000 diminum Pak RT tiap pagi; air got diminumnya sekali \u2014 tiga hari di toilet, tagihan Rp2 juta. Sama-sama bening.";

// Guard: the gate refuses anything outside 1-140 chars or more than one line.
// v2: write the line with NO trailing newline, so the file holds exactly
// the 136 judged characters (the gate counts the whole file, 1-140).
// Also reject a whitespace-only line, which the gate refuses outright.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line must be 1-140 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and prove the gate: 1-140 chars, one line, not blank.
const written = readFileSync(outPath, "utf8");
if (written !== LINE || written.length > 140 || written.includes("\n")) {
  throw new Error("entry.txt failed the gate check after writing");
}
