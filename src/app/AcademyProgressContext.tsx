import { createContext, useContext, useMemo, useState, type PropsWithChildren } from "react";

import type { LessonId } from "../content/academy/lessons";
import {
  clearAcademyProgress,
  loadAcademyProgress,
  saveAcademyProgress,
} from "../storage/academyProgressStorage";

interface AcademyProgressValue {
  readonly completedLessonIds: ReadonlySet<LessonId>;
  readonly toggleLessonCompletion: (lessonId: LessonId) => void;
  readonly resetAcademyProgress: () => void;
}

const AcademyProgressContext = createContext<AcademyProgressValue | null>(null);

export function AcademyProgressProvider({ children }: PropsWithChildren) {
  const [completedIds, setCompletedIds] = useState<readonly LessonId[]>(loadAcademyProgress);

  const value = useMemo<AcademyProgressValue>(() => ({
    completedLessonIds: new Set(completedIds),
    toggleLessonCompletion(lessonId) {
      setCompletedIds((current) => {
        const next = current.includes(lessonId)
          ? current.filter((id) => id !== lessonId)
          : [...current, lessonId];
        saveAcademyProgress(next);
        return next;
      });
    },
    resetAcademyProgress() {
      clearAcademyProgress();
      setCompletedIds([]);
    },
  }), [completedIds]);

  return (
    <AcademyProgressContext.Provider value={value}>
      {children}
    </AcademyProgressContext.Provider>
  );
}

export function useAcademyProgress() {
  const value = useContext(AcademyProgressContext);
  if (!value) throw new Error("useAcademyProgress must be used inside AcademyProgressProvider.");
  return value;
}
