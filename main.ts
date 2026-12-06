import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins $3 —
// ETH flushed $1,635.44 (Dec 3 22:00 UTC) to $1,280.62 (Dec 5 13:00 UTC),
// then bounced and tagged the 38.2% retrace at $1,416 (24h high $1,415.58)
// and is now coiling $1,387-$1,400 just beneath it. The call: reclaiming
// $1,416 turns the level that rejected price once into the springboard,
// and thin Monday books carry price to the next Fib shelf, the 50%
// retrace at $1,458. Wrong on an hourly close below $1,380.
const line =
  "ETH closes Monday 7 December at $1,458 — the 50% retrace of the $1,635 to $1,281 flush. The bounce already tagged the 38.2% level at $1,416 (24h high $1,415.58) and is coiling $1,387–$1,400 just beneath it; reclaiming $1,416 turns the level that rejected price once into the springboard, and thin Monday books carry it to the next shelf at $1,458. Wrong on an hourly close below $1,380 — the reclaim failed, and $1,281 is back in play.";

// The gate is 1-600 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 600 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, "utf8");

// Round-trip check: read the file back and refuse to finish if what
// landed on disk is not exactly the line, so a partial write or an
// encoding slip (multi-byte characters, truncated output) can never
// pass silently.
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt does not match the line after write");
}

// The gate counts characters, so a trailing newline would silently add
// one. Refuse to finish if the file on disk ends with one.
if (readFileSync(outPath, "utf8").endsWith("\n")) {
  throw new Error("entry.txt ends with a trailing newline");
}
