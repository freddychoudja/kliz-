import Link from "next/link";
import { About, EngineTable, Features, HomeHero, Relay, Stages, TryIt } from "@/components/Home";
import { CopyButton } from "@/components/CopyButton";
import { Cta } from "@/components/HomeSections";
import { Icon } from "@/components/Icon";

export default function Home() {
  return (
    <>
      <HomeHero />
      <main id="main">
        <Stages />
        <Relay />
        <Features />
        <TryIt />
        <EngineTable />
        <About />
        <Cta title={["Notify on your", "next deploy."]} text="Install it, create a key, and let it run every time you publish.">
          <div className="cmd">
            <code>pipx install kliz</code>
            <CopyButton text="pipx install kliz" />
          </div>
          <Link className="btn btn-primary" href="/use/">
            Get started
            <Icon name="arrow" />
          </Link>
        </Cta>
      </main>
    </>
  );
}
