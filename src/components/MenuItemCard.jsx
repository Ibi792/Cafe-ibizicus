function MenuItemCard({ image, imageAlt, title, price, description }) {
  return (
    <div className="menu-item">
      <div className="menu-item-image">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="menu-item-content">
        <div className="menu-item-header">
          <h3>{title}</h3>
          <span className="price">{price}</span>
        </div>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default MenuItemCard
