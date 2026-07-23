import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import JaaliBand from "../components/JaaliBand";

const highlights = [
  {
    title: "Rooms & Suites",
    text: "Nineteen rooms across three wings, each restored with original hand-painted ceilings and modern comfort.",
    img: "https://picsum.photos/seed/haveli-room/600/500",
    icon: "bi-door-open",
  },
  {
    title: "Courtyard Dining",
    text: "Seasonal Rajasthani thalis and all-day dining served under the neem tree in our central courtyard.",
    img: "https://picsum.photos/seed/haveli-dining/600/500",
    icon: "bi-cup-hot",
  },
  {
    title: "Rooftop Spa",
    text: "Traditional Ayurvedic therapies on a rooftop terrace looking out over the old city skyline.",
    img: "https://picsum.photos/seed/haveli-spa/600/500",
    icon: "bi-flower1",
  },
];

const stats = [
  { value: "1889", label: "Year Built" },
  { value: "19", label: "Heritage Rooms" },
  { value: "4.8", label: "Guest Rating" },
  { value: "3", label: "Generations Hosting" },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="hero"
        style={{
          backgroundImage: "url('https://picsum.photos/seed/haveli-hero/1800/1200')",
        }}
      >
        <div className="jaali-watermark" />
        <div className="container hero-inner">
          <div className="row justify-content-start">
            <div className="col-lg-7">
              <div className="hero-frame">
                <span className="eyebrow">A Heritage Haveli in the Pink City</span>
                <h1 className="display-3 mb-3">
                  Lorem Ipsum
                </h1>
                <p className="fs-5 mb-4" style={{ maxWidth: "34rem" }}>
                  Nineteen rooms, one courtyard, and three generations of
                  hospitality inside a restored 19th-century merchant&rsquo;s
                  house in the old quarter of Jaipur.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link href="/contact" className="btn btn-brass btn-lg">
                    Book Your Stay
                  </Link>
                  <Link href="/services" className="btn btn-outline-ivory btn-lg">
                    Explore Rooms
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JaaliBand />

      {/* Welcome */}
      <section className="section bg-ivory">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="eyebrow">Welcome</span>
              <h2 className="mb-4">Three Generations, One Courtyard</h2>
              <p className="mb-3">
                Lorem Ipsum began as the private residence of the Sharma
                merchant family in 1889. Today, their grandchildren run it as
                a nineteen-room boutique hotel, keeping the carved sandstone
                jaali screens, the frescoed archways, and the courtyard well
                exactly as they found them.
              </p>
              <p className="mb-4">
                Every room is different. Every meal is served where the
                family once ate. We think that is the only way to keep a
                hundred-year-old house honest.
              </p>
              <Link href="/about" className="btn btn-outline-primary">
                Our Story
              </Link>
            </div>
            <div className="col-lg-6">
              <Image
                src="https://picsum.photos/seed/haveli-courtyard/900/700"
                alt="Lorem Ipsum courtyard"
                width={900}
                height={700}
                className="img-fluid"
                style={{ objectFit: "cover", width: "100%", height: "auto" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section section--tight bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">What Awaits</span>
            <h2>A House Built Around Its Courtyard</h2>
          </div>
          <div className="row g-4">
            {highlights.map((item) => (
              <div className="col-md-4" key={item.title}>
                <div className="card card-hotel h-100">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={500}
                    className="card-img-top"
                  />
                  <div className="card-body">
                    <i className={`bi ${item.icon} text-brass fs-3 mb-2 d-block`}></i>
                    <h3 className="card-title h5">{item.title}</h3>
                    <p className="card-text text-muted">{item.text}</p>
                    <Link href="/services" className="fw-semibold text-decoration-none">
                      Learn more <i className="bi bi-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-indigo py-5">
        <div className="container">
          <div className="row text-center g-4">
            {stats.map((stat) => (
              <div className="col-6 col-md-3" key={stat.label}>
                <div className="display-6 text-brass mb-1">{stat.value}</div>
                <div className="small text-uppercase" style={{ letterSpacing: "0.1em" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section bg-ivory">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <i className="bi bi-quote text-brass display-4"></i>
              <p className="fs-4 fst-italic mb-4">
                Staying at Lorem Ipsum felt like being a guest in someone&rsquo;s
                family home &mdash; if that home happened to have hand-painted
                ceilings and a rooftop spa.
              </p>
              <p className="fw-semibold mb-0">Meera Kapoor</p>
              <p className="text-muted small">Guest, Condé Nast Traveller (sample review)</p>
            </div>
          </div>
        </div>
      </section>

      <JaaliBand />

      {/* CTA */}
      <section className="bg-indigo py-5">
        <div className="container text-center py-4">
          <span className="eyebrow">Plan Your Stay</span>
          <h2 className="mb-4">The Courtyard Is Waiting</h2>
          <Link href="/contact" className="btn btn-brass btn-lg px-5">
            Check Availability
          </Link>
        </div>
      </section>
    </Layout>
  );
}
