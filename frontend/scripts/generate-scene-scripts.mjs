// Pre-generates the animated "video lesson" scripts (see src/lib/scene-script) with the local LLM.
//
//   node scripts/generate-scene-scripts.mjs [options]
//     --class 5,6        classes to cover                       (default: all 1-10)
//     --subject maths    only subjects whose id contains this   (default: all)
//     --lang en,te,hi    languages                              (default: en)
//     --topic 5-math-l13-t3   one topic id
//     --limit 20         stop after N generated scripts
//     --force            regenerate even when a script exists
//     --dry              list what would be generated
//
// Needs Ollama with the tutor model (ollama pull gemma3:12b). Start `python backend/ai_service.py`
// first for textbook-grounded lessons; without it the model teaches from its own knowledge.
// Resumable: finished scripts are skipped, failures are logged to data/scene-scripts/_failures.log.
// Scripts are served from data/scene-scripts/<lang>/<topicId>.json by GET /api/scenes.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createJiti } from "jiti";

const rootDir = process.cwd();
const jiti = createJiti(pathToFileURL(path.join(rootDir, "package.json")).href, {
  alias: { "@": path.join(rootDir, "src") },
});

const argv = process.argv.slice(2);
const flag = (name) => argv.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : fallback;
};

const classes = opt("class", "1,2,3,4,5,6,7,8,9,10").split(",").map((s) => Number(s.trim()));
const subjectFilter = opt("subject", "").toLowerCase();
const langs = opt("lang", "en").split(",").map((s) => s.trim());
const onlyTopic = opt("topic", "");
const limit = Number(opt("limit", "0")) || Infinity;
const force = flag("force");
const dry = flag("dry");

const { allSyllabusSubjects } = await jiti.import("./src/data/telangana-syllabus.ts");
const author = await jiti.import("./src/lib/server/scene-author.ts");

const jobs = [];
for (const subject of allSyllabusSubjects) {
  if (!classes.includes(subject.classGrade)) continue;
  if (subjectFilter && !subject.id.toLowerCase().includes(subjectFilter)) continue;
  for (const lesson of subject.lessons) {
    for (const topic of lesson.topics) {
      if (onlyTopic && topic.id !== onlyTopic) continue;
      for (const lang of langs) {
        // Telugu/Hindi language subjects are only taught in their own language (+ English help).
        if (subject.id.includes("telugu") && lang === "hi") continue;
        if (subject.id.includes("hindi") && lang === "te") continue;
        if (!force && author.readCachedPlan(topic.id, lang)) continue;
        jobs.push({ subject, lesson, topic, lang });
      }
    }
  }
}

console.log(`${jobs.length} scripts to generate (classes ${classes.join(",")}, langs ${langs.join(",")}${subjectFilter ? `, subject~${subjectFilter}` : ""}).`);
if (dry) {
  for (const j of jobs.slice(0, 40)) console.log(`  ${j.lang}  ${j.topic.id}  ${j.topic.title.en}`);
  process.exit(0);
}

const status = await author.sceneAuthorStatus();
console.log(`Ollama: ${status.online ? "online" : "OFFLINE"} · model ${status.model} ${status.modelReady ? "ready" : "NOT INSTALLED"} (${status.url})`);
if (!status.online || !status.modelReady) {
  console.error(status.online ? `Run: ollama pull ${status.model}` : "Start Ollama first.");
  process.exit(2);
}

const failLog = path.join(author.scenesDir(), "_failures.log");
let done = 0;
let failed = 0;
const started = Date.now();
for (const job of jobs) {
  if (done + failed >= limit) break;
  const t0 = Date.now();
  const result = await author.authorAndCachePlan(job, { force });
  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  if (result.ok) {
    done += 1;
    const kinds = [...new Set(result.plan.scenes.map((s) => s.visual.kind))].join(",");
    console.log(`✓ ${job.lang} ${job.topic.id} ${secs}s · ${result.plan.scenes.length} scenes [${kinds}]${result.plan.grounded ? " · grounded" : ""}${result.attempts > 1 ? " · retried" : ""}`);
  } else {
    failed += 1;
    console.log(`✗ ${job.lang} ${job.topic.id} ${secs}s · ${result.reason}: ${result.message}`);
    fs.mkdirSync(path.dirname(failLog), { recursive: true });
    fs.appendFileSync(failLog, `${new Date().toISOString()}\t${job.lang}\t${job.topic.id}\t${result.reason}\t${result.message}\n`);
    if (result.reason === "llm-offline" || result.reason === "model-missing") {
      console.error("Stopping: the local model is not available.");
      break;
    }
  }
}
const mins = ((Date.now() - started) / 60000).toFixed(1);
console.log(`\nDone: ${done} generated, ${failed} failed in ${mins} min. Remaining: ${Math.max(0, jobs.length - done - failed)}.`);
