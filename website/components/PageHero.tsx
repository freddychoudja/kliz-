/** The opening of every inner page: one line set large on a full field of colour, one sentence under it. */
export function PageHero({
  title,
  text,
  field = "field-green",
  children,
}: {
  title: string;
  text: string;
  field?: "field-green" | "field-amber" | "field-ink" | "field-paper";
  children?: React.ReactNode;
}) {
  return (
    <header className={`hero hero-page ${field}`}>
      <h1 className="sentence">
        <span className="row">
          <span className="mask">
            <span className="rise">{title}</span>
          </span>
        </span>
      </h1>
      <div className="hero-foot">
        <p className="hero-lede arrive">{text}</p>
        {children && (
          <div className="hero-actions arrive" style={{ "--i": 1 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
