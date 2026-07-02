import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const links = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Manifesto", href: "#manifesto" },
  { title: "Projects", href: "#projects" },
  { title: "News", href: "#news" },
  { title: "Contact", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="container navbar-container">
        <div className="logo">

          <div className="logo-circle">
            CP
          </div>

          <div>
            <h3>CampaignPro</h3>
            <small>Tebere Ward</small>
          </div>

        </div>

        <nav className={mobile ? "nav open" : "nav"}>
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              onClick={() => setMobile(false)}
            >
              {link.title}
            </a>
          ))}

          <a href="#volunteer" className="btn btn-primary mobile-btn">
            Join Campaign
          </a>
        </nav>

        <a href="#volunteer" className="btn btn-primary desktop-btn">
          Join Campaign
        </a>

        <button
          className="menu-btn"
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;