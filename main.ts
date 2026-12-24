import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Kitchen Santal 33-Inspired EDP - 50g at 20% w/w
Concentrate 10.00g + 40.00g perfumer's alcohol (96% ethanol) = 50.00g.
Weigh in grams on a 0.01g scale.
TOP 0.90g: cardamom CO2 0.35; violet leaf absolute 10% in DPG 0.35;
bergamot FCF 0.20.
HEART 2.60g: methyl ionone (iris) 1.10; papyrus accord 0.90;
ambrette seed CO2 0.60.
BASE 6.50g: sandalwood oil 2.00; Ebanol 0.50; Javanol 0.30;
Iso E Super 1.80; Ambroxan 0.60; Virginia cedarwood 0.70;
leather accord 0.40; rectified birch tar 10% in DPG 0.20.
Mix in amber glass: base first, then heart, then top; stir 2 min, add
ethanol slowly, cap and shake. Macerate dark/cool 3-4 weeks, shaking
daily in week 1. Rest 48h; chill overnight, coffee-filter only if
cloudy, then bottle. Creamy sandalwood leads, dry iris/papyrus support,
smoky leather stays a trace.
Safety: patch-test a small spray inside the elbow, wait 24h, stop if
redness/itching. Avoid eyes/broken skin. Flammable: keep from flames
and children.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
