import PageHeader from '../components/PageHeader'
import MenuItemCard from '../components/MenuItemCard'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'

const coffeeItems = [
  { image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=250&fit=crop&q=80', imageAlt: 'Espresso shot', title: 'The Wireframe', price: '$4.50', description: 'Classic espresso shot. Bold, clean, and to the point. The foundation of great design and great coffee.' },
  { image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=250&fit=crop&q=80', imageAlt: 'Vanilla latte', title: 'The Prototype', price: '$5.50', description: 'Our signature latte with house-made vanilla and a hint of cinnamon. Smooth iteration of perfection.' },
  { image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=250&fit=crop&q=80', imageAlt: 'Layered cold brew', title: 'The Gradient', price: '$6.00', description: 'Layered cold brew with oat milk and caramel. A beautiful color transition you can drink.' },
  { image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=250&fit=crop&q=80', imageAlt: 'Latte art cappuccino', title: 'The Mockup', price: '$5.00', description: 'Cappuccino with artisan latte art. Request your favorite design shape with your order.' },
  { image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=250&fit=crop&q=80', imageAlt: 'Chocolate mocha', title: 'The Pixel Perfect', price: '$6.50', description: 'Mocha with dark chocolate and espresso. Precision crafted for the detail-oriented designer.' },
  { image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=250&fit=crop&q=80', imageAlt: 'Triple shot latte', title: 'The All-Nighter', price: '$7.00', description: 'Triple shot latte with extra foam. For those deadline crunch sessions when you need maximum fuel.' },
]

const teaItems = [
  { image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&h=250&fit=crop&q=80', imageAlt: 'Matcha latte', title: 'The Zen Mode', price: '$4.00', description: 'Ceremonial grade matcha latte. Find your focus and enter the flow state.' },
  { image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=250&fit=crop&q=80', imageAlt: 'Iced green tea', title: 'The Refresh', price: '$3.50', description: 'Iced green tea with honey and lemon. Light and revitalizing for afternoon slumps.' },
  { image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=250&fit=crop&q=80', imageAlt: 'Golden turmeric latte', title: 'The Golden Ratio', price: '$5.50', description: 'Turmeric golden milk latte. Perfectly proportioned for health-conscious creatives.' },
  { image: 'https://images.unsplash.com/photo-1560526860-1f0e56046c85?w=400&h=250&fit=crop&q=80', imageAlt: 'Blueberry refresher', title: 'The Creative Boost', price: '$6.00', description: 'Blueberry lavender refresher. Antioxidant-rich and inspiration-inducing.' },
]

const foodItems = [
  { image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=250&fit=crop&q=80', imageAlt: 'Avocado toast', title: 'The Artboard', price: '$12.00', description: 'Avocado toast on sourdough with cherry tomatoes, microgreens, and everything seasoning.' },
  { image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=250&fit=crop&q=80', imageAlt: 'Club sandwich', title: 'The Layer Cake', price: '$14.00', description: 'Stacked club sandwich with turkey, bacon, lettuce, tomato, and herb aioli.' },
  { image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=250&fit=crop&q=80', imageAlt: 'Grain bowl', title: 'The Grid System', price: '$13.00', description: 'Organized grain bowl with quinoa, roasted vegetables, feta, and lemon tahini dressing.' },
  { image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&h=250&fit=crop&q=80', imageAlt: 'Caprese panini', title: 'The Component', price: '$11.00', description: 'Caprese panini with fresh mozzarella, tomatoes, basil, and balsamic glaze.' },
  { image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop&q=80', imageAlt: 'Fresh salad', title: 'The Blueprint', price: '$15.00', description: 'Build-your-own salad. Choose your base, proteins, toppings, and dressing.' },
  { image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=250&fit=crop&q=80', imageAlt: 'Seasonal soup', title: 'The Iteration', price: '$8.00', description: 'Rotating seasonal soup. Check with our baristas for today\'s creative combination.' },
]

const pastryItems = [
  { image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=250&fit=crop&q=80', imageAlt: 'Butter croissant', title: 'Butter Croissant', price: '$4.50', description: 'Flaky, golden, and impossibly buttery. Classic French perfection.' },
  { image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=250&fit=crop&q=80', imageAlt: 'Blueberry muffin', title: 'Blueberry Muffin', price: '$4.00', description: 'Bursting with fresh blueberries and topped with a crunchy streusel.' },
  { image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=250&fit=crop&q=80', imageAlt: 'Chocolate chip cookies', title: 'Chocolate Chip Cookie', price: '$3.50', description: 'Warm, chewy, with pools of melted dark chocolate. Debugging fuel.' },
  { image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&h=250&fit=crop&q=80', imageAlt: 'Energy bites', title: 'Energy Bites', price: '$5.00', description: 'Oats, almond butter, honey, and dark chocolate. Pack of 4 power-packed bites.' },
]

const workstationTiers = [
  { icon: '\uD83D\uDD51', title: 'Hourly Pass', description: '$15/hour for full workstation access including all software and peripherals.', price: '$15/hr' },
  { icon: '\uD83C\uDF1E', title: 'Day Pass', description: 'Full day access (8 hours) with complimentary coffee and priority seating.', price: '$80/day' },
  { icon: '\uD83D\uDCC5', title: 'Monthly Membership', description: 'Unlimited access, reserved desk option, and 20% off all food and drinks.', price: '$350/mo' },
]

function Menu() {
  return (
    <>
      <PageHeader
        title="Our Menu"
        subtitle="Fuel your creativity with our artisan coffee, fresh food, and designer-inspired specialty drinks."
      />

      {/* Coffee & Espresso */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2>Coffee & Espresso</h2>
            <p>Crafted with care using ethically sourced beans roasted locally.</p>
          </div>
          <div className="menu-grid">
            {coffeeItems.map((item, index) => (
              <MenuItemCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Tea & Specialty Drinks */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Tea & Specialty Drinks</h2>
            <p>Not a coffee person? We've got you covered with premium alternatives.</p>
          </div>
          <div className="menu-grid">
            {teaItems.map((item, index) => (
              <MenuItemCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Food */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2>Food</h2>
            <p>Fresh, wholesome options to keep you energized throughout the day.</p>
          </div>
          <div className="menu-grid">
            {foodItems.map((item, index) => (
              <MenuItemCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Pastries & Snacks */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Pastries & Snacks</h2>
            <p>Sweet and savory treats baked fresh daily.</p>
          </div>
          <div className="menu-grid">
            {pastryItems.map((item, index) => (
              <MenuItemCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Workstation Rental */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2>Workstation Rental</h2>
            <p>Professional design workstations available by the hour or day.</p>
          </div>
          <div className="features-grid">
            {workstationTiers.map((tier, index) => (
              <FeatureCard key={index} icon={tier.icon} title={tier.title} description={tier.description}>
                <p className="price" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>{tier.price}</p>
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Order?"
        subtitle="Visit us today or call ahead for pickup orders."
        buttonText="Find Us"
        buttonTo="/contact"
      />
    </>
  )
}

export default Menu
