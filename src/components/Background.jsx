export default function Background({ background }) {
  return (
    <section id="background" className="section split">
      <h2>{background.title}</h2>
      <div>
        <p className="lead">{background.education}</p>
        <ol className="timeline">
          {background.timeline.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <p>{background.skills}</p>
      </div>
    </section>
  );
}
