import Link from "next/link";
import { GOOD_FIRST, GUIDE, REPO } from "@/lib/site";

/** A designed close: the repository address is the headline. */
export function Footer() {
  return (
    <footer className="foot field-green">
      <div className="foot-top">
        <p>
          <strong>kliz.</strong> One notice. Many engines. Tells search engines about your new and updated pages the
          moment you publish.
        </p>
        <p>Open source under the MIT license, on PyPI as kliz, for Python 3.10 and newer.</p>
        <a href="#main">Back to top</a>
      </div>

      <div className="foot-links">
        <nav aria-label="Product">
          <h2>Product</h2>
          <Link href="/use/">Use it</Link>
          <Link href="/engines/">Engines</Link>
          <a href={`${GUIDE}#reference`}>Reference</a>
          <a href={`${GUIDE}#faq`}>Common questions</a>
          <a href={`${REPO}/blob/main/CHANGELOG.md`}>Changelog</a>
          <a href="https://pypi.org/project/kliz/">PyPI</a>
        </nav>
        <nav aria-label="Community">
          <h2>Community</h2>
          <Link href="/community/">Contributors</Link>
          <a href={`${REPO}/blob/main/CONTRIBUTING.md`}>Contributing</a>
          <a href={GOOD_FIRST}>Good first issues</a>
          <a href={`${REPO}/blob/main/CODE_OF_CONDUCT.md`}>Code of conduct</a>
          <a href={`${REPO}/blob/main/GOVERNANCE.md`}>Governance</a>
        </nav>
        <nav aria-label="Help">
          <h2>Help</h2>
          <a href={`${REPO}/blob/main/SUPPORT.md`}>Support</a>
          <a href={`${REPO}/blob/main/SECURITY.md`}>Report a vulnerability</a>
          <a href={`${REPO}/issues/new/choose`}>Ask a question</a>
        </nav>
        <nav aria-label="Languages">
          <h2>Languages</h2>
          <a href={`${REPO}/blob/main/README.fr.md`} lang="fr" hrefLang="fr">
            Français
          </a>
          <a href={REPO}>English</a>
        </nav>
      </div>

      <a className="foot-address" href={REPO}>
        <span>github.com/</span>
        <span>freddychoudja/kliz-</span>
      </a>

      <div className="foot-end">
        <p>
          © 2026 Freddy Choudja and the kliz contributors. <a href={`${REPO}/blob/main/LICENSE`}>MIT license</a>.
        </p>
        <p className="credits">
          Pictures via Wikimedia Commons:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Signaling_by_Napoleonic_semaphore_line.jpg">
            Signaling by Napoleonic semaphore line
          </a>{" "}
          by Keith Thomas, public domain;{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Chappe_telegraph-CnAM_14583-IMG_5213-black.jpg">
            Chappe telegraph, CnAM 14583
          </a>{" "}
          by Rama, <a href="https://creativecommons.org/licenses/by-sa/3.0/fr/deed.en">CC BY-SA 3.0 FR</a>;{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Optical_Chappe_Telegraph_Marcy_France_2.jpg">
            Optical Chappe Telegraph, Marcy
          </a>
          , public domain. Type: Gambarino and General Sans by Indian Type Foundry. Portraits from GitHub profiles.
        </p>
        <p>Paris to Lille, 1794. Your site to six engines, today.</p>
      </div>
    </footer>
  );
}
