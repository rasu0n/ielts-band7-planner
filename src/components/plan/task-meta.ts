"use client";

import {
  BookOpen,
  Brain,
  Ear,
  Flag,
  LucideIcon,
  MapPin,
  MessageSquare,
  PenLine,
  RefreshCw,
  Snowflake,
  Sparkles,
  Target,
  GraduationCap,
  Coffee,
  Plane,
} from "lucide-react";
import type { Skill, TaskType } from "@/lib/plan/types";

interface TaskMeta {
  icon: LucideIcon;
  label: string;
  color: string; // tailwind classes for icon chip
  ring: string;
}

export const TASK_META: Record<TaskType, TaskMeta> = {
  vocabulary: {
    icon: Brain,
    label: "Vocabulario",
    color: "bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300",
    ring: "ring-teal-500/20",
  },
  grammar: {
    icon: BookOpen,
    label: "Gramática",
    color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
    ring: "ring-indigo-500/20",
  },
  reading: {
    icon: BookOpen,
    label: "Reading",
    color: "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
    ring: "ring-sky-500/20",
  },
  listening: {
    icon: Ear,
    label: "Listening",
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300",
    ring: "ring-cyan-500/20",
  },
  speaking: {
    icon: MessageSquare,
    label: "Speaking",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
    ring: "ring-orange-500/20",
  },
  writing: {
    icon: PenLine,
    label: "Writing",
    color: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950/60 dark:text-fuchsia-300",
    ring: "ring-fuchsia-500/20",
  },
  culture: {
    icon: MapPin,
    label: "Canadá",
    color: "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300",
    ring: "ring-red-500/20",
  },
  review: {
    icon: RefreshCw,
    label: "Repaso",
    color: "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300",
    ring: "ring-slate-500/20",
  },
  test: {
    icon: Target,
    label: "Test",
    color: "bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
    ring: "ring-violet-500/20",
  },
  ielts: {
    icon: GraduationCap,
    label: "IELTS",
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    ring: "ring-emerald-500/20",
  },
  rest: {
    icon: Coffee,
    label: "Pausa",
    color: "bg-stone-100 text-stone-600 dark:bg-stone-800/60 dark:text-stone-300",
    ring: "ring-stone-500/20",
  },
};

export const SKILL_META: Record<Skill, LucideIcon> = {
  Reading: BookOpen,
  Listening: Ear,
  Speaking: MessageSquare,
  Writing: PenLine,
  Vocabulary: Brain,
  Grammar: BookOpen,
  Culture: MapPin,
  Mock: GraduationCap,
};

export const HOLIDAY_ICON: LucideIcon = Snowflake;
export const CANADA_ICON: LucideIcon = Flag;
export const PLANE_ICON: LucideIcon = Plane;
export const SPARKLE_ICON: LucideIcon = Sparkles;
