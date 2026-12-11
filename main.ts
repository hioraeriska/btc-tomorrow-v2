// Schedule: blind rounds 2026-12-11T00:40:00Z, 2026-12-12T00:20:00Z, final 2026-12-13T00:00:00Z.
// Bounty: u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76 (one sentence, at most 160 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

// Saturday thesis: spot ETFs go dark for the weekend, so Friday's flow bid
// vanishes and a thin book can sweep nearby stops into the close.
const call =
  "BTC closes Sat 12 Dec at $49,870: the weekend spot-ETF blackout strands Friday's $632M bid, and thin Saturday books sweep $50,680 stops into the close.";

if (call.length > 160) {
  throw new Error(`call is ${call.length} characters, over the 160 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
