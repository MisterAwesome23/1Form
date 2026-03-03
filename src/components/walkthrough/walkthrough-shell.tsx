"use client";

import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Circle,
  CircleDot,
  Menu,
  X,
  FileText,
  AlertCircle,
  Lightbulb,
  Info,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useWalkthrough } from "@/hooks/use-walkthrough";
import type { FormMeta } from "@/types/form";
import type {
  FormWalkthrough,
  WalkthroughStep,
  Tip,
  CommonMistake,
  FieldExample,
  FieldOption,
} from "@/types/walkthrough";

function WalkthroughContent({
  meta,
  walkthrough,
}: {
  meta: FormMeta;
  walkthrough: FormWalkthrough;
}) {
  const {
    current,
    currentIndex,
    totalSteps,
    isIntro,
    isComplete,
    completionPercentage,
    sectionProgress,
    stepInSection,
    stepsInCurrentSection,
    goToStep,
    goToNext,
    goToPrevious,
    startWalkthrough,
  } = useWalkthrough(walkthrough);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  const handleNext = useCallback(() => {
    setDirection(1);
    goToNext();
  }, [goToNext]);

  const handlePrevious = useCallback(() => {
    setDirection(-1);
    goToPrevious();
  }, [goToPrevious]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        handlePrevious();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrevious]);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      {/* Progress Bar */}
      <div className="sticky top-16 z-40 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-3">
          <Link
            href={`/forms/${meta.slug}`}
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{meta.title}</span>
          </Link>
          <div className="flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-foreground"
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
          <span className="text-xs text-muted-foreground">
            {completionPercentage}%
          </span>

          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
            aria-label="Toggle sections"
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1">
        {/* Section Sidebar */}
        <aside
          className={cn(
            "w-72 shrink-0 border-r border-border/40 bg-muted/20",
            "hidden md:block",
            sidebarOpen && "fixed inset-0 top-[7.5rem] z-30 block w-full bg-background md:static md:w-72"
          )}
        >
          <nav className="p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Sections
            </p>
            <div className="space-y-1">
              {sectionProgress.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    if (section.firstStepId) {
                      goToStep(section.id, section.firstStepId);
                      setSidebarOpen(false);
                    }
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                    section.isCurrent
                      ? "bg-foreground/5 font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {section.isCompleted ? (
                    <CheckCircle className="h-4 w-4 shrink-0 text-success" />
                  ) : section.isCurrent ? (
                    <CircleDot className="h-4 w-4 shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0" />
                  )}
                  <span className="truncate">{section.title}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {section.stepCount}
                  </span>
                </button>
              ))}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 px-6 py-8 md:px-12">
          <AnimatePresence mode="wait" initial={false}>
            {isIntro ? (
              <motion.div
                key="intro"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-2xl"
              >
                <IntroScreen
                  walkthrough={walkthrough}
                  onStart={startWalkthrough}
                />
              </motion.div>
            ) : isComplete ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-2xl"
              >
                <CompleteScreen
                  walkthrough={walkthrough}
                  slug={meta.slug}
                />
              </motion.div>
            ) : current ? (
              <motion.div
                key={`${current.sectionId}-${current.stepId}`}
                initial={{ opacity: 0, x: direction > 0 ? 30 : -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -30 : 30 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-2xl"
              >
                {/* Breadcrumb context */}
                <div className="mb-6 text-sm text-muted-foreground">
                  {current.sectionTitle} &middot; Step {stepInSection} of{" "}
                  {stepsInCurrentSection}
                </div>

                <StepView step={current.step} />
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {!isIntro && (
            <div className="mx-auto mt-12 flex max-w-2xl items-center justify-between">
              <button
                onClick={handlePrevious}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium",
                  "transition-colors hover:bg-accent"
                )}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              {!isComplete && (
                <button
                  onClick={handleNext}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background",
                    "transition-all hover:opacity-90"
                  )}
                >
                  {currentIndex === totalSteps - 1 ? "Complete" : "Next"}
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {/* Keyboard hint */}
          <div className="mx-auto mt-4 max-w-2xl text-center">
            <p className="text-xs text-muted-foreground/60">
              Use <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] font-mono">←</kbd>{" "}
              <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] font-mono">→</kbd>{" "}
              arrow keys to navigate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WalkthroughShell({
  meta,
  walkthrough,
}: {
  meta: FormMeta;
  walkthrough: FormWalkthrough;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="text-sm text-muted-foreground">Loading walkthrough...</div>
        </div>
      }
    >
      <WalkthroughContent meta={meta} walkthrough={walkthrough} />
    </Suspense>
  );
}

/* ---- Sub-components ---- */

