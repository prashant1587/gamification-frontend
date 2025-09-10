
// ─────────────────────────────────────────────────────────────────────────────
// File: frontend/src/components/challenges/RevenueFields.tsx
// ─────────────────────────────────────────────────────────────────────────────
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import MilestoneEditor from "./milestone-editor";

export default function RevenueFields({ value, onChange }: { value: any; onChange: (v: any) => void }) {
  const v = value || {};
  const u = (k: string, val: any) => onChange({ ...v, [k]: val });

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <Label>Measurement</Label>
        <Select value={v.measurement ?? "closed_revenue"} onValueChange={(val) => u("measurement", val)}>
          <SelectTrigger><SelectValue placeholder="Select measurement" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="closed_revenue">Closed Revenue</SelectItem>
            <SelectItem value="net_new_arr">Net-New ARR</SelectItem>
            <SelectItem value="gmv">GMV</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Currency (ISO)</Label>
        <Input value={v.currency ?? "USD"} onChange={(e) => u("currency", e.target.value.toUpperCase())} />
      </div>
      <div>
        <Label>Points per 1k</Label>
        <Input type="number" value={v.points_per_1k ?? 10} onChange={(e) => u("points_per_1k", Number(e.target.value))} />
      </div>

      <div className="md:col-span-2"><Separator /></div>
      <div className="md:col-span-2">
        <Label className="mb-1 block">Milestone Bonuses (% of Target)</Label>
        <MilestoneEditor value={v.milestone_bonuses ?? []} onChange={(rows) => u("milestone_bonuses", rows)} />
      </div>

      <div>
        <Label>Overachievement % Bonus</Label>
        <Input type="number" value={v.overachievement_percent_bonus ?? 20} onChange={(e) => u("overachievement_percent_bonus", Number(e.target.value))} />
      </div>

      <div className="md:col-span-2"><Separator /></div>

      <div>
        <Label>Bronze Min %</Label>
        <Input type="number" value={v.bronze_min_percent ?? 50} onChange={(e) => u("bronze_min_percent", Number(e.target.value))} />
      </div>
      <div>
        <Label>Silver Min %</Label>
        <Input type="number" value={v.silver_min_percent ?? 75} onChange={(e) => u("silver_min_percent", Number(e.target.value))} />
      </div>
      <div>
        <Label>Gold Min %</Label>
        <Input type="number" value={v.gold_min_percent ?? 100} onChange={(e) => u("gold_min_percent", Number(e.target.value))} />
      </div>

      <div className="md:col-span-2 grid grid-cols-2 gap-3">
        <div>
          <Label>Prize (Bronze)</Label>
          <Input value={v.prizes?.bronze ?? "$100 Gift Card + Certificate"} onChange={(e) => u("prizes", { ...(v.prizes || {}), bronze: e.target.value })} />
        </div>
        <div>
          <Label>Prize (Silver)</Label>
          <Input value={v.prizes?.silver ?? "$250 Gift Card + Swag"} onChange={(e) => u("prizes", { ...(v.prizes || {}), silver: e.target.value })} />
        </div>
        <div>
          <Label>Prize (Gold)</Label>
          <Input value={v.prizes?.gold ?? "Co-marketing + $500 Gift Card"} onChange={(e) => u("prizes", { ...(v.prizes || {}), gold: e.target.value })} />
        </div>
        <div className="md:col-span-2">
          <Label>Overachievement Prize (Top-3)</Label>
          <Input value={v.prizes?.overachievement_prize ?? "Top-3 VIP Experience"} onChange={(e) => u("prizes", { ...(v.prizes || {}), overachievement_prize: e.target.value })} />
        </div>
      </div>

      <div className="md:col-span-2"><Separator /></div>

      <div className="md:col-span-2 grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <Label>Leaderboard Rank By</Label>
          <Select value={v.rank_by ?? "percent_of_target"} onValueChange={(val) => u("rank_by", val)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="percent_of_target">% of Target</SelectItem>
              <SelectItem value="absolute_revenue">Absolute Revenue</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Weekly Leaderboard</Label>
          <Switch checked={!!v.weekly_leaderboard} onCheckedChange={(c) => u("weekly_leaderboard", c)} />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Midpoint Callout</Label>
          <Switch checked={!!v.midpoint_callout} onCheckedChange={(c) => u("midpoint_callout", c)} />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm">Sprint Boosters</Label>
          <Switch checked={!!v.sprint_boosters} onCheckedChange={(c) => u("sprint_boosters", c)} />
        </div>
      </div>
    </div>
  );
}

