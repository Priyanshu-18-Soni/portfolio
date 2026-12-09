export default function Header({ name, header }) {
  return (
    <header id="top" className="masthead">
      <a className="skip-link" href={header.skip.href}>{header.skip.label}</a>
      <div className="wrap masthead-row">
        <a className="wordmark" href={header.home}>{name}</a>
        <nav>{header.links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</nav>
      </div>
    </header>
  );
}
