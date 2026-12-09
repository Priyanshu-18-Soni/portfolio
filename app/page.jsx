import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import SocietyProWork from "@/src/components/SocietyProWork";
import PredictorWork from "@/src/components/PredictorWork";
import Background from "@/src/components/Background";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";
import { personal, header, hero, demo, society, predictor, background, contact, siteMetadata } from "@/src/data/portfolio";

export default function Home() {
  const person = {
    "@context": siteMetadata.schemaContext,
    "@type": "Person",
    name: personal.name,
    url: siteMetadata.url,
    sameAs: [personal.github, personal.linkedin],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }} />
      <Header name={personal.name} header={header} />
      <main id="content" className="wrap" tabIndex={-1}>
        <Hero hero={hero} emailHref={contact.emailHref} demo={demo} />
        <SocietyProWork project={society} />
        <PredictorWork project={predictor} />
        <Background background={background} />
        <Contact contact={contact} email={personal.email} />
      </main>
      <Footer name={personal.name} year={personal.year} />
    </>
  );
}
