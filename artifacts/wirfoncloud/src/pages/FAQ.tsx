import { useState } from "react";

const faqs = [
  {
    q: "What types of training courses does WirfonCloud offer?",
    a: "WirfonCloud offers a wide range of training courses in various areas of cloud computing, including AWS fundamentals, Linux fundamentals, networking fundamentals, AWS architecture, and SCRUM. We also provide coaching and mentoring services for individuals starting their cloud journey.",
  },
  {
    q: "Who can benefit from WirfonCloud's training services?",
    a: "Our training services are designed to benefit individuals from all backgrounds, whether they are complete beginners or experienced professionals. We welcome anyone who is eager to learn and build a career in cloud computing.",
  },
  {
    q: "Are the training courses suitable for individuals without a technical background?",
    a: "Absolutely! Our courses are designed to cater to individuals with diverse backgrounds. We believe that cloud computing should be accessible to everyone, regardless of their technical expertise. Our trainers provide comprehensive explanations and hands-on exercises to ensure a clear understanding of the concepts.",
  },
  {
    q: "Can I receive a certificate upon completing a training course?",
    a: "Yes, upon successful completion of our training courses, you will receive a certificate of completion. Our courses are designed to prepare individuals for industry-recognized certifications, such as AWS certifications, which can further enhance your professional credentials.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section
        className="page-banner"
        style={{ background: "linear-gradient(135deg, #0199ef 0%, #005fa3 100%)" }}
      >
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about WirfonCloud training and consulting.</p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="accordion">
            {faqs.map((item, i) => {
              const open = openIndex === i;
              return (
                <div key={i} className={"accordion-item" + (open ? " open" : "")}>
                  <button
                    className="accordion-trigger"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : i)}
                  >
                    <span>{item.q}</span>
                    <i className="fa-solid fa-plus" />
                  </button>
                  <div className="accordion-content">
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
