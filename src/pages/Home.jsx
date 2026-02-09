import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'

const features = [
  { icon: '\u270E', title: 'Whiteboard Spaces', description: 'Brainstorm and sketch your ideas on our floor-to-ceiling whiteboards. Perfect for design sprints and collaborative sessions.' },
  { icon: '\uD83D\uDCBB', title: 'Rentable Workstations', description: 'High-performance PCs loaded with Adobe Creative Suite, Figma, Sketch, and other industry-standard design software.' },
  { icon: '\u2615', title: 'Artisan Coffee', description: 'Fuel your creativity with our carefully crafted specialty drinks and delicious food made with locally sourced ingredients.' },
  { icon: '\uD83D\uDD14', title: 'Fast WiFi', description: 'Enterprise-grade internet connectivity ensures your large files upload quickly and video calls stay crystal clear.' },
  { icon: '\uD83D\uDC65', title: 'Community Events', description: 'Join our weekly design critiques, workshops, and networking events. Connect with fellow designers and grow together.' },
  { icon: '\uD83D\uDD12', title: 'Private Rooms', description: 'Book our private meeting rooms for client presentations, team meetings, or focused deep work sessions.' },
]

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Where <span>Creativity</span> Meets Coffee</h1>
            <p>A unique cafe experience designed for designers. Enjoy premium coffee while working in our creative spaces equipped with whiteboards, rentable PCs, and professional design software.</p>
            <Link to="/about" className="btn btn-primary">Explore Our Spaces</Link>
            <Link to="/menu" className="btn btn-secondary">View Menu</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Designers Love Us</h2>
            <p>We've created the perfect environment for creative minds to thrive, collaborate, and create amazing work.</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&q=80" alt="Modern creative workspace with natural lighting" />
            </div>
            <div className="about-content">
              <h2>Creative Spaces Designed for You</h2>
              <p>At Cafe Ibizicus, we understand that designers need more than just a table and a chair. We've crafted environments that inspire creativity and boost productivity.</p>
              <ul>
                <li>Open collaborative areas with natural lighting</li>
                <li>Quiet focus zones for deep work</li>
                <li>Standing desk options available</li>
                <li>Ergonomic seating throughout</li>
                <li>Color-accurate monitors for precise work</li>
              </ul>
              <Link to="/about" className="btn btn-primary">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Create Something Amazing?"
        subtitle="Visit us today and experience the perfect blend of creativity and comfort."
        buttonText="Get Directions"
        buttonTo="/contact"
      />
    </>
  )
}

export default Home
