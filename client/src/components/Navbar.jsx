export default function Navbar() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Destinations", href: "#destinations" },
    { label: "Tours", href: "#tours" },
    { label: "Blog", href: "#blog" },
    { label: "Contact/Booking", href: "#booking" }
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand">
          GlobeTrail
        </a>
        <nav>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