function IntroScreen({
  walkthrough,
  onStart,
}: {
  walkthrough: FormWalkthrough;
  onStart: () => void;
}) {
  const { introduction } = walkthrough;
  return (
    <div>
      <h1 className="text-2xl font-bold">{introduction.heading}</h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        {introduction.body}
      </p>

      {introduction.prerequisites.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Prerequisites
          </h2>
          <ul className="mt-3 space-y-2">
            {introduction.prerequisites.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
              >
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {introduction.documentsNeeded.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Documents Needed
          </h2>
          <ul className="mt-3 space-y-2">
            {introduction.documentsNeeded.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
              >
                <FileText className="mt-0.5 h-4 w-4 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onStart}
        className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-8 text-sm font-medium text-background transition-all hover:opacity-90"
      >
        Begin Walkthrough
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function CompleteScreen({
  walkthrough,
  slug,
}: {
  walkthrough: FormWalkthrough;
  slug: string;
}) {
  const { completion } = walkthrough;
  return (
    <div>
      <div className="flex items-center gap-3">
        <CheckCircle className="h-8 w-8 text-success" />
        <h1 className="text-2xl font-bold">{completion.heading}</h1>
      </div>
      <p className="mt-4 leading-7 text-muted-foreground">{completion.body}</p>

      {completion.nextSteps.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Next Steps
          </h2>
          <ol className="mt-3 space-y-2">
            {completion.nextSteps.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-xs font-medium">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      )}

      {completion.faqs && completion.faqs.length > 0 && (
        <div className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Common Questions
          </h2>
          <div className="mt-4 space-y-4">
            {completion.faqs.map((faq, i) => (
              <div key={i} className="rounded-lg border border-border/60 p-4">
                <p className="text-sm font-medium">{faq.question}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 flex gap-4">
        <Link
          href={`/forms/${slug}`}
          className="inline-flex h-10 items-center rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
        >
          Back to Overview
        </Link>
      </div>
    </div>
  );
}

function StepView({ step }: { step: WalkthroughStep }) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const fieldTypeLabels: Record<string, string> = {
    text: "Text field",
    date: "Date field",
    select: "Dropdown",
    radio: "Multiple choice",
    checkbox: "Checkbox",
    textarea: "Text area",
    "file-upload": "File upload",
    address: "Address",
    phone: "Phone number",
    ssn: "SSN",
    signature: "Signature",
    composite: "Multiple fields",
    info: "Information",
  };

  return (
    <div>
      {/* Field label */}
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-semibold">{step.fieldLabel}</h2>
        {step.required && (
          <span className="text-destructive text-sm" title="Required">
            *
          </span>
        )}
      </div>

      {/* Field type badge */}
      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-muted-foreground">
          {fieldTypeLabels[step.fieldType] || step.fieldType}
        </span>
        {step.condition && (
          <span className="rounded-md bg-warning/10 px-2 py-1 text-xs text-warning">
            Conditional
          </span>
        )}
      </div>

      {/* Explanation */}
      <p className="mt-4 leading-7 text-muted-foreground">
        {step.explanation}
      </p>

      {/* Condition */}
      {step.condition && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/5 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <p className="text-sm text-muted-foreground">{step.condition}</p>
        </div>
      )}

      {/* Detailed Guidance (expandable) */}
      {step.detailedGuidance && (
        <div className="mt-4">
          <button
            onClick={() => setDetailsOpen(!detailsOpen)}
            className="text-sm font-medium text-foreground hover:underline"
          >
            {detailsOpen ? "Hide" : "Show"} detailed guidance
          </button>
          <AnimatePresence>
            {detailsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                  {step.detailedGuidance}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Options (for select/radio) */}
      {step.options && step.options.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">Options:</p>
          <div className="space-y-2">
            {step.options.map((option) => (
              <OptionCard key={option.value} option={option} />
            ))}
          </div>
        </div>
      )}

      {/* Examples */}
      {step.examples && step.examples.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">Examples:</p>
          <div className="space-y-2">
            {step.examples.map((example, i) => (
              <ExampleCard key={i} example={example} />
            ))}
          </div>
        </div>
      )}

      {/* Common Mistakes */}
      {step.commonMistakes && step.commonMistakes.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">Common Mistakes:</p>
          <div className="space-y-3">
            {step.commonMistakes.map((mistake, i) => (
              <MistakeCard key={i} mistake={mistake} />
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      {step.tips && step.tips.length > 0 && (
        <div className="mt-6 space-y-3">
          {step.tips.map((tip, i) => (
            <TipCard key={i} tip={tip} />
          ))}
        </div>
      )}
    </div>
  );
}

function OptionCard({ option }: { option: FieldOption }) {
  return (
    <div className="rounded-lg border border-border/60 p-3">
      <p className="text-sm font-medium">{option.label}</p>
      {option.explanation && (
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {option.explanation}
        </p>
      )}
    </div>
  );
}

function ExampleCard({ example }: { example: FieldExample }) {
  return (
    <div className="flex items-start gap-3 rounded-lg bg-muted/50 px-4 py-3">
      <code className="rounded bg-foreground/5 px-2 py-0.5 text-sm font-mono font-medium">
        {example.value}
      </code>
      {example.context && (
        <span className="text-xs text-muted-foreground">{example.context}</span>
      )}
    </div>
  );
}

function MistakeCard({ mistake }: { mistake: CommonMistake }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start gap-2 text-left"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
        <span className="text-sm font-medium">{mistake.mistake}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-3 ml-6 space-y-2 text-sm">
              <p className="text-muted-foreground">
                <strong>Why it matters:</strong> {mistake.why}
              </p>
              <p className="text-success">
                <strong>Fix:</strong> {mistake.correction}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TipCard({ tip }: { tip: Tip }) {
  const styles = {
    info: {
      border: "border-info/20",
      bg: "bg-info/5",
      icon: <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-info" />,
    },
    warning: {
      border: "border-warning/20",
      bg: "bg-warning/5",
      icon: <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />,
    },
    success: {
      border: "border-success/20",
      bg: "bg-success/5",
      icon: <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />,
    },
  };

  const s = styles[tip.type];

  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-lg border p-4",
        s.border,
        s.bg
      )}
    >
      {s.icon}
      <p className="text-sm leading-6 text-muted-foreground">{tip.content}</p>
    </div>
  );
}
