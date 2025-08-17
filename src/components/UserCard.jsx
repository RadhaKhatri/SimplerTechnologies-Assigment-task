export default function UserCard({ name, email }) {
  return (
    <div className="card usercard">
      <div className="avatar" aria-hidden="true">{name ? name[0]?.toUpperCase() : '?'}</div>
      <div>
        <p className="user-name">{name || 'No name'}</p>
        <p className="user-email">{email || 'No email'}</p>
      </div>
    </div>
  )
}