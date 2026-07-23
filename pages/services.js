import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import JaaliBand from "../components/JaaliBand";

const rooms = [
  {
    name: "Courtyard Room",
    price: "₹6,500",
    unit: "/ night",
    img: "https://picsum.photos/seed/haveli-room-courtyard/700/500",
    features: ["18 sq.m", "Courtyard view", "Ceiling fresco", "1 king or 2 twin beds"],
  },
  {
    name: "Jaali Suite",
    price: "₹10,200",
    unit: "/ night",
    img: "https://picsum.photos/seed/haveli-room-jaali/700/500",
    features: ["30 sq.m", "Private sit-out", "Carved jaali windows", "Soaking tub"],
  },
  {
    name: "Zenana Wing Suite",
    price: "₹15,800",
    unit: "/ night",
    img: "https://picsum.photos/seed/haveli-room-zenana/700/500",
    features: ["48 sq.m", "Rooftop access", "Original frescoed walls", "Butler on call"],
  },
];

const dining = [
  {
    title: "Courtyard Breakfast",
    time: "7:00 – 10:30",
    text: "A daily spread of regional breads, seasonal fruit, and eggs cooked to order, served under the neem tree.",
  },
  {
    title: "Thali Lunch & Dinner",
    time: "12:30 – 15:00 · 19:30 – 22:30",
    text: "A rotating Rajasthani thali built around what's fresh at the morning market, plus an à la carte menu.",
  },
  {
    title: "Rooftop High Tea",
    time: "16:00 – 18:00",
    text: "Masala chai and short eats served on the rooftop, looking out over the old city rooftops.",
  },
];

const spa = [
  "Traditional Abhyanga oil massage",
  "Herbal steam & sandalwood scrub",
  "Rooftop yoga, 7:00 daily",
  "In-room therapy on request",
];

const amenities = [
  { icon: "bi-wifi", label: "Free Wi-Fi" },
  { icon: "bi-cup-hot", label: "Breakfast Included" },
  { icon: "bi-car-front", label: "Airport Pickup" },
  { icon: "bi-water", label: "Rooftop Plunge Pool" },
  { icon: "bi-shop", label: "Courtyard Café" },
  { icon: "bi-flower3", label: "Garden Courtyard" },
  { icon: "bi-p-square", label: "Private Parking" },
  { icon: "bi-shield-check", label: "24-Hour Front Desk" },
];

export default function Services() {
  return (
    <Layout
      title="Services — Lorem Ipsum"
      description="Rooms & suites, courtyard dining, rooftop spa, and event spaces at Lorem Ipsum, a boutique heritage hotel in Jaipur."
    >
      <section
        className="page-hero"
        style={{ backgroundImage: "url('https://picsum.photos/seed/haveli-services-hero/1800/900')" }}
      >
        <div className="container page-hero-inner">
          <span className="eyebrow">Services</span>
          <h1 className="display-4">Rooms, Table, and Terrace</h1>
        </div>
      </section>

      <JaaliBand />

      {/* Rooms */}
      <section className="section bg-ivory" id="rooms">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">Rooms &amp; Suites</span>
            <h2>Nineteen Rooms, No Two Alike</h2>
          </div>
          <div className="row g-4">
            {rooms.map((room) => (
              <div className="col-lg-4" key={room.name}>
                <div className="card card-hotel h-100">
                  <Image
                    src={room.img}
                    alt={room.name}
                    width={700}
                    height={500}
                    className="card-img-top"
                  />
                  <div className="card-body d-flex flex-column">
                    <span className="rate-badge mb-2">Sample Rate</span>
                    <h3 className="card-title h5">{room.name}</h3>
                    <p className="fs-4 text-primary mb-3">
                      {room.price} <span className="fs-6 text-muted">{room.unit}</span>
                    </p>
                    <ul className="list-unstyled small text-muted mb-4">
                      {room.features.map((f) => (
                        <li key={f} className="mb-1">
                          <i className="bi bi-check2 text-brass me-2"></i>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className="btn btn-outline-primary mt-auto">
                      Enquire
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="section section--tight bg-indigo" id="dining">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="eyebrow">Courtyard Dining</span>
              <h2 className="mb-4">Eaten Where the Family Ate</h2>
              <p className="opacity-75 mb-4">
                Meals are served in the same courtyard the Sharma family has
                used for four generations, with recipes passed down rather
                than printed.
              </p>
              <Link href="/contact" className="btn btn-brass">
                Reserve a Table
              </Link>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                {dining.map((d) => (
                  <div className="col-12" key={d.title}>
                    <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-25 pb-3">
                      <div>
                        <h3 className="h6 mb-1">{d.title}</h3>
                        <p className="opacity-75 small mb-0">{d.text}</p>
                      </div>
                      <span className="text-brass small text-nowrap ms-3">{d.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spa */}
      <section className="section bg-ivory" id="spa">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <Image
                src="https://picsum.photos/seed/haveli-spa-rooftop/900/700"
                alt="Rooftop spa"
                width={900}
                height={700}
                className="img-fluid"
                style={{ objectFit: "cover", width: "100%", height: "auto" }}
              />
            </div>
            <div className="col-lg-6">
              <span className="eyebrow">Rooftop Spa &amp; Wellness</span>
              <h2 className="mb-4">Ayurveda, Above the Rooftops</h2>
              <p className="mb-4">
                Our rooftop spa offers traditional Ayurvedic treatments using
                oils pressed in-house, alongside a daily sunrise yoga session
                open to all guests.
              </p>
              <ul className="list-unstyled">
                {spa.map((item) => (
                  <li key={item} className="mb-2">
                    <i className="bi bi-flower1 text-brass me-2"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Weddings & Events */}
      <section className="section section--tight bg-white" id="events">
        <div className="container text-center">
          <span className="eyebrow">Weddings &amp; Events</span>
          <h2 className="mb-4">The Courtyard Seats Eighty</h2>
          <p className="mx-auto mb-4" style={{ maxWidth: "40rem" }}>
            From intimate mehndi ceremonies to full-house buyouts, our
            courtyard and rooftop can be reserved for private events,
            with in-house catering and décor arranged by the family.
          </p>
          <Link href="/contact" className="btn btn-outline-primary">
            Enquire About Events
          </Link>
        </div>
      </section>

      {/* Amenities */}
      <section className="section section--tight bg-ivory">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">Included With Every Stay</span>
            <h2>Amenities</h2>
          </div>
          <div className="row g-4 text-center">
            {amenities.map((a) => (
              <div className="col-6 col-md-3" key={a.label}>
                <i className={`bi ${a.icon} text-primary fs-2 d-block mb-2`}></i>
                <p className="small mb-0">{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
