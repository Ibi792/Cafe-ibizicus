function TeamMemberCard({ avatar, name, role, description }) {
  return (
    <div className="team-member">
      <div className="team-avatar">{avatar}</div>
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <p>{description}</p>
    </div>
  )
}

export default TeamMemberCard
