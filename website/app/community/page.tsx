import type { Metadata } from "next";
import { Plan, Ways } from "@/components/CommunitySections";
import { Cta } from "@/components/HomeSections";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Roster } from "@/components/Roster";
import { GOOD_FIRST, REPO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community",
  description:
    "The people who build kliz, what each of them shipped, and how to make your first contribution: good first issues, setup in four commands, and the roadmap.",
};

export default function Community() {
  return (
    <>
      <PageHero
        title="Built by people."
        text="kliz is open source. Everyone who reports a bug, fixes one or adds an engine carries it a little further. Thank you, and there is a place for you too."
        field="field-ink"
      >
        <a className="btn btn-primary" href={GOOD_FIRST}>
          Find a good first issue
          <Icon name="arrow" />
        </a>
        <a className="btn btn-secondary" href={`${REPO}/blob/main/CONTRIBUTING.md`}>
          Contributing guide
        </a>
      </PageHero>
      <main id="main">
        <Roster />
        <Ways />
        <Plan />
        <Cta
          title={["Your pull request", "is next."]}
          text="Pick an issue, branch from main and add a test. The template lists the checks, and someone will review it."
        >
          <a className="btn btn-primary" href={GOOD_FIRST}>
            Find a good first issue
            <Icon name="arrow" />
          </a>
        </Cta>
      </main>
    </>
  );
}
