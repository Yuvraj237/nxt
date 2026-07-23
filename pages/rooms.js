import Image from "next/image";
import Layout from "../components/Layout";
import JaaliBand from "../components/JaaliBand";

const timeline = [
  {
    year: "1889",
    title: "The house is built",
    text: "Merchant Ram Lal Sharma commissions the haveli, with sandstone jaali screens carved by artisans from Bundi.",
    subtext: "ok.",
  },
  {
    year: "1947",
    title: "The family stays put",
    text: "Through partition, the Sharmas keep the courtyard doors open to relatives arriving from across the new border.",
  },
  {
    year: "2015",
    title: "Restoration begins",
    text: "The fourth generation starts a four-year restoration, working with conservation architects to repair frescoes by hand.",
  },
  {
    year: "2019",
    title: "Lorem Ipsum opens",
    text: "Nineteen rooms open to guests for the first time, alongside the original courtyard kitchen.",
  },
];

const values = [
  {
    icon: "bi-building",
    title: "Preserve, Don't Renovate",
    text: "We repair rather than replace. Original floors, doors, and frescoes stay exactly where they were laid.",
  },
  {
    icon: "bi-people",
    title: "Family-Run, Always",
    text: "No management company. The Sharma family greets guests, plans menus, and runs the front desk personally.",
  },
  {
    icon: "bi-leaf",
    title: "Of the Old City",
    text: "Produce from the courtyard garden, linen woven in Sanganer, and staff drawn from the surrounding mohalla.",
  },
];

const team = [
  {
    name: "Anjali Sharma",
    role: "Fourth-Generation Proprietor",
    img: "https://picsum.photos/seed/haveli-team-1/400/500",
  },
  {
    name: "Devraj Singh",
    role: "Head of Guest Relations",
    img: "https://picsum.photos/seed/haveli-team-2/400/500",
  },
  {
    name: "Kavita Rathore",
    role: "Executive Chef",
    img: "https://picsum.photos/seed/haveli-team-3/400/500",
  },
];

export default function About() {
  return (
    <Layout
      title="About Us — Lorem Ipsum"
      description="The story of Lorem Ipsum, a 19th-century Jaipur merchant's house restored into a family-run boutique hotel."
    >
      <section
        className="page-hero"
        style={{ backgroundImage: "url('https://plus.unsplash.com/premium_photo-1781710760389-dbc993cf7e0e?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
      >
        <div className="container page-hero-inner">
          <span className="eyebrow">Rooms</span>
          <h1 className="display-4">A Family Home, Kept as Found</h1>
        </div>
      </section>

      <JaaliBand />

      {/* Our story */}
      <section className="section bg-ivory">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <span className="eyebrow">Our Story</span>
              <h2 className="mb-4">From Merchant House to Guesthouse</h2>
              <p className="mb-3">
                Lorem Ipsum has belonged to the same family since the house
                was built in 1889. What started as a private residence for a
                cloth merchant became, over four generations, a home that
                simply grew large enough to share.
              </p>
              <p className="mb-0">
                Rather than sell or modernise, the family chose restoration:
                bringing in conservation architects to repair the original
                frescoes and stonework, while quietly adding plumbing,
                wiring, and nineteen guest rooms behind the same walls.
              </p>
            </div>
            <div className="col-lg-6 order-lg-1">
              <Image
                src="https://plus.unsplash.com/premium_photo-1723200799223-0095f042decb?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Lorem Ipsum archway"
                width={900}
                height={700}
                className="img-fluid"
                style={{ objectFit: "cover", width: "100%", height: "auto" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section--tight bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">A Brief History</span>
            <h2>Four Generations, In Order</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="timeline">
                {timeline.map((item) => (
                  <div className="timeline-item" key={item.year}>
                    <div className="timeline-year">{item.year}</div>
                    <h3 className="h5 mt-1 mb-2">{item.title}</h3>
                    <p className="text-muted mb-0">{item.text}</p>
                    <p className="text-muted mb-0">{item.subtext}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-indigo section section--tight">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">What Guides Us</span>
            <h2>House Rules We Wrote Ourselves</h2>
          </div>
          <div className="row g-4">
            {values.map((v) => (
              <div className="col-md-4" key={v.title}>
                <div className="text-center px-3">
                  <i className={`bi ${v.icon} text-brass display-5 mb-3 d-block`}></i>
                  <h3 className="h5">{v.title}</h3>
                  <p className="opacity-75 mb-0">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-ivory">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">Meet the Family</span>
            <h2>The People Behind the Courtyard</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {team.map((member) => (
              <div className="col-md-4 col-sm-6" key={member.name}>
                <div className="card card-hotel h-100 text-center">
                  <Image
                    src={member.img}
                    alt={member.name}
                    width={400}
                    height={500}
                    className="card-img-top"
                    style={{ height: "320px" }}
                  />
                  <div className="card-body">
                    <h3 className="h5 mb-1">{member.name}</h3>
                    <p className="text-muted small mb-0">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
