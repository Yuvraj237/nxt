import { useState } from "react";
import Layout from "../components/Layout";
import JaaliBand from "../components/JaaliBand";

const contactCards = [
  {
    icon: "bi-geo-alt",
    title: "Address",
    lines: ["14 Gopal Ji Ka Rasta", "Old Jaipur, Rajasthan 302003, India"],
  },
  {
    icon: "bi-telephone",
    title: "Phone",
    lines: ["+91 98765 43210", "+91 141 234 5678"],
  },
  {
    icon: "bi-envelope",
    title: "Email",
    lines: ["stay@havelinoor.example", "events@havelinoor.example"],
  },
];

const hours = [
  { day: "Front Desk", time: "Open 24 hours" },
  { day: "Breakfast", time: "7:00 – 10:30" },
  { day: "Lunch & Dinner", time: "12:30 – 15:00 · 19:30 – 22:30" },
  { day: "Rooftop Spa", time: "8:00 – 20:00" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Dummy handler — no backend wired up yet.
    setSubmitted(true);
  }

  return (
    <Layout
      title="Contact Us — Lorem Ipsum"
      description="Get in touch with Lorem Ipsum to check availability, ask about events, or plan your stay in Jaipur."
    >
      <section
        className="page-hero"
        style={{ backgroundImage: "url('https://picsum.photos/seed/haveli-contact-hero/1800/900')" }}
      >
        <div className="container page-hero-inner">
          <span className="eyebrow">Contact Us</span>
          <h1 className="display-4">We&rsquo;ll Leave the Gate Open</h1>
        </div>
      </section>

      <JaaliBand />

      {/* Contact cards */}
      <section className="section section--tight bg-ivory">
        <div className="container">
          <div className="row g-4">
            {contactCards.map((card) => (
              <div className="col-md-4" key={card.title}>
                <div className="contact-card text-center">
                  <i className={`bi ${card.icon} text-brass display-6 mb-3 d-block`}></i>
                  <h3 className="h5">{card.title}</h3>
                  {card.lines.map((line) => (
                    <p className="text-muted small mb-1" key={line}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section className="section bg-white">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Send an Enquiry</span>
              <h2 className="mb-4">Ask Us Anything</h2>

              {submitted && (
                <div className="alert alert-success" role="alert">
                  Thank you — this is a demo form, so nothing was actually
                  sent, but in a live site your message would reach the
                  front desk here.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="firstName" className="form-label small">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-hotel"
                      id="firstName"
                      placeholder="Meera"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="lastName" className="form-label small">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-hotel"
                      id="lastName"
                      placeholder="Kapoor"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label small">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-hotel"
                      id="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="phone" className="form-label small">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="form-control form-control-hotel"
                      id="phone"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="checkin" className="form-label small">
                      Check-in
                    </label>
                    <input type="date" className="form-control form-control-hotel" id="checkin" />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="checkout" className="form-label small">
                      Check-out
                    </label>
                    <input type="date" className="form-control form-control-hotel" id="checkout" />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label small">
                      Message
                    </label>
                    <textarea
                      className="form-control form-control-hotel"
                      id="message"
                      rows="4"
                      placeholder="Tell us about your stay, or ask about events…"
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-brass btn-lg px-5">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-5">
              <div className="map-placeholder mb-4">
                <div>
                  <i className="bi bi-map display-5 text-brass d-block mb-2"></i>
                  <p className="mb-0 small">
                    Map embed placeholder — replace with a live Google Maps
                    embed for Old Jaipur, Rajasthan.
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <h3 className="h5 mb-3">
                  <i className="bi bi-clock text-brass me-2"></i>
                  Hours
                </h3>
                <ul className="list-unstyled mb-0">
                  {hours.map((h) => (
                    <li
                      key={h.day}
                      className="d-flex justify-content-between border-bottom py-2 small"
                    >
                      <span className="fw-semibold">{h.day}</span>
                      <span className="text-muted">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
