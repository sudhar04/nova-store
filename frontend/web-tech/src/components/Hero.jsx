import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero-section container mt-4">
      <div className="row align-items-center">
        <div className="col-lg-6 hero-content">
          <span className="hero-tag">NEW COLLECTION 2026</span>

          <h1>
            Upgrade Your
            <span className="text-primary"> Tech Lifestyle</span>
          </h1>

          <p>
            Discover the latest laptops, smartphones, headphones,
            smartwatches and premium accessories.
          </p>

          <a href="#products" className="btn btn-primary btn-lg">
            Shop Now
            <span className="ms-2">
              <FaArrowRight />
            </span>
          </a>
        </div>

        <div className="col-lg-6 text-center">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900"
            alt="Latest technology products"
            className="hero-image img-fluid"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
