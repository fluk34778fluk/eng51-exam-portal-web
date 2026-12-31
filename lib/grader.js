"use strict";

const VALID_CHOICES = new Set(["ก", "ข", "ค", "ง", "จ"]);

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mins = String(Math.floor(s / 60)).padStart(2, "0");
  const secs = String(s % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function gradeSubmission(courseObj, rawAnswers, remainingSec, examDurationSec) {
  const answers = rawAnswers && typeof rawAnswers === "object" ? rawAnswers : {};
  const cleanAnswers = {};
  const validChoices = Array.isArray(courseObj.choiceKeys)
    ? new Set(courseObj.choiceKeys)
    : VALID_CHOICES;
  const durationSec = Number(courseObj.durationSec) > 0 ? Number(courseObj.durationSec) : examDurationSec;

  let correct = 0;
  let answered = 0;
  const groupScores = {};

  for (const [key, group] of Object.entries(courseObj.groups)) {
    groupScores[key] = {
      topicId: key,
      label: group.label,
      total: group.total,
      ok: 0,
    };
  }

  for (const q of courseObj.questions) {
    const picked = answers[q.id] ?? answers[String(q.id)];
    if (typeof picked === "string" && validChoices.has(picked)) {
      cleanAnswers[q.id] = picked;
      answered++;
      if (picked === q.answer) {
        correct++;
        if (groupScores[q.topic]) {
          groupScores[q.topic].ok++;
        }
      }
    }
  }

  const total = courseObj.questions.length;
  const wrong = answered - correct;
  const skipped = total - answered;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  const parsedRemaining = Number(remainingSec);
  const clampedRemaining = Number.isFinite(parsedRemaining)
    ? Math.min(durationSec, Math.max(0, Math.floor(parsedRemaining)))
    : durationSec;
  const elapsedSec = durationSec - clampedRemaining;
  const elapsedFormatted = formatTime(elapsedSec);

  const topicBreakdown = Object.values(groupScores).map((g) => ({
    ...g,
    percentage: g.total > 0 ? Math.round((g.ok / g.total) * 100) : 0,
  }));

  const tier =
    percentage >= 80
      ? courseObj.verdicts.high
      : percentage >= 60
      ? courseObj.verdicts.mid
      : courseObj.verdicts.low;

  return {
    courseCode: courseObj.code,
    courseTitle: courseObj.title,
    answers: cleanAnswers,
    correct,
    wrong,
    skipped,
    answered,
    total,
    percentage,
    elapsedSec,
    elapsedFormatted,
    topicBreakdown,
    verdictTitle: tier[0],
    verdictAdvice: tier[1],
  };
}

module.exports = {
  formatTime,
  gradeSubmission,
};
