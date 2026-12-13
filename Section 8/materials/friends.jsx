{friends.length > 0 && (
  <ul className="friends-list">
    {friends.map((f, i) => (
      <li key={i} className="friends-list__item">
        <strong>{f.name}</strong> — {f.email}
      </li>
    ))}
  </ul>
)}