import Image from "next/image";

export default function SocietyProWork({ project }) {
  const { title, description, facts, story, screens, links } = project;
  return (
    <section id="work" className="section">
      <h2>{title}</h2>
      <p className="lead">{description}</p>
      <dl className="facts">
        {facts.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p>{story}</p>
      <div className="actions">
        {links.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
      </div>
      <div className="gallery">
        {screens.map(({ src, width, height, alt, caption }) => (
          <figure key={src}>
            <Image src={src} width={width} height={height} alt={alt}
              sizes="(max-width: 640px) 92vw, (max-width: 1200px) 46vw, 548px" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
