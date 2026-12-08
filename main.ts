import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "MILO LOCK (verbatim/shot): chubby orange tabby, cream muzzle/chest/paws/tail-tip, 3 forehead stripes, nicked left ear, green eyes, teal collar+brass bell; gouache 2D, teal-blue rain, amber lantern key, wet reflections.",
  "TEMPLATE:[LOCK]+action+camera+'rain streaks,puddle ripples,no text'. NEG:extra limbs,morphing stripes/collar,photoreal,3D,humans,daylight.",
  "CHAIN:Milo sheet(3-view/expressions)+lantern prop sheet→Flux/Midjourney stills seed4217 --cref sheet --cw80 --ar16:9→Kling/Runway img2vid 5s,24fps,1080p,motion4,seed locked,bookend stills→Topaz,grain12%,DaVinci teal shadows/amber highlights. Re-roll on ear/stripe/collar/bell drift.",
  "SOUND:same rain bed-18dB,piano E-G-B,lantern hum220Hz+ticks;no voice,only mew/bell.",
  "SCENES:1 wide dolly,rain street,under awning,sparse piano.2 low track,puddle mirrors dim lantern,bell tink.3 alley follow,finds unlit lantern,rain swells.4 ECU paw tap,spark,flicker,hum rises.5 crane up,glow parts rain,gold puddles,piano resolves,hold2s.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
