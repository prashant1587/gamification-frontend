
// ─────────────────────────────────────────────────────────────────────────────
// File: frontend/src/components/challenges/TrainingFields.tsx
// ─────────────────────────────────────────────────────────────────────────────
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";

export default function TrainingFields(props: {
  value: any;
  onChange: (v: any) => void;
}) {
  const v = props.value || {};
  const u = (k: string, val: any) => props.onChange({ ...v, [k]: val });

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="md:col-span-2 grid grid-cols-2 gap-3">
        <div>
          <Label>Points per Module</Label>
          <Input type="number" value={v.module_points ?? 100} onChange={(e) => u("module_points", Number(e.target.value))} />
        </div>
        <div>
          <Label>Monthly Mandatory Bonus</Label>
          <Input type="number" value={v.monthly_mandatory_bonus ?? 200} onChange={(e) => u("monthly_mandatory_bonus", Number(e.target.value))} />
        </div>
      </div>
      <div>
        <Label>Early Completion % Bonus</Label>
        <Input type="number" value={v.early_completion_percent_bonus ?? 10} onChange={(e) => u("early_completion_percent_bonus", Number(e.target.value))} />
      </div>
      <div>
        <Label>Advanced Module Points</Label>
        <Input type="number" value={v.advanced_module_points ?? 150} onChange={(e) => u("advanced_module_points", Number(e.target.value))} />
      </div>

      <div className="md:col-span-2"><Separator /></div>

      <div>
        <Label>Bronze Threshold (pts)</Label>
        <Input type="number" value={v.bronze_threshold ?? 1000} onChange={(e) => u("bronze_threshold", Number(e.target.value))} />
      </div>
      <div>
        <Label>Silver Threshold (pts)</Label>
        <Input type="number" value={v.silver_threshold ?? 1500} onChange={(e) => u("silver_threshold", Number(e.target.value))} />
      </div>
      <div>
        <Label>Gold Threshold (pts)</Label>
        <Input type="number" value={v.gold_threshold ?? 2000} onChange={(e) => u("gold_threshold", Number(e.target.value))} />
      </div>

      <div className="md:col-span-2 grid grid-cols-3 gap-3">
        <div>
          <Label>Prize (Bronze)</Label>
          <Input value={v.prizes?.bronze ?? "Swag Pack"} onChange={(e) => u("prizes", { ...(v.prizes || {}), bronze: e.target.value })} />
        </div>
        <div>
          <Label>Prize (Silver)</Label>
          <Input value={v.prizes?.silver ?? "$100 Gift Card"} onChange={(e) => u("prizes", { ...(v.prizes || {}), silver: e.target.value })} />
        </div>
        <div>
          <Label>Prize (Gold)</Label>
          <Input value={v.prizes?.gold ?? "Event Pass + Spotlight"} onChange={(e) => u("prizes", { ...(v.prizes || {}), gold: e.target.value })} />
        </div>
      </div>

      <div className="md:col-span-2"><Separator /></div>

      <div className="flex items-center justify-between md:col-span-2">
        <Label className="text-sm">Show Leaderboard</Label>
        <Switch checked={!!v.show_leaderboard} onCheckedChange={(c) => u("show_leaderboard", c)} />
      </div>
      <div className="flex items-center justify-between md:col-span-2">
        <Label className="text-sm">Weekly Updates</Label>
        <Switch checked={!!v.weekly_updates} onCheckedChange={(c) => u("weekly_updates", c)} />
      </div>
      <div className="flex items-center justify-between md:col-span-2">
        <Label className="text-sm">Enable Mini-Challenges</Label>
        <Switch checked={!!v.enable_minichallenges} onCheckedChange={(c) => u("enable_minichallenges", c)} />
      </div>
    </div>
  );
}
