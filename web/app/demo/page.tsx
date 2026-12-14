import Link from "next/link";
import SetList from "./SetList";
import shows from "../../schedule.json";
import { filterByStage } from "../../lib/schedule.cjs";

export default async function Schedule({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string | string[] }>;
}) {
  const stage = [(await searchParams).stage].flat()[0] ?? "";
  const visible = filterByStage(shows, stage);
  const stages = Array.from(new Set(shows.map((s) => s.stage)));
  return (
    <main className="demo">
      <Link href="/instructions/project-instructions/step-2">
        ← Back to the mobile exercise
      </Link>
      <h1>Festival schedule</h1>
      <p>Allow about 5 minutes, included in the introduction. Find a set by stage, then select an artist for details.</p>
      <form action="/demo">
        <label htmlFor="stage">Stage</label>
        <select
          id="stage"
          name="stage"
          defaultValue={
            stages.find(
              (s) => s.toLowerCase() === stage.trim().toLowerCase(),
            ) ?? (stage.trim() ? stage : "")
          }
        >
          <option value="">All stages</option>
          {stages.map((s) => (
            <option key={s}>{s}</option>
          ))}
          {stage.trim() &&
            !stages.some(
              (s) => s.toLowerCase() === stage.trim().toLowerCase(),
            ) && <option>{stage}</option>}
        </select>
        <button>Show sets</button>
      </form>
      <SetList shows={visible} />
    </main>
  );
}
