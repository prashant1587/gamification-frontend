
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";

export default function MilestoneEditor({ value, onChange }: { value: Array<{ milestone: number; points: number }>; onChange: (v: Array<{ milestone: number; points: number }>) => void }) {
  const rows = value || [];
  const add = () => onChange([...rows, { milestone: 0, points: 0 }]);
  const remove = (i: number) => onChange(rows.filter((_, idx) => idx !== i));
  const setMilestone = (i: number, v: number) => onChange(rows.map((r, idx) => idx === i ? { ...r, milestone: v } : r));
  const setPoints = (i: number, v: number) => onChange(rows.map((r, idx) => idx === i ? { ...r, points: v } : r));

  return (
    <div className="space-y-3">
      {rows.map((r, i) => (
        <div key={i} className="rounded-xl border p-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-5 md:items-end">
            <div className="md:col-span-2">
              <Label>Milestone (% of Target)</Label>
              <Input type="number" value={r.milestone} min={0} max={200} onChange={(e) => setMilestone(i, Number(e.target.value))} />
            </div>
            <div className="md:col-span-2">
              <Label>Bonus Points</Label>
              <Input type="number" value={r.points} min={0} onChange={(e) => setPoints(i, Number(e.target.value))} />
            </div>
            <div className="flex md:justify-end">
              <Button variant="outline" onClick={() => remove(i)}>Remove</Button>
            </div>
          </div>
        </div>
      ))}
      <Separator />
      <Button onClick={add}>Add Milestone</Button>
    </div>
  );
}
