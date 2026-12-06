
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="nova-hero container">
      <div className="nova-hero-banner">
        <div className="nova-hero-content">
          <span className="nova-hero-tag">
            NEW COLLECTION 2026
          </span>

          <h1>
            Upgrade Your
            <span> Tech Lifestyle</span>
          </h1>

          <p>
            Discover the latest laptops, smartphones,
            headphones, smartwatches and accessories.
          </p>

          <a href="#products" className="btn btn-primary btn-lg">
            Shop Now
            <FaArrowRight className="ms-2" />
          </a>
        </div>

        <div className="nova-hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200"
            alt="Latest laptops and technology products"
            className="nova-hero-image"
          />
        </div>
      </div>

      <div className="nova-hero-dots" aria-label="Banner indicator">
        <span className="active"></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
};

export default Hero;

