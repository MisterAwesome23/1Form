"use client";

import { useCallback, useMemo } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { FormWalkthrough } from "@/types/walkthrough";

export function useWalkthrough(walkthrough: FormWalkthrough) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const sectionId = searchParams.get("section");
  const stepId = searchParams.get("step");

  // Flatten all steps into a linear list with section context
  const flatSteps = useMemo(() => {
    return walkthrough.sections.flatMap((section) =>
      section.steps.map((step) => ({
        sectionId: section.id,
        sectionTitle: section.title,
        stepId: step.id,
        step,
        section,
      }))
    );
  }, [walkthrough]);

  // Find current position
  const currentIndex = useMemo(() => {
    if (!sectionId || !stepId) return -1; // intro screen
    return flatSteps.findIndex(
      (s) => s.sectionId === sectionId && s.stepId === stepId
    );
  }, [flatSteps, sectionId, stepId]);

  const isIntro = currentIndex === -1;
  const isComplete =
    searchParams.get("complete") === "true";
  const current = isIntro ? null : flatSteps[currentIndex];
  const totalSteps = flatSteps.length;

  const completionPercentage = isIntro
    ? 0
    : isComplete
      ? 100
      : Math.round(((currentIndex + 1) / totalSteps) * 100);

  const navigate = useCallback(
    (params: Record<string, string>) => {
      const newParams = new URLSearchParams();
      Object.entries(params).forEach(([k, v]) => newParams.set(k, v));
      router.push(`${pathname}?${newParams.toString()}`, { scroll: false });
    },
    [router, pathname]
  );

  const goToStep = useCallback(
    (sId: string, stId: string) => {
      navigate({ section: sId, step: stId });
    },
    [navigate]
  );

  const startWalkthrough = useCallback(() => {
    const first = flatSteps[0];
    if (first) goToStep(first.sectionId, first.stepId);
  }, [flatSteps, goToStep]);

  const goToNext = useCallback(() => {
    if (isIntro) {
      startWalkthrough();
      return;
    }
    if (currentIndex < totalSteps - 1) {
      const next = flatSteps[currentIndex + 1];
      goToStep(next.sectionId, next.stepId);
    } else {
      navigate({ complete: "true" });
    }
  }, [isIntro, currentIndex, totalSteps, flatSteps, goToStep, startWalkthrough, navigate]);

  const goToPrevious = useCallback(() => {
    if (isComplete) {
      const last = flatSteps[totalSteps - 1];
      goToStep(last.sectionId, last.stepId);
      return;
    }
    if (currentIndex > 0) {
      const prev = flatSteps[currentIndex - 1];
      goToStep(prev.sectionId, prev.stepId);
    } else {
      // Go back to intro
      router.push(pathname, { scroll: false });
    }
  }, [isComplete, currentIndex, flatSteps, goToStep, router, pathname, totalSteps]);

  const isFirstStep = isIntro;
  const isLastStep = currentIndex === totalSteps - 1;

  // Get section completion info
  const sectionProgress = useMemo(() => {
    return walkthrough.sections.map((section) => {
      const sectionSteps = flatSteps.filter(
        (s) => s.sectionId === section.id
      );
      const firstStep = sectionSteps[0];
      const firstIndex = flatSteps.indexOf(firstStep);
      const isActive = current?.sectionId === section.id;
      const isCompleted = !isIntro && currentIndex >= firstIndex + sectionSteps.length;
      const isCurrent = isActive;

      return {
        ...section,
        stepCount: sectionSteps.length,
        isActive,
        isCompleted,
        isCurrent,
        firstStepId: firstStep?.stepId,
      };
    });
  }, [walkthrough.sections, flatSteps, current, currentIndex, isIntro]);

  // Current step number within its section
  const stepInSection = useMemo(() => {
    if (!current) return 0;
    const sectionSteps = flatSteps.filter(
      (s) => s.sectionId === current.sectionId
    );
    return sectionSteps.findIndex((s) => s.stepId === current.stepId) + 1;
  }, [current, flatSteps]);

  const stepsInCurrentSection = useMemo(() => {
    if (!current) return 0;
    return flatSteps.filter((s) => s.sectionId === current.sectionId).length;
  }, [current, flatSteps]);

  return {
    current,
    currentIndex,
    totalSteps,
    isIntro,
    isComplete,
    isFirstStep,
    isLastStep,
    completionPercentage,
    sectionProgress,
    stepInSection,
    stepsInCurrentSection,
    goToStep,
    goToNext,
    goToPrevious,
    startWalkthrough,
    flatSteps,
  };
}
