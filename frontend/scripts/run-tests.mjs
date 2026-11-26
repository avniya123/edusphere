import path from "node:path";
import { pathToFileURL } from "node:url";
import { createJiti } from "jiti";

const rootDir = process.cwd();
const jiti = createJiti(pathToFileURL(path.join(rootDir, "package.json")).href, {
  alias: {
    "@": path.join(rootDir, "src"),
  },
});

await jiti.import("./scripts/verify-ai-tutor.ts");
await jiti.import("./scripts/verify-production.ts");
await jiti.import("./scripts/verify-scene-engine.ts");
await jiti.import("./scripts/verify-scene-script.ts");
await jiti.import("./scripts/verify-class1-class2-textbooks.ts");
await jiti.import("./scripts/verify-all-classes-curriculum.ts");

