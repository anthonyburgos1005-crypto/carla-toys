// Compila la web como archivos en out/ (funciona igual en Windows y Linux).
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const r = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env: { ...process.env, ESTATICA: "1" } });
if (r.status === 0) writeFileSync("out/.nojekyll", "");
process.exit(r.status ?? 1);
