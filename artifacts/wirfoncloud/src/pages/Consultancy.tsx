import { Link } from "wouter";
import VideoCarousel from "@/components/VideoCarousel";
import TwoColImage from "@/components/TwoColImage";

const services = [
  { icon: "fa-cloud-arrow-up", title: "Cloud Migration", text: "Seamlessly move your infrastructure and applications to the cloud." },
  { icon: "fa-users-gear", title: "Team Upskilling", text: "Empower your team with the cloud skills they need to succeed." },
  { icon: "fa-brain", title: "AI", text: "Leverage artificial intelligence to drive smarter business decisions." },
  { icon: "fa-shield-halved", title: "Security", text: "Protect your cloud environment with robust security frameworks." },
];

const testimonials = [
  { src: "https://www.youtube.com/embed/aByknzTTOaY", title: "AWS Deep Dive on Amazon S3", caption: "AWS Deep Dive on Amazon S3" },
  { src: "https://www.youtube.com/embed/n4qHUXrRcds", title: "AWS re:Invent Recap", caption: "AWS re:Invent Recap at WirfonCloud" },
  // REPLACE WITH THIRD TESTIMONIAL VIDEO
  { src: "https://www.youtube.com/embed/aByknzTTOaY", title: "WirfonCloud Testimonial", caption: "WirfonCloud Client Story" },
];

export default function Consultancy() {
  return (
    <>
      <section className="section">
        <div className="container two-col">
          <div className="col-image">
            <TwoColImage
              src="/images/shutterstock_1405194650.jpg"
              alt="Woman with digital globe"
              fallbackLabel="Strategic cloud consulting"
            />
          </div>
          <div className="col-text">
            <h1>WirfonCloud Consultancy</h1>
            <p>
              Our certified and experienced consultants provide strategic guidance and practical solutions to help you
              navigate your cloud journey. From infrastructure design to application architecture, security, and cost
              optimization, we tailor our services to meet your specific needs.
            </p>
            <Link href="/about#contact" className="btn btn-primary">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="cards-grid services-grid">
            {services.map((s) => (
              <div key={s.title} className="card service-card">
                <div className="service-icon"><i className={`fa-solid ${s.icon}`} /></div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <VideoCarousel slides={testimonials} />
        </div>
      </section>
    </>
  );
}
