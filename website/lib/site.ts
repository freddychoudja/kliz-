export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Path to a file in public/, with the GitHub Pages base path when there is one. */
export const asset = (path: string) => `${BASE}${path}`;

export const REPO = "https://github.com/freddychoudja/kliz-";
export const GOOD_FIRST = `${REPO}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`;
export const GUIDE = asset("/guide.html");

export type Person = { login: string; did: string };

/** Written from the merged pull requests. GitHub adds anyone newer at runtime. */
export const PEOPLE: Person[] = [
  { login: "freddychoudja", did: "Started kliz, shipped its first production release and maintains it." },
  {
    login: "Josiasange37",
    did: "Sitemaps, Search Console, the GitHub Action and dependable batching in 0.3.0, the Signal identity and this site.",
  },
  {
    login: "arpanjot-coding",
    did: "Hostname validation before anything is sent, stricter timeouts, and consistent Search Console sitemaps and properties.",
  },
  {
    login: "sinzbtw",
    did: "Help and version that work with a broken config, clear Google sign-in errors, and safer Retry-After parsing.",
  },
  { login: "HarshRajSinghania", did: "A zero in the settings file is now refused instead of quietly becoming one attempt." },
  { login: "bfs2021", did: "A timeout of zero or less is now a clear configuration error on every command." },
  { login: "Aaqibhafeezkhan", did: "Packaging metadata brought in line with the current licensing standard." },
  { login: "awais-ur-rehman", did: "Dates ending in Z are accepted by --since on Python 3.10." },
  { login: "ddaihao2022", did: "Batch files saved by Windows editors no longer corrupt their first address." },
];

export const face = (login: string) => `https://github.com/${login}.png?size=160`;

export const ENGINES = [
  { name: "Bing", via: "IndexNow", note: "Its index also powers Yahoo, DuckDuckGo, Ecosia and Copilot." },
  { name: "Yandex", via: "IndexNow", note: "Reached by the same request as Bing." },
  { name: "Naver", via: "IndexNow", note: "Reached by the same request as Bing." },
  { name: "Seznam", via: "IndexNow", note: "Reached by the same request as Bing." },
  { name: "Yep", via: "IndexNow", note: "Reached by the same request as Bing." },
  {
    name: "Google",
    via: "Search Console",
    note: "Any page, by resubmitting your sitemap. Job postings and livestreams can also use the Indexing API.",
  },
];

export const ROADMAP = [
  ["Send only what changed", "Remember what was already notified, and stop cleanly at each engine's daily quota."],
  ["More engines", "Bing Webmaster submission, Baidu push, deletions for Google, and providers shipped as plugins."],
  ["Async", "A client that notifies every provider in parallel."],
  ["Action and integrations", "A changed-in-this-commit mode, a Marketplace listing, a Docker image and a Django package."],
  ["Supply chain", "Actions pinned by commit, OpenSSF Scorecard, CodeQL and signed release attestations."],
  ["Version 1.0", "A frozen public interface and a written deprecation policy."],
];
