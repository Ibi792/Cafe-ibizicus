function FeatureCard({ icon, title, description, children }) {
  return (
    <div className="feature-card">
      {icon && <div className="feature-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  )
}

export default FeatureCard
