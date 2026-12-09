export default function PredictorWork({ project }) {
  const { title, description, demoNote, links } = project;
  return (
    <section className="section split">
      <h2>{title}</h2>
      <div>
        <p>{description}</p>
        <p>{demoNote}</p>
        <div className="actions">
          {links.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
