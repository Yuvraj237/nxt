import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/rooms", label: "Rooms" },
  { href: "/contact", label: "Contact Us" },
];


export default function Navbar() {
  const router = useRouter();
  return (
    <nav className="navbar navbar-expand-lg navbar-dark site-navbar fixed-top">
      <div className="container">
        <Link href="/" className="navbar-brand">
          Lorem <span>Ipsum</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {links.map((link) => (
              <li className="nav-item" key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link${router.pathname === link.href ? " active text-brass" : ""
                    }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <Link href="/contact" className="btn btn-brass btn-sm px-4">
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
