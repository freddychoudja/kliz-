import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { Cta } from "@/components/HomeSections";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { type Tab, Tabs } from "@/components/Tabs";
import { GUIDE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Use it",
  description:
    "Install kliz, create an IndexNow key and notify every search engine in three commands. Then run it from the command line, a GitHub Action or Python.",
};

const STEPS = [
  {
    name: "Install it",
    text: "kliz needs Python 3.10 or newer. pipx keeps the command in its own environment.",
    code: "pipx install kliz",
  },
  {
    name: "Create a key",
    text: "IndexNow proves you own the site with a small key file. kliz writes it into your public folder.",
    code: "KEY=$(kliz indexnow keygen --write public/ --site https://example.com)",
  },
  {
    name: "Notify",
    text: "Deploy, then point kliz at your sitemap. Every page in it is sent.",
    code: `export KLIZ_INDEXNOW_API_KEY="$KEY"
export KLIZ_INDEXNOW_KEY_LOCATION="https://example.com/$KEY.txt"
kliz notify --sitemap https://example.com/sitemap.xml`,
  },
];

const WAYS: Tab[] = [
  {
    label: "Command line",
    fact: "One address, a list, standard input or a whole sitemap. Add --dry-run to see what would go out.",
    code: `kliz notify https://example.com/page
kliz notify --batch urls.txt
kliz notify --sitemap https://example.com/sitemap.xml
kliz notify --sitemap sitemap.xml.gz --since 2026-10-01
kliz notify --sitemap sitemap.xml --dry-run`,
  },
  {
    label: "GitHub Action",
    fact: "Runs after each successful production deployment on Vercel, Netlify, Cloudflare Pages and others.",
    code: `on:
  deployment_status:

jobs:
  index:
    if: github.event.deployment_status.state == 'success'
    runs-on: ubuntu-latest
    steps:
      - uses: freddychoudja/kliz-@v0.3.1
        with:
          sitemap: https://example.com/sitemap.xml
          indexnow-api-key: \${{ secrets.INDEXNOW_KEY }}
          gsc-site: https://example.com/`,
  },
  {
    label: "Python",
    fact: "A library with no framework attached. Results come back per provider, and one failure never stops the rest.",
    code: `from kliz import IndexNowProvider, Kliz, read_sitemap

indexer = Kliz(
    [IndexNowProvider(
        api_key="your-indexnow-key",
        key_location="https://example.com/your-indexnow-key.txt",
    )],
    max_attempts=3,
)

with indexer:
    indexer.notify_many(read_sitemap("https://example.com/sitemap.xml"))`,
  },
  {
    label: "Settings file",
    fact: "Command-line options win, then KLIZ_ variables, then the file. Keep secrets out of it.",
    code: `# kliz.toml
sitemap = "https://example.com/sitemap.xml"
indexnow-key-location = "https://example.com/your-key.txt"
gsc-site = "https://example.com/"
max-attempts = 3
timeout = 15`,
  },
];

export default function Use() {
  return (
    <>
      <PageHero
        title="Sending in two minutes."
        text="Three commands from nothing to every engine notified. Then let it run after every deploy."
      />
      <main id="main">
        <section className="section field-paper" aria-labelledby="steps-title">
          <h2 className="title" id="steps-title">
            Three commands.
          </h2>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.name} data-reveal>
                <div>
                  <h3>{step.name}</h3>
                  <p>{step.text}</p>
                </div>
                <div className="code" data-ui>
                  <pre>
                    <code>{step.code}</code>
                  </pre>
                  <CopyButton text={step.code} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section field-amber" aria-labelledby="run-title">
          <h2 className="title" id="run-title">
            Run it your way.
          </h2>
          <Tabs tabs={WAYS} label="Ways to run kliz" />
        </section>

        <Cta
          title={["Every option,", "in the guide."]}
          text="Commands, settings, Action inputs, exit codes and answers to common questions, on one page."
        >
          <a className="btn btn-primary" href={`${GUIDE}#reference`}>
            Open the reference
            <Icon name="arrow" />
          </a>
        </Cta>
      </main>
    </>
  );
}
