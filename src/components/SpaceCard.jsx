function SpaceCard({ image, imageAlt, title, description, features }) {
  return (
    <div className="space-card">
      <div className="space-image">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="space-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="space-features">
          {features.map((feature, index) => (
            <span key={index} className="space-feature">{feature}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SpaceCard
