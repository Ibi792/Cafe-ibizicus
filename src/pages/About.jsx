import PageHeader from '../components/PageHeader'
import ValueCard from '../components/ValueCard'
import SpaceCard from '../components/SpaceCard'
import TeamMemberCard from '../components/TeamMemberCard'
import CTASection from '../components/CTASection'

const values = [
  { icon: '\uD83C\uDFA8', title: 'Creativity First', description: 'Every decision we make is designed to spark and support creative work. From our lighting to our furniture, it\'s all intentional.' },
  { icon: '\uD83E\uDD1D', title: 'Community', description: 'We believe in the power of connection. Our space is designed to foster collaboration and meaningful relationships.' },
  { icon: '\uD83C\uDF31', title: 'Sustainability', description: 'From our ethically sourced coffee to our recycled materials, we\'re committed to minimizing our environmental impact.' },
  { icon: '\u2B50', title: 'Excellence', description: 'We strive for excellence in everything - from the quality of our beverages to the performance of our workstations.' },
]

const spaces = [
  { image: 'https://images.unsplash.com/photo-1517502884422-41eae696c511?w=450&h=280&fit=crop&q=80', imageAlt: 'Whiteboard brainstorming zone', title: 'The Whiteboard Zone', description: 'An open area with floor-to-ceiling whiteboards, perfect for brainstorming sessions, design sprints, and visual thinking.', features: ['Markers Provided', 'Erasers', 'Standing Tables'] },
  { image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=450&h=280&fit=crop&q=80', imageAlt: 'Digital design workstation', title: 'Digital Studio', description: 'High-performance workstations with color-calibrated monitors, loaded with Adobe Creative Suite, Figma, Sketch, and more.', features: ['32GB RAM', '4K Displays', 'Wacom Tablets'] },
  { image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=450&h=280&fit=crop&q=80', imageAlt: 'Quiet focus workspace', title: 'Focus Pods', description: 'Semi-private booths designed for deep work. Acoustic panels ensure minimal distractions while you concentrate.', features: ['Sound Dampened', 'Power Outlets', 'Adjustable Lighting'] },
  { image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=450&h=280&fit=crop&q=80', imageAlt: 'Modern meeting room', title: 'Meeting Rooms', description: 'Professional meeting spaces for client presentations, team discussions, or video conferences with large displays.', features: ['65" Display', 'Video Conferencing', '8 Person Capacity'] },
  { image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=450&h=280&fit=crop&q=80', imageAlt: 'Minimalist cafe interior', title: 'The Commons', description: 'Our main cafe area with comfortable seating, great coffee, and a vibrant atmosphere perfect for casual work and networking.', features: ['Natural Light', 'Lounge Seating', 'Plants'] },
  { image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=450&h=280&fit=crop&q=80', imageAlt: 'Event and workshop space', title: 'Event Space', description: 'A flexible area for workshops, design critiques, meetups, and community events. Available for private bookings.', features: ['Projector', '50 Person Capacity', 'Microphone System'] },
]

const team = [
  { avatar: '\uD83D\uDC69', name: 'Maria Santos', role: 'Founder & Creative Director', description: 'Former UX designer with 15 years of experience. Maria dreamed up the concept of Cafe Ibizicus.' },
  { avatar: '\uD83D\uDC68', name: 'James Chen', role: 'Co-Founder & Operations', description: 'Coffee expert and operations guru. James ensures everything runs smoothly every day.' },
  { avatar: '\uD83D\uDC67', name: 'Aisha Patel', role: 'Head Barista', description: 'Award-winning barista who crafts the perfect cup. Her latte art is legendary among our regulars.' },
  { avatar: '\uD83D\uDC66', name: 'Tom Williams', role: 'Community Manager', description: 'Organizes events, workshops, and keeps our design community connected and thriving.' },
]

function About() {
  return (
    <>
      <PageHeader
        title="About Cafe Ibizicus"
        subtitle="Our story, mission, and the creative spaces we've built for designers like you."
      />

      {/* Our Story */}
      <section>
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2>Our Story</h2>
              <p>Cafe Ibizicus was born from a simple observation: designers needed a space that understood their unique workflow. Traditional cafes lacked the tools, and coworking spaces lacked the soul.</p>
              <p>Founded in 2020 by a team of designers and coffee enthusiasts, we set out to create a space where creativity flows as freely as our espresso. A place where you can sketch on whiteboards, access professional software, and fuel your work with exceptional coffee.</p>
              <p>Today, we're proud to be the creative home for hundreds of graphic designers, UI/UX professionals, architects, and digital artists who choose Cafe Ibizicus as their workspace of choice.</p>
            </div>
            <div className="about-image">
              <img src="/images/story.jpg" alt="Cafe Ibizicus storefront exterior at dusk with warm lighting" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do at Cafe Ibizicus.</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <ValueCard key={index} {...value} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Spaces */}
      <section>
        <div className="container">
          <div className="section-header">
            <h2>Our Creative Spaces</h2>
            <p>Thoughtfully designed environments for every type of creative work.</p>
          </div>
          <div className="spaces-grid">
            {spaces.map((space, index) => (
              <SpaceCard key={index} {...space} />
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Meet the Team</h2>
            <p>The passionate people behind Cafe Ibizicus.</p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <TeamMemberCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Come Visit Us"
        subtitle="Experience the perfect blend of creativity, community, and coffee."
        buttonText="Get Directions"
        buttonTo="/contact"
      />
    </>
  )
}

export default About
