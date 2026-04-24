import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-name">WirfonCloud</span>
          <span className="brand-tagline-light">Let's rule the clouds</span>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/academy">Academy</Link></li>
            <li><Link href="/consultancy">Consultancy</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/about#contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Follow Us</h4>
          <ul className="social-icons">
            <li>
              <a href="https://www.linkedin.com/company/wirfoncloud/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in" />
              </a>
            </li>
            <li>
              <a href="https://twitter.com/JoinWirfonCloud" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="fa-brands fa-x-twitter" />
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/wirfoncloud" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f" />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@wirfoncloud" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <i className="fa-brands fa-youtube" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <span>&copy; 2025 WirfonCloud. All rights reserved.</span>
          <a href="mailto:contact@wirfoncloud.com">contact@wirfoncloud.com</a>
        </div>
      </div>
    </footer>
  );
}
