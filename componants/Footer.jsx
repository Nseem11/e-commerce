import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

    

        {/* Links */}
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Watches</a></li>
            <li><a href="#">Apparel</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Home</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Order Tracking</a></li>
            <li><a href="#">Size Guide</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Sustainability</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>Stay in the loop</h4>
          <p>New drops and curated edits, straight to your inbox.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="your@email.com" />
            <button>→</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} archaus. All rights reserved.</span>
        <div className="footer-payments">
          <span>VISA</span>
          <span>MC</span>
          <span>AMEX</span>
          <span>PayPal</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

