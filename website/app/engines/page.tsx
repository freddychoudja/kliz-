import type { Metadata } from "next";
import { Cta } from "@/components/HomeSections";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { asset, ENGINES, REPO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Engines",
  description:
    "The six search engines kliz notifies and how each one is reached: IndexNow for Bing, Yandex, Naver, Seznam and Yep, and Search Console for Google.",
};

export default function Engines() {
  return (
    <>
      <PageHero
        title="Who hears it."
        text="Six engines, two routes. One request reaches five of them, and a second one reaches Google."
        field="field-amber"
      />
      <main id="main">
        <section className="section field-paper" aria-labelledby="list-title">
          <div className="head" data-reveal>
            <h2 className="title" id="list-title">
              Every engine, and its route.
            </h2>
            <p>IndexNow shares one notice between its members. Google keeps its own door: your sitemap in Search Console.</p>
          </div>
          <div className="engines-body">
            <figure className="engines-pic">
              <div className="shutter tower" data-shutter>
                <img
                  src={asset("/media/chappe-tower-marcy.webp")}
                  alt="The restored Chappe telegraph tower at Marcy: a stone house with a tall mast and two signal arms against the sky."
                  width={1100}
                  height={1530}
                  loading="lazy"
                />
              </div>
              <figcaption className="caption">The restored Chappe tower at Marcy, on the Paris to Lyon line.</figcaption>
            </figure>
            <div className="engines-table">
              <ul className="englist">
                {ENGINES.map((engine) => (
                  <li key={engine.name}>
                    <i className="dot ok" aria-hidden="true" />
                    <strong>{engine.name}</strong>
                    <span className="englist-via">{engine.via}</span>
                    <p>{engine.note}</p>
                  </li>
                ))}
              </ul>
              <p className="lede honest" data-reveal>
                A notification asks an engine to crawl. It never guarantees indexing, so keep your sitemap accurate and
                its dates honest.
              </p>
            </div>
          </div>
        </section>

        <Cta
          title={["Missing", "an engine?"]}
          text="A provider is mostly an endpoint and its rules. Validation, batching and HTTP are already handled."
        >
          <a className="btn btn-primary" href={`${REPO}#your-own-provider`}>
            Add a provider
            <Icon name="arrow" />
          </a>
        </Cta>
      </main>
    </>
  );
}
