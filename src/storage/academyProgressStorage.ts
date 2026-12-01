import { lessonCatalog, type LessonId } from "../content/academy/lessons";

export const academyProgressStorageKey = "moneywise.academy-progress.v1";
const academyProgressVersion = 1;
const validLessonIds = new Set<LessonId>(lessonCatalog.map((lesson) => lesson.id));

interface AcademyProgressRecord {
  readonly version: typeof academyProgressVersion;
  readonly completedLessonIds: readonly LessonId[];
}

function isValidRecord(value: unknown): value is AcademyProgressRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<AcademyProgressRecord>;
  return record.version === academyProgressVersion
    && Array.isArray(record.completedLessonIds)
    && record.completedLessonIds.every(
      (id): id is LessonId => typeof id === "string" && validLessonIds.has(id as LessonId),
    );
}

export function loadAcademyProgress(
  storage: Storage = window.localStorage,
): readonly LessonId[] {
  try {
    const stored = storage.getItem(academyProgressStorageKey);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!isValidRecord(parsed)) {
      storage.removeItem(academyProgressStorageKey);
      return [];
    }
    return [...new Set(parsed.completedLessonIds)];
  } catch {
    try {
      storage.removeItem(academyProgressStorageKey);
    } catch {
      // Storage may be unavailable entirely.
    }
    return [];
  }
}

export function saveAcademyProgress(
  completedLessonIds: readonly LessonId[],
  storage: Storage = window.localStorage,
) {
  const validIds = [...new Set(completedLessonIds)].filter((id) => validLessonIds.has(id));
  const record: AcademyProgressRecord = {
    version: academyProgressVersion,
    completedLessonIds: validIds,
  };
  try {
    storage.setItem(academyProgressStorageKey, JSON.stringify(record));
  } catch {
    // Academy remains usable when storage is disabled or full.
  }
}

export function clearAcademyProgress(storage: Storage = window.localStorage) {
  try {
    storage.removeItem(academyProgressStorageKey);
  } catch {
    // In-memory progress remains available for the current session.
  }
}
