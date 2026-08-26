"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { courseModules } from "../lib/course";

type ModuleProgress = {
  completed: boolean;
  currentStep: number;
  completedSteps: number;
};

type CourseProgress = {
  activeModule: string;
  modules: Record<string, ModuleProgress>;
};

type CourseProgressContextValue = CourseProgress & {
  hydrated: boolean;
  completedModules: number;
  completionPercent: number;
  setActiveModule: (moduleId: string) => void;
  updateMissionStep: (moduleId: string, completedSteps: number, totalSteps: number) => void;
  completeMission: (moduleId: string, totalSteps: number) => void;
};

const STORAGE_KEY = "github-quest-progress-v1";
const initialModules = Object.fromEntries(
  courseModules.map((module) => [module.id, { completed: false, currentStep: 0, completedSteps: 0 }]),
);
const initialProgress: CourseProgress = { activeModule: "01", modules: initialModules };

const CourseProgressContext = createContext<CourseProgressContextValue | null>(null);

export function CourseProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<CourseProgress>(initialProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    queueMicrotask(() => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Partial<CourseProgress>;
          setProgress({
            activeModule: parsed.activeModule ?? initialProgress.activeModule,
            modules: { ...initialModules, ...(parsed.modules ?? {}) },
          });
        } catch {
          // Um progresso inválido começa uma nova jornada.
        }
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [hydrated, progress]);

  const setActiveModule = useCallback(
    (moduleId: string) => setProgress((current) => ({ ...current, activeModule: moduleId })),
    [],
  );
  const updateMissionStep = useCallback(
    (moduleId: string, completedSteps: number, totalSteps: number) =>
      setProgress((current) => ({
        ...current,
        activeModule: moduleId,
        modules: {
          ...current.modules,
          [moduleId]: { completed: completedSteps >= totalSteps, currentStep: completedSteps, completedSteps },
        },
      })),
    [],
  );
  const completeMission = useCallback(
    (moduleId: string, totalSteps: number) =>
      setProgress((current) => ({
        ...current,
        activeModule: moduleId,
        modules: { ...current.modules, [moduleId]: { completed: true, currentStep: totalSteps, completedSteps: totalSteps } },
      })),
    [],
  );

  const value = useMemo(() => {
    const completedModules = Object.values(progress.modules).filter((module) => module.completed).length;
    return {
      ...progress,
      hydrated,
      completedModules,
      completionPercent: Math.round((completedModules / courseModules.length) * 100),
      setActiveModule,
      updateMissionStep,
      completeMission,
    };
  }, [completeMission, hydrated, progress, setActiveModule, updateMissionStep]);

  return <CourseProgressContext.Provider value={value}>{children}</CourseProgressContext.Provider>;
}

export function useCourseProgress() {
  const context = useContext(CourseProgressContext);
  if (!context) throw new Error("useCourseProgress deve ser usado dentro de CourseProgressProvider");
  return context;
}
