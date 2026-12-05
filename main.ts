import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const text =
  "ETH closes tomorrow near $1,220. The $1,300 shelf was swept twice in two sessions (lows $1,300, then $1,243), leaving the stop cluster under $1,250 as the next forced flow; a Sunday book has no ETF bid and thin spot depth to absorb it, and every failed reclaim of $1,320 traps fresh longs who become sellers on the next dip. Wrong on an hourly close above $1,415, the breakdown level: that reclaims the shelf and turns the sweep into a bear trap.";

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, text + "\n", "utf8");
chmodSync(outFile, 0o644);
