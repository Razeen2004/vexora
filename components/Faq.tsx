export default function Faq({ items, eyebrow = "Good to know" }: { items: string[][]; eyebrow?: string }) {
  return (
    <section className="faq">
      <div className="inner">
        <div className="sec-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="h2">Frequently <em>asked</em></h2>
        </div>
        <div className="list">
          {items.map(([q, a]) => (
            <div className="item" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
