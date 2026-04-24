import { useState } from "react";

interface VideoSlide {
  src: string;
  caption: string;
  title: string;
}

export default function VideoCarousel({ slides }: { slides: VideoSlide[] }) {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  return (
    <div className="video-carousel">
      <button className="carousel-arrow prev" aria-label="Previous testimonial" onClick={prev}>
        <i className="fa-solid fa-chevron-left" />
      </button>
      <div className="carousel-track">
        {slides.map((s, i) => (
          <div key={i} className={"carousel-slide" + (i === index ? " active" : "")}>
            <div className="video-wrap">
              <iframe src={s.src} title={s.title} allowFullScreen />
            </div>
            <p className="caption">{s.caption}</p>
          </div>
        ))}
      </div>
      <button className="carousel-arrow next" aria-label="Next testimonial" onClick={next}>
        <i className="fa-solid fa-chevron-right" />
      </button>
    </div>
  );
}
