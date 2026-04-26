import { Link } from "wouter";
import HeroSlider from "@/components/HeroSlider";
import VideoCarousel from "@/components/VideoCarousel";
import TwoColImage from "@/components/TwoColImage";

const testimonials = [
  { src: "https://www.youtube.com/embed/aByknzTTOaY", title: "AWS Deep Dive on Amazon S3", caption: "AWS Deep Dive on Amazon S3" },
  { src: "https://www.youtube.com/embed/n4qHUXrRcds", title: "AWS re:Invent Recap", caption: "AWS re:Invent Recap at WirfonCloud" },
  // REPLACE WITH THIRD TESTIMONIAL VIDEO
  { src: "https://www.youtube.com/embed/aByknzTTOaY", title: "WirfonCloud Testimonial", caption: "WirfonCloud Client Story" },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="section">
        <div className="container two-col">
          <div className="col-text">
            <h2>Transform Your Career with Cloud Skills</h2>
            <p>
              At WirfonCloud, our comprehensive training programs equip you with the knowledge and skills needed to thrive in
              the cloud. Led by industry experts, our hands-on sessions ensure you are more than certified — you are
              well-prepared to leverage cloud technologies, with a special emphasis on AWS.
            </p>
            <Link href="/academy" className="btn btn-primary">Learn More</Link>
          </div>
          <div className="col-image">
            <TwoColImage
              src="/images/phoneshutterstock_133514576.jpg"
              alt="Phone with cloud technology graphic"
              fallbackLabel="Cloud training in your pocket"
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col reverse">
          <div className="col-image">
            <TwoColImage
              src="/images/shutterstock_1405194650.jpg"
              alt="Woman interacting with a digital globe"
              fallbackLabel="Strategic cloud consulting"
            />
          </div>
          <div className="col-text">
            <h2>Strategic Cloud Consulting Tailored for You</h2>
            <p>
              Our certified and experienced consultants provide strategic guidance and practical solutions. From
              infrastructure design to application architecture, security, and cost optimization, we tailor our services to
              your specific needs.
            </p>
            <Link href="/consultancy" className="btn btn-primary">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <VideoCarousel slides={testimonials} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Our Partners</h2>
          {/* REPLACE WITH REAL PARTNER LOGOS AND LINKS */}
          <div className="partners-row">
            <a href="#" className="partner"><div className="partner-logo">Partner 1</div></a>
            <a href="#" className="partner"><div className="partner-logo">Partner 2</div></a>
            <a href="#" className="partner"><div className="partner-logo">Partner 3</div></a>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container text-center">
          <h2>Ready to Get Started?</h2>
          <p>Book a free appointment with our team via Google Calendar or connect with us on LinkedIn.</p>
          <div className="cta-buttons">
            <a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book Appointment
            </a>
            <a
              href="https://www.linkedin.com/company/wirfoncloud/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
