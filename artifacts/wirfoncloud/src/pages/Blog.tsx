import { useState, FormEvent } from "react";

const posts = [
  {
    date: "August 12, 2025",
    title: "Getting Started with AWS Solutions Architect",
    text: "Your roadmap to passing the SAA-C03 exam, told by engineers who've done it.",
    image: "https://picsum.photos/seed/aws/600/300",
  },
  {
    date: "July 30, 2025",
    title: "Cloud Cost Optimization: 7 Wins for Week One",
    text: "Quick, low-risk changes to start trimming your AWS bill in your first week.",
    image: "https://picsum.photos/seed/cloud/600/300",
  },
  {
    date: "July 15, 2025",
    title: "From Helpdesk to Cloud Engineer in 12 Months",
    text: "How a WirfonCloud alumni used our learning paths to land their first cloud role.",
    image: "https://picsum.photos/seed/engineer/600/300",
  },
];

export default function Blog() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setSubscribed(true);
  }

  return (
    <>
      <section className="section newsletter-section">
        <div className="container narrow text-center">
          <h1>Stay in the Loop</h1>
          <p>Subscribe to our newsletter for the latest cloud news, tutorials, and event invites.</p>
          {/* WIRE UP TO EMAIL AUTOMATION SERVICE OF CHOICE e.g. Mailchimp */}
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input type="email" name="email" placeholder="your@email.com" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
          {subscribed && (
            <div className="form-status success" style={{ maxWidth: 480, margin: "1rem auto 0" }}>
              Thank you for subscribing! We'll be in touch.
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <a
            href="https://www.linkedin.com/company/wirfoncloud/"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-banner"
          >
            <i className="fa-brands fa-linkedin" />
            <span>Follow us on LinkedIn for the latest updates</span>
            <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Latest Posts</h2>
          <div className="cards-grid">
            {posts.map((p) => (
              <article key={p.title} className="card blog-card">
                <img className="blog-thumb" src={p.image} alt={p.title} loading="lazy" />
                <div className="blog-body">
                  <span className="blog-date">{p.date}</span>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                  <a href="#" className="btn btn-outline btn-sm">Read More</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
