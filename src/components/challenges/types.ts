// PRM Challenge Creator (Unified UI) — React/TS using your UI kit
// Folder: frontend/src/components/challenges/
// This version uses your existing components from frontend/src/components/ui/*
// Adjust import paths if you have an alias (e.g., @/components/ui/*).

// ─────────────────────────────────────────────────────────────────────────────
// File: frontend/src/components/challenges/types.ts
// ─────────────────────────────────────────────────────────────────────────────
export type DateISO = string; // YYYY-MM-DD

export type GoalType = "training" | "revenue";

export type TrainingChallenge = {
  type: "training";
  name: string;
  starts_on: DateISO;
  ends_on: DateISO;
  scoring: {
    module_points: number;
    monthly_mandatory_bonus: number;
    early_completion_percent_bonus: number;
    advanced_module_points: number;
  };
  rewards: {
    bronze_threshold: number;
    silver_threshold: number;
    gold_threshold: number;
    prizes: { bronze: string; silver: string; gold: string };
  };
  comms: {
    show_leaderboard: boolean;
    weekly_updates: boolean;
    enable_minichallenges: boolean;
  };
};

export type RevenueChallenge = {
  type: "revenue";
  name: string;
  starts_on: DateISO;
  ends_on: DateISO;
  measurement: "closed_revenue" | "net_new_arr" | "gmv";
  currency: string; // ISO code
  scoring: {
    points_per_1k: number;
    milestone_bonuses: Array<{ milestone: number; points: number }>;
    overachievement_percent_bonus: number;
  };
  rewards: {
    bronze_min_percent: number;
    silver_min_percent: number;
    gold_min_percent: number;
    prizes: { bronze: string; silver: string; gold: string; overachievement_prize: string };
  };
  comms: {
    rank_by: "percent_of_target" | "absolute_revenue";
    weekly_leaderboard: boolean;
    midpoint_callout: boolean;
    sprint_boosters: boolean;
  };
};

export type ChallengePayload = TrainingChallenge | RevenueChallenge;

export const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
export const todayISO = (): DateISO => new Date().toISOString().slice(0, 10);
export const plusMonthsISO = (months: number): DateISO => { const d = new Date(); d.setMonth(d.getMonth() + months); return d.toISOString().slice(0, 10); };
