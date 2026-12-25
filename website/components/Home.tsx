"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { checkUrl, requestBody } from "@/lib/checkUrl";
import { asset, ENGINES, face, PEOPLE } from "@/lib/site";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/* ------------------------------------------------------------------ Hero */

/** The sentence is the layout: the word between "One notice." and "Many
    engines." is the six engines themselves, lit one after the next. */
export function HomeHero() {
  return (
    <header className="hero field-paper">
      <div className="hero-body">
        <h1 className="sentence">
          <span className="row row-a">
            <span className="mask">
              <span className="rise" style={at(0)}>
                One notice.
              </span>
            </span>
            <span className="strip" aria-hidden="true">
              {ENGINES.map((engine, index) => (
                <span className="cell" key={engine.name} style={at(index)}>
                  <b>{engine.name}</b>
                </span>
              ))}
            </span>
          </span>{" "}
          <span className="row row-b">
            <span className="mask">
              <span className="rise" style={at(1)}>
                Many engines.
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-side">
          <p className="hero-lede arrive" style={at(0)}>
            <strong>kliz tells Bing, Yandex, Naver, Seznam, Yep and Google</strong> about your new and updated pages the
            moment you publish. Open source, for the command line, GitHub Actions and Python.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary arrive" style={at(1)} href="/use/">
              Get started
              <Icon name="arrow" />
            </Link>
            <div className="cmd arrive" style={at(2)}>
              <code>pipx install kliz</code>
              <CopyButton text="pipx install kliz" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- Stages */

type Line = { text: string; kind?: "ok" | "out" | "in"; stage: number };

const LINES: Line[] = [
  { stage: 0, kind: "in", text: "git push origin main" },
  { stage: 0, kind: "ok", text: "deployed to production in 41s" },
  { stage: 1, kind: "in", text: "kliz notify --sitemap https://example.com/sitemap.xml --since 2026-10-30" },
  { stage: 1, text: "sitemap read: 214 pages, 4 changed since 2026-10-30" },
  { stage: 2, kind: "ok", text: "https://example.com/pricing        valid" },
  { stage: 2, kind: "ok", text: "https://example.com/blog/new-post  valid" },
  { stage: 2, kind: "ok", text: "https://example.com/docs/install   valid" },
  { stage: 2, kind: "out", text: "ftp://example.com/old             rejected: http or https only" },
  { stage: 3, kind: "ok", text: "IndexNow  HTTP 202  Bing Yandex Naver Seznam Yep" },
  { stage: 3, kind: "ok", text: "Search Console  sitemap resubmitted  Google" },
  { stage: 3, text: "exit 1: one address failed, three were sent" },
];

const STAGES = [
  { name: "Publish", title: "You publish.", text: "Your deploy finishes. The Action, a cron job or one line of Python calls kliz." },
  {
    name: "Read",
    title: "It reads the sitemap.",
    text: "Sitemaps, indexes and .gz files, from a URL or your build folder. With --since, only pages that moved go out.",
  },
  {
    name: "Check",
    title: "It checks each address.",
    text: "Every URL is validated and normalized first. A bad one gets its own failed result and the rest still go.",
  },
  {
    name: "Tell",
    title: "Six engines are told.",
    text: "One IndexNow request reaches five engines. Search Console covers Google. The exit code tells your pipeline.",
  },
];

/** A real range input drives both halves: the clause on the left, the run on the right. */
export function Stages() {
  const [stage, setStage] = useState(0);
  const current = STAGES[stage];

  return (
    <section className="stages field-paper" id="how" aria-labelledby="stage-title">
      <div className="stages-copy" data-reveal>
        <h2 className="title swap" id="stage-title" key={`t${stage}`}>
          {current.title}
        </h2>
        <p className="swap" key={`p${stage}`}>
          {current.text}
        </p>
      </div>

      <div className="stages-proof">
        <div className="term" data-ui role="img" aria-label={`A kliz run in a terminal, at the ${current.name} stage`}>
          {LINES.map((line) => (
            <code
              key={line.text}
              className={`term-line ${line.kind ?? ""}`.trim()}
              data-off={line.stage > stage ? "" : undefined}
            >
              {line.kind === "in" && <b>$ </b>}
              {line.text}
            </code>
          ))}
        </div>
      </div>

      <div className="stages-control">
        <div className="range">
          <span className="range-track" aria-hidden="true">
            <i style={{ transform: `scaleX(${stage / (STAGES.length - 1)})` }} />
          </span>
          <input
            type="range"
            min={0}
            max={STAGES.length - 1}
            step={1}
            value={stage}
            onChange={(event) => setStage(Number(event.target.value))}
            aria-label="Stage of a kliz run"
            aria-valuetext={`${current.name}: ${current.title}`}
          />
        </div>
        <div className="stage-names">
          {STAGES.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={index === stage} onClick={() => setStage(index)}>
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Relay */

export function Relay() {
  return (
    <section className="section relay field-ink" aria-labelledby="relay-title">
      <div className="head" data-reveal>
        <h2 className="title" id="relay-title">
          Passed on, tower to tower.
        </h2>
        <p className="state">
          Each Chappe tower repeated the last, and a message crossed France in hours. kliz does that for your pages.
        </p>
      </div>
      <figure className="relay-pic shutter" data-shutter>
        <img
          src={asset("/media/semaphore-line.webp")}
          alt="An engraving of a Chappe semaphore tower above a harbour town, its signal arms raised, with the next tower on the far hill."
          width={1600}
          height={1357}
          loading="lazy"
        />
      </figure>
      <p className="caption">A Napoleonic semaphore line, drawn by Keith Thomas.</p>
    </section>
  );
}

/* -------------------------------------------------------------- Features */

export function Features() {
  return (
    <section className="section features field-green" aria-labelledby="features-title">
      <div className="head" data-reveal>
        <h2 className="title" id="features-title">
          Precise. Light. Dependable.
        </h2>
        <p>Everything a deploy step needs and nothing it does not: one command, a clear result, no surprises.</p>
      </div>
      <p className="state" data-reveal>
        It reads your sitemap <code className="slot">sitemap.xml.gz</code> and sends only pages that moved{" "}
        <code className="slot">--since 2026-10-30</code>. A bad address <code className="slot bad">/b#top</code> fails
        alone, and your key <code className="slot">&lt;key&gt;.txt</code> never reaches the logs.
      </p>

      <div className="features-foot">
        <dl className="codes" data-reveal>
          <div>
            <dt>0</dt>
            <dd>Sent, or nothing had changed.</dd>
          </div>
          <div>
            <dt>1</dt>
            <dd>A notification failed. The rest went out.</dd>
          </div>
          <div>
            <dt>2</dt>
            <dd>The configuration is invalid. Nothing was sent.</dd>
          </div>
        </dl>
        <div className="features-side" data-reveal>
          <p>
            Seven small dependencies, so it fits any CI. Opt-in retries honour Retry-After, back off with jitter and stop
            inside your time budget.
          </p>
          <Link className="link" href="/use/">
            Run it your way
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Try */

const EXAMPLES = ["https://example.com/pricing#plans", "example.com/blog", "https://user:pw@example.com/"];

/** The heading's partner is an input: type an address and see what kliz would send. */
export function TryIt() {
  const [value, setValue] = useState("https://example.com/pricing#plans");
  const result = useMemo(() => checkUrl(value), [value]);
  const ok = "normalized" in result ? result : null;

  return (
    <section className="section try field-paper" aria-labelledby="try-title">
      <div className="head" data-reveal>
        <h2 className="title" id="try-title">
          Try an address.
        </h2>
        <p>Type any page. kliz checks it exactly as it would before a real send, and shows the request it would make.</p>
      </div>
      <label className="try-field" data-ui>
        <span className="sr-only">Address to check</span>
        <input
          type="text"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://your-site.com/page"
          aria-describedby="try-verdict"
        />
      </label>

      <div className="try-result">
        <div className="verdict">
          <div id="try-verdict" aria-live="polite">
            {!ok ? (
              <>
                <p className="verdict-head">
                  <i className="dot bad" aria-hidden="true" />
                  Rejected before sending
                </p>
                <p>kliz says: {result.error}. Only this address fails; the rest of a batch still goes out.</p>
              </>
            ) : (
              <>
                <p className="verdict-head">
                  <i className="dot ok" aria-hidden="true" />
                  Ready to send
                </p>
                <dl>
                  <div>
                    <dt>Sent as</dt>
                    <dd>{ok.normalized}</dd>
                  </div>
                  {ok.hadFragment && (
                    <div>
                      <dt>Changed</dt>
                      <dd>The #fragment was dropped. Engines index the page, not the anchor.</dd>
                    </div>
                  )}
                  <div>
                    <dt>Key file kliz expects</dt>
                    <dd>{ok.origin}/your-indexnow-key.txt</dd>
                  </div>
                </dl>
              </>
            )}
          </div>
          <div className="examples">
            {EXAMPLES.map((example) => (
              <button key={example} type="button" onClick={() => setValue(example)}>
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="code" data-ui>
          <pre>
            <code>
              {ok
                ? `POST https://api.indexnow.org/indexnow\n\n${requestBody(ok)}`
                : `# nothing is sent for this address\nkliz notify "${value.trim()}"\n# ${result.error}`}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Engines */

export function EngineTable() {
  return (
    <section className="section engines field-amber" aria-labelledby="engines-title">
      <div className="head" data-reveal>
        <h2 className="title" id="engines-title">
          Six engines, two routes.
        </h2>
        <p>One IndexNow request reaches five search engines at once. Google is reached through Search Console.</p>
      </div>
      <div className="engines-body">
        <figure className="engines-pic">
          <div className="shutter" data-shutter>
            <img
              src={asset("/media/chappe-telegraph-model.webp")}
              alt="A brass and marble model of a Chappe optical telegraph mast with its two signal arms raised."
              width={900}
              height={900}
              loading="lazy"
            />
          </div>
          <figcaption className="caption">Chappe telegraph model, Musée des Arts et Métiers, Paris.</figcaption>
        </figure>

        <div className="engines-table">
          <ul className="rows" data-reveal>
            {ENGINES.map((engine) => (
              <li key={engine.name}>
                <strong>{engine.name}</strong>
                <span className="via">{engine.via}</span>
                <p>{engine.note}</p>
              </li>
            ))}
          </ul>
          <p className="honest" data-reveal>
            A notification asks an engine to crawl. It never promises indexing, so keep your sitemap accurate and its
            dates honest.
          </p>
          <p className="engines-more">
            <Link className="link" href="/engines/">
              How each engine is reached
              <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- About */

export function About() {
  const [first, ...rest] = PEOPLE;
  return (
    <section className="section field-paper" aria-labelledby="about-title">
      <div className="head" data-reveal>
        <h2 className="title" id="about-title">
          Kept running by people.
        </h2>
        <p>Every fix and feature came from someone who needed it. Their names are on the work.</p>
      </div>
      <div className="about">
        <ul className="about-facts">
          <li>Open source, MIT</li>
          <li>Python 3.10 and newer</li>
          <li>{PEOPLE.length} contributors so far</li>
        </ul>
        <div className="about-text" data-reveal>
          <p className="state">
            <img className="dropcap" src={face(first.login)} alt="" width={160} height={160} loading="lazy" />
            <a href={`https://github.com/${first.login}`}>{first.login}</a> started kliz and maintains it. Since then{" "}
            {rest.length} more people have shipped sitemaps, Search Console, the GitHub Action, safer timeouts, Windows
            batch files and this site.
          </p>
          <p className="state">Each one is thanked by name, with what they carried. There is room for the next.</p>
          <ul className="faces" aria-label={`${PEOPLE.length} contributors`}>
            {PEOPLE.map((person) => (
              <li key={person.login}>
                <a href={`https://github.com/${person.login}`} aria-label={person.login}>
                  <img className="face" src={face(person.login)} alt="" width={64} height={64} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
          <p className="about-actions">
            <Link className="btn btn-primary" href="/community/">
              Meet the contributors
              <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
