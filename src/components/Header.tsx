const links = [
  { href: "#about", label: "whoami" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

const linkStyle = "flex items-center hover:text-mint transition-colors";

export const Header = () => (
  <header className="sticky top-0 z-10 h-14 border-b border-white/20 bg-moss">
    <nav
      aria-label="Main"
      className="mx-auto flex h-full max-w-6xl justify-between px-5 text-sm sm:text-base"
    >
      <a href="#about" className={`${linkStyle} font-bold text-white`}>
        mf-16
      </a>
      <ul className="flex gap-4 sm:gap-8">
        {links.map(({ href, label }) => (
          <li key={href} className="flex">
            <a href={href} className={linkStyle}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);
