import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-normal" style={{ fontFamily: "var(--bs-font-sans-serif)" }}>
              Lorem Ipsum
            </h5>
            <p className="small mb-3">
              A restored 19th-century haveli in the old quarter of Jaipur,
              offering nineteen rooms, a courtyard restaurant, and a rooftop
              spa built around three generations of hospitality. (Dummy
              content for demonstration purposes.)
            </p>
            <div>
              <a href="#" className="social-icon" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Explore</h5>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link href="/">Home</Link></li>
              <li className="mb-2"><Link href="/about">About Us</Link></li>
              <li className="mb-2"><Link href="/services">Services</Link></li>
              <li className="mb-2"><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>Services</h5>
            <ul className="list-unstyled small">
              <li className="mb-2">Rooms &amp; Suites</li>
              <li className="mb-2">Courtyard Dining</li>
              <li className="mb-2">Rooftop Spa</li>
              <li className="mb-2">Weddings &amp; Events</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>Contact</h5>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <i className="bi bi-geo-alt me-2"></i>
                14 Gopal Ji Ka Rasta, Old Jaipur, Rajasthan 302003
              </li>
              <li className="mb-2">
                <i className="bi bi-telephone me-2"></i>
                +91 98765 43210
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope me-2"></i>
                stay@havelinoor.example
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary opacity-25 mt-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small pt-2">
          <p className="mb-2 mb-md-0">
            &copy; {new Date().getFullYear()} Lorem Ipsum. All rights reserved.
          </p>
          <p className="mb-0 opacity-75">
            Sample content for demonstration &mdash; not a real property.
          </p>
        </div>
      </div>
    </footer>
  );
}
