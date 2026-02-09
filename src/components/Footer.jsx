import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="logo logo-stacked">
              <span className="logo-cafe">cafe</span>
              <span className="logo-name">ibizicus</span>
            </div>
            <p>The premier creative workspace and cafe for designers. Where great ideas are brewed daily.</p>
            <div className="social-links">
              <a href="#" className="social-link">in</a>
              <a href="#" className="social-link">tw</a>
              <a href="#" className="social-link">ig</a>
              <a href="#" className="social-link">dr</a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <a href="#">Workstation Rental</a>
            <a href="#">Meeting Rooms</a>
            <a href="#">Design Workshops</a>
            <a href="#">Event Hosting</a>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>123 Design District</p>
            <p>Creative City, CC 12345</p>
            <p>hello@cafeibizicus.com</p>
            <p>(555) 123-4567</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Cafe Ibizicus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
