
export function UserCard({ user }) {
  const { title, first, last } = user.name;
  return (
    <div className="user-card">
      <img
        className="user-card__avatar"
        src={user.picture.large}
        alt={`${first} ${last}`}
      />
      <div className="user-card__info">
        <h2 className="user-card__name">
          {title} {first} {last}
        </h2>
        <p className="user-card__email">{user.email}</p>
        <p className="user-card__location">
          📍 {user.location.city}, {user.location.country}
        </p>
        <p className="user-card__phone">📞 {user.phone}</p>
      </div>
    </div>
  );
}