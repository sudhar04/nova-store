import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const slides = [
  {
    tag: "NEW COLLECTION 2026",
    title: "Upgrade Your",
    highlight: "Tech Lifestyle",
    description:
      "Discover the latest laptops, smartphones, headphones, smartwatches and accessories.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200",
    alt: "Latest technology products",
  },
  {
    tag: "POWERFUL PERFORMANCE",
    title: "Experience",
    highlight: "Next-Level Technology",
    description:
      "Explore powerful laptops and smart devices designed to make everyday life easier.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200",
    alt: "Modern workspace with technology",
  },
  {
    tag: "SMARTER EVERYDAY",
    title: "Discover Your",
    highlight: "Perfect Gadgets",
    description:
      "Find headphones, smartwatches and accessories that match your lifestyle.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200",
    alt: "Premium wireless headphones",
  },
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section className="nova-hero container">
      <div className="nova-hero-banner">
        <div className="nova-hero-content">
          <span className="nova-hero-tag">
            {slide.tag}
          </span>

          <h1>
            {slide.title}
            <span> {slide.highlight}</span>
          </h1>

          <p>{slide.description}</p>

          <a href="#products" className="btn btn-primary btn-lg">
            Shop Now
            <FaArrowRight className="ms-2" />
          </a>
        </div>

        <div className="nova-hero-image-wrapper">
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            className="nova-hero-image"
          />
        </div>
      </div>

      <div className="nova-hero-dots" aria-label="Banner navigation">
        {slides.map((item, index) => (
          <button
            key={item.tag}
            type="button"
            className={activeSlide === index ? "active" : ""}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show banner ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;


