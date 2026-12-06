import {
  FaStore,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h3 className="text-white fw-bold">
              <span className="me-2">
                <FaStore />
              </span>
              NOVA STORE
            </h3>

            <p>
              Your destination for premium electronics and
              the latest technology products.
            </p>

            <div className="social-icons">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/shop">Products</Link>
          </div>

          <div className="col-md-4">
            <h5>Customer Support</h5>
            <a href="mailto:support@novastore.com">Contact Us</a>
            <a href="/">Shipping Policy</a>
            <a href="/">Privacy Policy</a>
          </div>
        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 NOVA STORE. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

