/** The close shared by every page: the idea again, on a field of ink. */
export function Cta({ title, text, children }: { title: [string, string]; text: string; children: React.ReactNode }) {
  return (
    <section className="cta field-ink" aria-labelledby="cta-title">
      <h2 className="display" id="cta-title" data-reveal>
        <span className="row">{title[0]}</span> <span className="row">{title[1]}</span>
      </h2>
      <div className="cta-foot" data-reveal>
        <p className="lede">{text}</p>
        <div className="cta-actions">{children}</div>
      </div>
    </section>
  );
}
