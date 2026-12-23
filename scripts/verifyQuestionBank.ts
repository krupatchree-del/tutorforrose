import { MODULES } from '../src/data/curriculum';
import { loadModuleContent, PLAYABLE_MODULE_IDS } from '../src/data/contentRegistry';

const TIERS = ['easy', 'medium', 'hard'] as const;

let totalQuestions = 0;
const errors: string[] = [];

const seenIds = new Set<string>();
const seenPrompts = new Set<string>();

for (const mid of PLAYABLE_MODULE_IDS) {
  const mod = MODULES.find((m) => m.id === mid);
  const pack = await loadModuleContent(mid);
  if (!mod || !pack) {
    errors.push(`Missing module or pack for ${mid}`);
    continue;
  }

  if (pack.lessonCards.length < 5) {
    errors.push(`${mid}: expected >= 5 lesson cards, got ${pack.lessonCards.length}`);
  }
  if (pack.games.stage1Swipe.items.length < 5) {
    errors.push(`${mid}: stage1Swipe expected >= 5 items`);
  }
  if (pack.games.stage2Match.pairs.length < 4) {
    errors.push(`${mid}: stage2Match expected >= 4 pairs`);
  }
  if (pack.games.stage5Boss.questions.length < 3) {
    errors.push(`${mid}: stage5Boss expected >= 3 questions`);
  }

  const validSubSkills = new Set(mod.subSkills);
  const counts: Record<string, number> = { easy: 0, medium: 0, hard: 0 };
  const indexDist = [0, 0, 0, 0];

  for (const tier of TIERS) {
    const list = pack.questions[tier] || [];
    counts[tier] = list.length;
    totalQuestions += list.length;

    if (list.length < 50) {
      errors.push(`${mid} (${tier}): expected >= 50 questions, got ${list.length}`);
    }

    for (const q of list) {
      if (seenIds.has(q.id)) errors.push(`Duplicate question ID: ${q.id}`);
      seenIds.add(q.id);

      const normPrompt = q.prompt.trim().replace(/\s+/g, ' ');
      if (seenPrompts.has(normPrompt)) errors.push(`Duplicate prompt in ${q.id}`);
      seenPrompts.add(normPrompt);

      if (q.moduleId !== mid) errors.push(`${q.id}: moduleId mismatch (${q.moduleId})`);
      if (q.subjectId !== mod.subjectId) errors.push(`${q.id}: subjectId mismatch (${q.subjectId})`);
      if (q.difficulty !== tier) errors.push(`${q.id}: difficulty mismatch (${q.difficulty})`);
      if (!validSubSkills.has(q.subSkill)) {
        errors.push(`${q.id}: invalid subSkill "${q.subSkill}"`);
      }
      if (!['recall', 'comprehension', 'application'].includes(q.bloom)) {
        errors.push(`${q.id}: invalid bloom "${q.bloom}"`);
      }
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`${q.id}: must have 4 options`);
      } else {
        const uniqOpts = new Set(q.options.map((o) => o.trim()));
        if (uniqOpts.size !== 4) errors.push(`${q.id}: duplicate options found`);
        if (q.options.some((o) => !o.trim())) errors.push(`${q.id}: empty option found`);
      }
      if (![0, 1, 2, 3].includes(q.correctIndex)) {
        errors.push(`${q.id}: invalid correctIndex ${q.correctIndex}`);
      } else {
        indexDist[q.correctIndex] += 1;
      }
      if (!q.explanation || q.explanation.trim().length < 10) {
        errors.push(`${q.id}: explanation too short`);
      }
    }
  }

  console.log(
    `${mid}: easy=${counts.easy}, medium=${counts.medium}, hard=${counts.hard}, total=${
      counts.easy + counts.medium + counts.hard
    }, answerDist=[${indexDist.join(',')}]`
  );
}

console.log(`\nTotal verified modules: ${PLAYABLE_MODULE_IDS.length}`);
console.log(`Total verified questions: ${totalQuestions}`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) {
    console.error(` - ${e}`);
  }
  process.exit(1);
}

console.log('ALL QUESTION BANK CHECKS PASSED 100%!');
