// Pre-makes the narrated explanation videos (see src/lib/server/lesson-video.ts) so that students open
// them instantly instead of waiting for the first render.
//
//   node scripts/generate-lesson-videos.mjs [options]
//     --class 10,9       classes to cover                       (default: all 1-10)
//     --subject biology  only subjects whose id contains this   (default: all)
//     --lang en,te,hi    languages                              (default: en)
//     --topic 10-bio-l1-t1   one topic id
//     --limit 20         stop after N finished videos
//     --force            make the video again even if one exists
//     --dry              list what would be made
//     --base-url http://127.0.0.1:3000   where the running app can be reached (default)
//
// Needs the app running (`npm run dev` or `npm start`: Chrome draws the board from its /render/harness
// page), plus Python with the voice models (see backend/requirements-ai.txt). A topic with no lesson
// script yet gets one written first by the local model (Ollama), as in `npm run scenes:generate`.
// Resumable: topics that already have a video are skipped. Videos land in lesson-videos/<lang>/.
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
const baseUrl = opt("base-url", process.env.LESSON_VIDEO_BASE_URL || "http://127.0.0.1:3000");

const { allSyllabusSubjects } = await jiti.import("./src/data/telangana-syllabus.ts");
const videos = await jiti.import("./src/lib/server/lesson-video.ts");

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
        if (!force && videos.videoState(topic.id, lang).state === "ready") continue;
        jobs.push({ subject, lesson, topic, lang, baseUrl });
      }
    }
  }
}

console.log(`${jobs.length} videos to make (classes ${classes.join(",")}, langs ${langs.join(",")}${subjectFilter ? `, subject~${subjectFilter}` : ""}).`);
console.log(`${videos.videoCount()} already stored in ${videos.videosRoot()}`);
if (dry) {
  for (const j of jobs.slice(0, 40)) console.log(`  ${j.lang}  ${j.topic.id}  ${j.topic.title.en}`);
  process.exit(0);
}
if (jobs.length === 0) process.exit(0);

try {
  const res = await fetch(`${baseUrl.replace(/\/+$/, "")}/render/harness`, { signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
} catch (err) {
  console.error(`The app is not reachable at ${baseUrl} (${err.message}). Start it with \`npm run dev\` (or \`npm start\`) first.`);
  process.exit(2);
}

const failLog = path.join(videos.videosRoot(), "_failures.log");
let done = 0;
let failed = 0;
const started = Date.now();
for (const job of jobs) {
  if (done + failed >= limit) break;
  const t0 = Date.now();
  const result = await videos.renderVideo(job, { force });
  const secs = ((Date.now() - t0) / 1000).toFixed(0);
  if (result.state === "ready") {
    done += 1;
    console.log(`✓ ${job.lang} ${job.topic.id} ${secs}s · ${result.meta.durationSec}s long · ${(result.meta.bytes / 1048576).toFixed(1)} MB`);
  } else {
    failed += 1;
    const message = result.state === "failed" ? result.message : result.state;
    console.log(`✗ ${job.lang} ${job.topic.id} ${secs}s · ${message}`);
    fs.mkdirSync(path.dirname(failLog), { recursive: true });
    fs.appendFileSync(failLog, `${new Date().toISOString()}\t${job.lang}\t${job.topic.id}\t${message}\n`);
    if (/Ollama|llm-offline|model-missing/i.test(message)) {
      console.error("Stopping: the local model is not available.");
      break;
    }
  }
}
const mins = ((Date.now() - started) / 60000).toFixed(1);
console.log(`\nDone: ${done} made, ${failed} failed in ${mins} min. Remaining: ${Math.max(0, jobs.length - done - failed)}.`);
process.exit(failed > 0 && done === 0 ? 1 : 0);
