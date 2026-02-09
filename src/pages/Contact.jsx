import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'

const faqItems = [
  { question: 'Do I need to reserve a workstation?', answer: 'Walk-ins are welcome, but we recommend reserving during peak hours (10 AM - 6 PM weekdays) to guarantee availability.' },
  { question: 'What software is included?', answer: 'All Adobe Creative Suite apps, Figma, Sketch, Blender, Visual Studio Code, and more. Full list available at the cafe.' },
  { question: 'Can I bring my own device?', answer: 'Absolutely! We have plenty of comfortable seating with power outlets and fast WiFi for those who prefer their own setup.' },
  { question: 'Do you host private events?', answer: 'Yes! Our event space accommodates up to 50 people. Contact us for custom event packages and catering options.' },
  { question: 'Is there parking available?', answer: 'Street parking is available, and there\'s a public parking garage one block away. We also have bike racks out front.' },
  { question: 'Do you offer gift cards?', answer: 'Yes! Gift cards are available in any amount and can be used for food, drinks, or workstation rentals.' },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch, find our location, or book a space for your next creative session."
      />

      {/* Contact Section */}
      <section>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Have questions about our spaces, want to book a private room, or just want to say hello? We'd love to hear from you.</p>

              <div className="contact-item">
                <div className="contact-icon">{'\uD83D\uDCCD'}</div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <p>123 Design District<br />Creative City, CC 12345</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">{'\uD83D\uDCDE'}</div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <p>(555) 123-4567</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">{'\u2709'}</div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <p>hello@cafeibizicus.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">{'\uD83D\uDCAC'}</div>
                <div className="contact-text">
                  <h4>Social</h4>
                  <p>@cafeibizicus on all platforms</p>
                </div>
              </div>

              <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Hours of Operation</h3>
              <table className="hours-table">
                <tbody>
                  <tr>
                    <td>Monday - Friday</td>
                    <td>7:00 AM - 10:00 PM</td>
                  </tr>
                  <tr>
                    <td>Saturday</td>
                    <td>8:00 AM - 11:00 PM</td>
                  </tr>
                  <tr>
                    <td>Sunday</td>
                    <td>8:00 AM - 8:00 PM</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="contact-form">
              <h3 style={{ marginBottom: '1.5rem' }}>Send Us a Message</h3>
              {submitted && (
                <p style={{ color: 'var(--coffee-light)', fontWeight: 600, marginBottom: '1rem' }}>
                  Thank you! Your message has been sent.
                </p>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="John Designer" required value={formData.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="john@example.com" required value={formData.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" name="subject" required value={formData.subject} onChange={handleChange}>
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="booking">Space Booking</option>
                    <option value="membership">Membership Info</option>
                    <option value="events">Event Hosting</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Tell us what's on your mind..." required value={formData.message} onChange={handleChange}></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Location Image */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Find Us</h2>
            <p>Located in the heart of the Design District, with easy access to public transit and parking.</p>
          </div>
          <div className="location-image">
            <img src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&h=400&fit=crop&q=80" alt="Cafe storefront exterior" />
            <div className="location-overlay">
              <p className="location-address">123 Design District, Creative City</p>
              <p className="location-note">Located on the corner of Creativity Ave & Design Street</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions about Cafe Ibizicus.</p>
          </div>
          <div className="features-grid">
            {faqItems.map((item, index) => (
              <div key={index} className="feature-card faq-card">
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Visit?"
        subtitle="Drop by anytime during our opening hours. We can't wait to meet you!"
        buttonText="View Our Menu"
        buttonTo="/menu"
      />
    </>
  )
}

export default Contact
