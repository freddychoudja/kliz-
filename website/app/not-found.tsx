import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero
      title="Nothing here."
      text="There is no page at this address. The signal stopped at this tower."
      field="field-amber"
    >
      <Link className="btn btn-primary" href="/">
        Back to the home page
        <Icon name="arrow" />
      </Link>
    </PageHero>
  );
}
