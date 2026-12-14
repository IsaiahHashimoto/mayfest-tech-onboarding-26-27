import { core, labs, grading, budget, duration } from "../../../pace";
import Link from "next/link";
import { notFound } from "next/navigation";
import pages from "../../../course.json";
import { examples } from "../../../workshop-examples";
import CardLab from "../../../CardLab";
import Controls from "../../../Controls";
const url = (p: (typeof pages)[number]) =>
  "/instructions/" + p.group + "/" + p.id;
const group = (s: string) =>
  s === "getting-started"
    ? "Getting Started"
    : s === "design-tools"
      ? "Design and developer tools"
      : s === "mobile-workshop"
        ? "Mobile app workshop"
        : "Project Instructions";
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
function Inline({ s }: { s: string }) {
  return (
    <>
      {s.split(/(`[^`]+`|https?:\/\/[^\s]+[^\s.])/g).map((t, i) =>
        t.startsWith("`") ? (
          <code key={i}>{t.slice(1, -1)}</code>
        ) : t.startsWith("https://") ? (
          <a key={i} href={t}>
            {t}
          </a>
        ) : (
          t
        ),
      )}
    </>
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ group: string; lesson: string }>;
}) {
  const route = await params;
  const i = pages.findIndex(
    (p) => p.id === route.lesson && p.group === route.group,
  );
  if (i < 0) notFound();
  const p = pages[i];
  const track = p.optional ? labs : core;
  const index = track.indexOf(p);
  const previous = track[index - 1];
  const next = track[index + 1];
  const cutoff = p.extraFrom ?? p.sections.length;
  return (
    <>
      <a className="skip" href="#lesson">
        Skip to lesson
      </a>
      <header>
        <Link className="brand" href={url(pages[0])}>
          Mayfest Learning App
        </Link>
        <nav>
          <Link href={url(pages[0])}>Instructions</Link>
          <Link
            href={url(
              pages.find((page) => page.group === "project-instructions")!,
            )}
          >
            Project Instructions
          </Link>
          <Link href="/autograder">Autograder</Link>
          <Link href="/demo">Project demo ↗</Link>
        </nav>
        <Controls />
      </header>
      <div className="shell">
        <aside>
          {[
            "getting-started",
            "design-tools",
            "mobile-workshop",
            "project-instructions",
          ].map((g) => (
            <details key={g} open>
              <summary>{group(g)}</summary>
              {core
                .filter((x) => x.group === g)
                .map((x) => (
                  <Link
                    aria-current={x.id === p.id ? "page" : undefined}
                    key={x.id}
                    href={url(x)}
                  >
                    {x.label}<small>{duration(x.minutes)}</small>
                  </Link>
                ))}
            </details>
          ))}
          <Link href="/autograder">Autograder<small>{duration(grading)}</small></Link>
          <details open={p.optional}>
            <summary>Optional labs</summary>
            {labs.map(x => (
              <Link key={x.id} href={url(x)} aria-current={x.id === p.id ? "page" : undefined}>
                {x.label}<small>{duration(x.minutes)}</small>
              </Link>
            ))}
          </details>
        </aside>
        <main id="lesson" tabIndex={-1}>
          <Link className="mobile-grader" href="/autograder">
            Open autograder →
          </Link>
          <div className="crumb">
            {p.optional ? "Optional lab" : "Core"} {index + 1} of {track.length + (p.optional ? 0 : 1)} · About {duration(p.minutes)}
          </div>
          <h1>{p.title}</h1>
          <p className="lead">{p.desc}</p>
          {p.id === "introduction" && (
            <section className="plan">
              <h2>Plan for {budget}</h2>
              <p>These estimates assume one introductory programming course. They include coding, debugging and grading. Downloads and waiting for a reviewer can take longer.</p>
              <details>
                <summary>See time estimates for all {core.length + 1} core pages</summary>
                {core.map(x => <Link key={x.id} href={url(x)}>{x.label}<span>{duration(x.minutes)}</span></Link>)}
                <Link href="/autograder">Autograder<span>{duration(grading)}</span></Link>
              </details>
            </section>
          )}
          {p.optional && <p>Outside the {budget} of core work. <Link href={url(core[0])}>Return to the course plan</Link></p>}
          {[false, true].map(extra => {
            if (extra && cutoff === p.sections.length) return null;
            const sections = extra ? p.sections.slice(cutoff) : p.sections.slice(0, cutoff);
            const content = sections.map(([h, first, ...rest]) => (
            <section id={slug(h)} key={h}>
              <h2>{h}</h2>
              <p>
                <Inline s={first} />
              </p>
              {rest.length > 0 && (
                <ol>
                  {rest.map((t) => (
                    <li key={t}>
                      <Inline s={t} />
                    </li>
                  ))}
                </ol>
              )}
              {p.id === "coding-assistants" &&
                h === "Set up your student copy" && (
                  <p>
                    <a download="AGENTS.md" href="/workshop/AGENTS.md">
                      Download AGENTS.md
                    </a>{" "}
                    ·{" "}
                    <a download="CLAUDE.md" href="/workshop/CLAUDE.md">
                      Download CLAUDE.md
                    </a>
                  </p>
                )}
              {p.id === "introduction" && h === p.sections[0][0] && (
                <p><Link href="/demo" target="_blank" rel="noopener">Open the project demo in a new tab ↗</Link></p>
              )}
              {p.id === "development-environment" && h === "Try the phone app" && (
                <p><Link href="/instructions/mobile-workshop/xcode">Open the Xcode and Simulator lesson →</Link></p>
              )}
              {examples[p.id]?.[h] && (
                <pre className="example">
                  <code>{examples[p.id][h]}</code>
                </pre>
              )}
              {p.id === "css" && h === "Read the box model" && <CardLab />}
            </section>
            ));
            return extra ? (
              <details key="extra" className="extras">
                <summary>{p.id === "step-5" ? "Optional Supabase lab · 1–2 hr" : "Optional Cloudflare preview and festival features · 2–4 hr"}</summary>
                {content}
              </details>
            ) : <div key="main">{content}</div>;
          })}
          <footer>
            {previous && <Link href={url(previous)}>← {previous.label}</Link>}
            {next ? <Link href={url(next)}>{next.label} →</Link> :
              <Link href="/autograder">Autograder →</Link>}
          </footer>
        </main>
        <aside className="toc">
          <strong>On this page</strong>
          {p.sections.slice(0, cutoff).map(([h]) => (
            <a key={h} href={"#" + slug(h)}>
              {h}
            </a>
          ))}
        </aside>
      </div>
    </>
  );
}
