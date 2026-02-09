import { Link } from 'react-router-dom'

function CTASection({ title, subtitle, buttonText, buttonTo }) {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <Link to={buttonTo} className="btn btn-primary">{buttonText}</Link>
      </div>
    </section>
  )
}

export default CTASection
