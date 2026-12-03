const testimonials = [
  { quote: "Clear from the first conversation to the final delivery.", role: "Project partner", project: "Animation campaign" },
  { quote: "The idea became something our audience could understand immediately.", role: "Brand team", project: "Explainer project" },
  { quote: "Thoughtful, responsive, and precise at every stage.", role: "Marketing lead", project: "Product launch" },
];

export default function Testimonials() {
  return (
    <div className="testimonial-grid">
      {testimonials.map((item, i) => (
        <figure className="testimonial-card" key={item.quote}>
          <div className="t-top">
            <svg width="26" height="20" viewBox="0 0 34 26" fill="none" aria-hidden="true">
              <path d="M0 26V15.6C0 7 5.4 1.3 13.6 0L15 3.6C10 5 7.4 8 7 12h6.6v14H0ZM19 26V15.6C19 7 24.4 1.3 32.6 0L34 3.6c-5 1.4-7.6 4.4-8 8.4h6.6v14H19Z" fill="var(--primary)" />
            </svg>
            <span className="t-idx">0{i + 1}</span>
          </div>
          <blockquote>{item.quote}</blockquote>
          <figcaption>
            <strong>{item.role}</strong>
            <span>{item.project}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
