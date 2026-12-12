import Link from "next/link";
import type schedule from "../../schedule.json";

type Show = (typeof schedule)[number];

export default function SetList({ shows }: { shows: readonly Show[] }) {
  if (!shows.length) {
    return (
      <p role="status">
        No sets on this stage. <Link href="/demo">See all stages</Link>
      </p>
    );
  }
  return (
    <ul aria-label="Festival sets" className="space-y-4">
      {shows.map((show) => (
        <li key={show.id}>
          <Link href={"/event/" + show.id}>{show.artist}</Link> · {show.time} · {show.stage}
        </li>
      ))}
    </ul>
  );
}
