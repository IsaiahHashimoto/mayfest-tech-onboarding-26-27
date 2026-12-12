import Link from "next/link";
import { notFound } from "next/navigation";
import shows from "../../../schedule.json";
export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const show = shows.find((s) => s.id === id);
  if (!show) notFound();
  return (
    <>
      <Link href="/demo">All sets</Link>
      <h1>{show.artist}</h1>
      <p>
        {show.stage} · {show.time}
      </p>
    </>
  );
}
