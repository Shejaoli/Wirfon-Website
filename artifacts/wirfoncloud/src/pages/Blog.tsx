import { useState, FormEvent } from "react";

const posts = [
  {
    date: "August 12, 2025",
    title: "Getting Started with AWS Solutions Architect",
    text: "Your roadmap to passing the SAA-C03 exam, told by engineers who've done it.",
    bg: "linear-gradient(135deg, #0199ef, #005fa3)",
  },
  {
    date: "July 30, 2025",
    title: "Cloud Cost Optimization: 7 Wins for Week One",
    text: "Quick, low-risk changes to start trimming your AWS bill in your first week.",
    bg: "linear-gradient(135deg, #005fa3, #003d6b)",
  },
  {
    date: "July 15, 2025",
    title: "From Helpdesk to Cloud Engineer in 12 Months",
    text: "How a WirfonCloud alumni used our learning paths to land their first cloud role.",
    bg: "linear-gradient(135deg, #0199ef, #003d6b)",
  },
];

export default function Blog() {
  const [status, setStatus] = useState<{ kind: "idle" | "submitting" | "success" | "error"; message?: string }>({ kind: "idle" });

  async function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email") }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus({ kind: "success", message: "You're subscribed! Watch your inbox for our next update." });
      form.reset();
    } catch {
      setStatus({
        kind: "error",
        message: "Subscription failed. Please try again or email contact@wirfoncloud.com.",
      });
    }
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
            <button type="submit" className="btn btn-primary" disabled={status.kind === "submitting"}>
              {status.kind === "submitting" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {status.kind === "success" && <div className="form-status success" style={{ maxWidth: 480, margin: "1rem auto 0" }}>{status.message}</div>}
          {status.kind === "error" && <div className="form-status error" style={{ maxWidth: 480, margin: "1rem auto 0" }}>{status.message}</div>}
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
                <div className="blog-thumb" style={{ background: p.bg }} />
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
