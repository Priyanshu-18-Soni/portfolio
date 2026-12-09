import { existsSync } from "node:fs";
import path from "node:path";

export default function Contact({ contact, email }) {
  // A fresh checkout can omit the private PDF. Offer an email request in that case.
  const resumeFile = path.join(process.cwd(), "public", contact.resume.href);
  const links = [
    ...contact.profiles,
    { ...contact.resume, href: existsSync(resumeFile) ? contact.resume.href : contact.resume.request },
  ];
  return (
    <section id="contact" className="section split">
      <h2>{contact.title}</h2>
      <div>
        <a className="email" href={contact.emailHref} target="_blank" rel="noreferrer">{email}</a>
        <div className="actions">
          {links.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
