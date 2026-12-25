import { GOOD_FIRST, REPO, ROADMAP } from "@/lib/site";
import { Icon } from "./Icon";

const WAYS = [
  {
    icon: "clock",
    name: "Fifteen minutes",
    text: "Try kliz on your own site and tell us what broke, or improve one sentence in the docs.",
    cta: ["Open an issue", `${REPO}/issues/new/choose`],
  },
  {
    icon: "moon",
    name: "An evening",
    text: "Pick a good first issue. Each one names the files involved and how to test the fix.",
    cta: ["Good first issues", GOOD_FIRST],
  },
  {
    icon: "search",
    name: "An engine you care about",
    text: "Add a provider. Validation, batching and HTTP are already handled for you.",
    cta: ["How providers work", `${REPO}#your-own-provider`],
  },
  {
    icon: "code",
    name: "A framework you use",
    text: "Write a recipe for Django, Flask, FastAPI, Hugo, Astro or MkDocs.",
    cta: ["See the integrations", `${REPO}#integrations`],
  },
  {
    icon: "translate",
    name: "A second language",
    text: "Keep the French README in step with the English one, or start a new translation.",
    cta: ["Read the French README", `${REPO}/blob/main/README.fr.md`],
  },
  {
    icon: "eye",
    name: "Review experience",
    text: "Review an open pull request. A second pair of eyes is always welcome.",
    cta: ["Open pull requests", `${REPO}/pulls`],
  },
];

export function Ways() {
  return (
    <section className="section field-green" id="contribute" aria-labelledby="ways-title">
      <h2 className="title" id="ways-title">
        Start with what you have.
      </h2>
      <div className="ways">
        {WAYS.map((way) => (
          <article className="way" key={way.name} data-reveal>
            <Icon name={way.icon} className="way-icon" />
            <h3>{way.name}</h3>
            <p>{way.text}</p>
            <a className="link" href={way.cta[1]}>
              {way.cta[0]}
              <Icon name="arrow" />
            </a>
          </article>
        ))}
      </div>

      <div className="setup" data-reveal>
        <div>
          <h3>Set up in four commands</h3>
          <p>Tests mock every network call, so you need no API key or account.</p>
        </div>
        <pre data-ui>
          <code>{`git clone https://github.com/freddychoudja/kliz-.git && cd kliz-
python -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
pytest --cov=kliz`}</code>
        </pre>
      </div>
    </section>
  );
}

export function Plan() {
  return (
    <section className="section field-paper" id="roadmap" aria-labelledby="next-title">
      <h2 className="title" id="next-title">
        Where it goes next.
      </h2>
      <ul className="plan" data-stagger>
        {ROADMAP.map(([name, text]) => (
          <li key={name}>
            <i className="dot ok" aria-hidden="true" />
            <strong>{name}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
