interface Course {
  title: string;
  description: string;
}

const fundamentals: Course[] = [
  {
    title: "Linux",
    description:
      "Master the Linux command line, file system, permissions, and shell scripting — the foundation of cloud infrastructure.",
  },
  {
    title: "Networking",
    description: "Understand TCP/IP, subnetting, routing, DNS, and the network fundamentals every cloud engineer needs.",
  },
  {
    title: "Python",
    description: "Build automation scripts and cloud tooling with Python — from basics to working with cloud SDKs.",
  },
];

const intermediate: Course[] = [
  {
    title: "AWS Practitioner",
    description: "Lay the groundwork for your AWS journey and prepare for the Cloud Practitioner certification.",
  },
  {
    title: "AWS Solutions Architect",
    description: "Design resilient, scalable, and cost-effective architectures on AWS — and earn the SAA certification.",
  },
  {
    title: "Ansible",
    description: "Automate configuration management and application deployment with Ansible playbooks and roles.",
  },
  {
    title: "Terraform",
    description: "Provision infrastructure as code across AWS and beyond using HashiCorp Terraform.",
  },
];

const paths: { title: string; description: string; subject: string }[] = [
  {
    title: "DevOps Engineer",
    description: "A guided path from Linux and Git through CI/CD, Docker, Kubernetes, and infrastructure as code.",
    subject: "Interest in DevOps Engineer Path",
  },
  {
    title: "Cloud Engineer",
    description: "Become a confident AWS cloud engineer — networking, compute, storage, security, and architecture.",
    subject: "Interest in Cloud Engineer Path",
  },
  {
    title: "Cyber Security",
    description: "Learn cloud security fundamentals, identity and access, encryption, and threat detection.",
    subject: "Interest in Cyber Security Path",
  },
];

function CourseCard({ course }: { course: Course }) {
  return (
    <div className="card">
      <h4>{course.title}</h4>
      <p>{course.description}</p>
      <div className="card-actions">
        <a href="#" className="btn btn-outline btn-sm">Preview</a>
        <a
          href={`mailto:contact@wirfoncloud.com?subject=Sign%20up%20for%20${encodeURIComponent(course.title)}`}
          className="btn btn-primary btn-sm"
        >
          Sign Up
        </a>
      </div>
    </div>
  );
}

export default function Academy() {
  return (
    <>
      <section
        className="page-banner"
        style={{
          backgroundImage:
            "linear-gradient(rgba(1,153,239,0.7), rgba(0,95,163,0.85)), url('/images/IMG_20230625_133031_342.jpg'), linear-gradient(135deg, #0199ef 0%, #003d6b 100%)",
        }}
      >
        <div className="container">
          <h1>WirfonCloud Academy</h1>
          <p>Your gateway to a cloud computing career.</p>
        </div>
      </section>

      <section id="courses" className="section anchor-section">
        <div className="container">
          <h2 className="section-title">Courses</h2>
          <h3 className="group-title">Fundamentals of IT</h3>
          <div className="cards-grid">
            {fundamentals.map((c) => <CourseCard key={c.title} course={c} />)}
          </div>
          <h3 className="group-title">Intermediate to Advanced</h3>
          <div className="cards-grid">
            {intermediate.map((c) => <CourseCard key={c.title} course={c} />)}
          </div>
        </div>
      </section>

      <section id="learning-paths" className="section section-alt anchor-section">
        <div className="container">
          <h2 className="section-title">Learning Paths</h2>
          <div className="cards-grid">
            {paths.map((p) => (
              <div key={p.title} className="card">
                <h4>{p.title}</h4>
                <p>{p.description}</p>
                <a
                  href={`mailto:contact@wirfoncloud.com?subject=${encodeURIComponent(p.subject)}`}
                  className="btn btn-primary btn-sm"
                >
                  Register Your Interest
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="more" className="section anchor-section">
        <div className="container">
          <h2 className="section-title">More</h2>
          <div className="text-center">
            {/* REPLACE HREF WITH REAL DISCORD INVITE LINK */}
            <a href="#" className="btn btn-primary btn-lg">
              <i className="fa-brands fa-discord" /> Join WirfonCloud Community on Discord
            </a>
          </div>

          <h3 className="group-title">Testimonials</h3>
          <div className="testimonials-grid">
            <div className="video-card">
              <div className="video-wrap">
                <iframe src="https://www.youtube.com/embed/aByknzTTOaY" title="AWS Deep Dive" allowFullScreen />
              </div>
              <p className="caption">AWS Deep Dive on Amazon S3</p>
            </div>
            <div className="video-card">
              <div className="video-wrap">
                <iframe src="https://www.youtube.com/embed/n4qHUXrRcds" title="re:Invent Recap" allowFullScreen />
              </div>
              <p className="caption">AWS re:Invent Recap at WirfonCloud</p>
            </div>
            <div className="quote-card">
              <i className="fa-solid fa-quote-left" />
              <p>
                "WirfonCloud's training gave me the confidence and the skills to land my first cloud role. The hands-on
                labs make all the difference."
              </p>
              <div className="quote-author">
                <div className="avatar-placeholder" />
                <span>Alumni Name</span>
              </div>
            </div>
            <div className="quote-card">
              <i className="fa-solid fa-quote-left" />
              <p>
                "The mentorship and community at WirfonCloud accelerated my career change into cloud engineering by
                months."
              </p>
              <div className="quote-author">
                <div className="avatar-placeholder" />
                <span>Alumni Name</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
