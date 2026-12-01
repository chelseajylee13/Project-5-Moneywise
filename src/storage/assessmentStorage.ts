import { assessmentQuestions } from "../content/assessment/questions";
import type { QuestionId, ResponseValue } from "../domain/assessment";

export type StoredAssessmentAnswers = Partial<Record<QuestionId, ResponseValue>>;

export const assessmentStorageKey = "moneywise.assessment.v2";
export const legacyAssessmentStorageKey = "moneywise.assessment.v1";
const storageVersion = 2;

interface PersistedAssessmentRecord {
  readonly version: typeof storageVersion;
  readonly answers: StoredAssessmentAnswers;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validatePartialAnswers(value: unknown): StoredAssessmentAnswers | null {
  if (!isRecord(value)) return null;

  const answers: StoredAssessmentAnswers = {};
  for (const [questionId, response] of Object.entries(value)) {
    const question = assessmentQuestions.find((item) => item.id === questionId);
    if (
      !question ||
      typeof response !== "number" ||
      !question.responseOptions.some((option) => option.value === response)
    ) {
      return null;
    }
    answers[question.id] = response as ResponseValue;
  }

  return answers;
}

function removeInvalidRecord(storage: Storage) {
  try {
    storage.removeItem(assessmentStorageKey);
  } catch {
    // Storage can be unavailable or blocked; the assessment still works in memory.
  }
}

export function loadAssessmentAnswers(storage: Storage = window.localStorage): StoredAssessmentAnswers {
  try {
    storage.removeItem(legacyAssessmentStorageKey);
    const serialized = storage.getItem(assessmentStorageKey);
    if (!serialized) return {};

    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || parsed.version !== storageVersion) {
      removeInvalidRecord(storage);
      return {};
    }

    const answers = validatePartialAnswers(parsed.answers);
    if (!answers) {
      removeInvalidRecord(storage);
      return {};
    }

    return answers;
  } catch {
    removeInvalidRecord(storage);
    return {};
  }
}

export function saveAssessmentAnswers(
  answers: StoredAssessmentAnswers,
  storage: Storage = window.localStorage,
) {
  try {
    if (Object.keys(answers).length === 0) {
      storage.removeItem(assessmentStorageKey);
      return;
    }

    const record: PersistedAssessmentRecord = { version: storageVersion, answers };
    storage.setItem(assessmentStorageKey, JSON.stringify(record));
  } catch {
    // A storage failure must not block the assessment.
  }
}

export function clearAssessmentAnswers(storage: Storage = window.localStorage) {
  try {
    storage.removeItem(assessmentStorageKey);
    storage.removeItem(legacyAssessmentStorageKey);
  } catch {
    // A storage failure must not block the in-memory reset.
  }
}
