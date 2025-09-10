// ─────────────────────────────────────────────────────────────────────────────
// File: frontend/src/components/challenges/ChallengeCreator.tsx
// ─────────────────────────────────────────────────────────────────────────────
import { useMemo, useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { useToast } from "../ui/use-toast";

import RevenueFields from "./revenue-fields";
import TrainingFields from "./training-fields";
import { ChallengePayload, GoalType, RevenueChallenge, TrainingChallenge, clamp, plusMonthsISO, todayISO } from "./types";

export default function ChallengeCreator({ onSave }: { onSave?: (payload: ChallengePayload) => Promise<void> | void }) {
  const { toast } = useToast?.() || { toast: (x: any) => console.log(x) };

  const [goalType, setGoalType] = useState<GoalType>("training");
  const [name, setName] = useState("Training Mastery Sprint");
  const [startsOn, setStartsOn] = useState(todayISO());
  const [endsOn, setEndsOn] = useState(plusMonthsISO(3));

  // Deep objects for the two types
  const [training, setTraining] = useState<any>({
    module_points: 100,
    monthly_mandatory_bonus: 200,
    early_completion_percent_bonus: 10,
    advanced_module_points: 150,
    bronze_threshold: 1000,
    silver_threshold: 1500,
    gold_threshold: 2000,
    prizes: { bronze: "Swag Pack", silver: "$100 Gift Card", gold: "Event Pass + Spotlight" },
    show_leaderboard: true,
    weekly_updates: true,
    enable_minichallenges: true,
  });

  const [revenue, setRevenue] = useState<any>({
    measurement: "closed_revenue",
    currency: "USD",
    points_per_1k: 10,
    milestone_bonuses: [ { milestone: 25, points: 500 }, { milestone: 50, points: 1000 }, { milestone: 100, points: 2000 } ],
    overachievement_percent_bonus: 20,
    bronze_min_percent: 50,
    silver_min_percent: 75,
    gold_min_percent: 100,
    prizes: { bronze: "$100 Gift Card + Certificate", silver: "$250 Gift Card + Swag", gold: "Co-marketing + $500 Gift Card", overachievement_prize: "Top-3 VIP Experience" },
    rank_by: "percent_of_target",
    weekly_leaderboard: true,
    midpoint_callout: true,
    sprint_boosters: true,
  });

  const trainingPayload: TrainingChallenge = useMemo(() => ({
    type: "training",
    name: name.trim(),
    starts_on: startsOn,
    ends_on: endsOn,
    scoring: {
      module_points: clamp(training.module_points, 0, 5000),
      monthly_mandatory_bonus: clamp(training.monthly_mandatory_bonus, 0, 10000),
      early_completion_percent_bonus: clamp(training.early_completion_percent_bonus, 0, 100),
      advanced_module_points: clamp(training.advanced_module_points, 0, 5000),
    },
    rewards: {
      bronze_threshold: clamp(training.bronze_threshold, 0, 100000),
      silver_threshold: clamp(training.silver_threshold, 0, 100000),
      gold_threshold: clamp(training.gold_threshold, 0, 100000),
      prizes: training.prizes,
    },
    comms: {
      show_leaderboard: !!training.show_leaderboard,
      weekly_updates: !!training.weekly_updates,
      enable_minichallenges: !!training.enable_minichallenges,
    },
  }), [name, startsOn, endsOn, training]);

  const revenuePayload: RevenueChallenge = useMemo(() => ({
    type: "revenue",
    name: name.trim(),
    starts_on: startsOn,
    ends_on: endsOn,
    measurement: revenue.measurement,
    currency: (revenue.currency || "USD").toUpperCase(),
    scoring: {
      points_per_1k: clamp(revenue.points_per_1k, 0, 1000),
      milestone_bonuses: (revenue.milestone_bonuses || []).map((m: any) => ({ milestone: clamp(Number(m.milestone), 0, 200), points: clamp(Number(m.points), 0, 100000) })).sort((a: any, b: any) => a.milestone - b.milestone),
      overachievement_percent_bonus: clamp(revenue.overachievement_percent_bonus, 0, 100),
    },
    rewards: {
      bronze_min_percent: clamp(revenue.bronze_min_percent, 0, 100),
      silver_min_percent: clamp(revenue.silver_min_percent, 0, 100),
      gold_min_percent: clamp(revenue.gold_min_percent, 0, 200),
      prizes: revenue.prizes,
    },
    comms: {
      rank_by: revenue.rank_by || "percent_of_target",
      weekly_leaderboard: !!revenue.weekly_leaderboard,
      midpoint_callout: !!revenue.midpoint_callout,
      sprint_boosters: !!revenue.sprint_boosters,
    },
  }), [name, startsOn, endsOn, revenue]);

  const payload: ChallengePayload = goalType === "training" ? trainingPayload : revenuePayload;

  const save = async () => {
    try {
      if (onSave) await onSave(payload);
      toast({ title: "Challenge saved", description: `${payload.type} — ${payload.name}` });
    } catch (e: any) {
      toast({ title: "Save failed", description: e?.message || String(e) });
    }
  };

  return (
    <div className="p-6">
      <Card className="p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <Label>Goal Type</Label>
            <Tabs value={goalType} onValueChange={(v) => setGoalType(v as GoalType)} className="mt-2">
              <TabsList className="grid grid-cols-2">
                <TabsTrigger value="training">Training</TabsTrigger>
                <TabsTrigger value="revenue">Revenue</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Starts On</Label>
              <Input type="date" value={startsOn} onChange={(e) => setStartsOn(e.target.value)} />
            </div>
            <div>
              <Label>Ends On</Label>
              <Input type="date" value={endsOn} onChange={(e) => setEndsOn(e.target.value)} />
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {goalType === "training" ? (
          <TrainingFields value={training} onChange={setTraining} />
        ) : (
          <RevenueFields value={revenue} onChange={setRevenue} />
        )}

        <Separator className="my-4" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <Label>Payload Preview</Label>
            <pre className="mt-2 max-h-[420px] overflow-auto rounded-md bg-slate-900 p-3 text-xs text-emerald-200">{JSON.stringify(payload, null, 2)}</pre>
          </div>
          <div className="flex items-end justify-end">
            <Button size="lg" onClick={save}>Save Challenge</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
