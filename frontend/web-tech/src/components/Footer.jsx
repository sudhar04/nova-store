import {
  FaStore,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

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
              <FaFacebook />
              <FaInstagram />
              <FaTwitter />
            </div>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <a href="#">Home</a>
            <a href="#products">Shop</a>
            <a href="#products">Products</a>
          </div>

          <div className="col-md-4">
            <h5>Customer Support</h5>
            <a href="#">Contact Us</a>
            <a href="#">Shipping Policy</a>
            <a href="#">Privacy Policy</a>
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
