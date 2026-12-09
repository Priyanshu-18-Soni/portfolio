import AdmissionDemo from "./AdmissionDemo";

export default function Hero({ hero, emailHref, demo }) {
  return (
    <section className="hero">
      <div>
        <h1>{hero.title}</h1>
        <p className="lead">{hero.lead}</p>
        <div className="actions">
          <a className="button" href={hero.work.href}>{hero.work.label}</a>
          <a href={emailHref} target="_blank" rel="noreferrer">{hero.emailLabel}</a>
        </div>
      </div>
      <AdmissionDemo demo={demo} />
    </section>
  );
}
