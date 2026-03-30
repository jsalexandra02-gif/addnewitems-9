function Villager(props) {
  const { villager, onDelete, onDuplicate } = props
  const personalityClass = villager.personality
    ? villager.personality.toLowerCase()
    : ""

  return (
    <article className={`villager-card ${personalityClass}`}>
      {villager.image && (
        <img
          src={villager.image}
          alt={villager.name}
          className="villager-image"
        />
      )}

      <div className="villager-info">
        <h2>{villager.name || "New Villager"}</h2>

        <ul>
          <li>
            <strong>Personality:</strong> {villager.personality || "N/A"}
          </li>
          <li>
            <strong>Species:</strong> {villager.species || "N/A"}
          </li>
          <li>
            <strong>Birthday:</strong> {villager.birthday || "N/A"}
          </li>
          <li>
            <strong>Catchphrase:</strong> "{villager.catchphrase || "N/A"}"
          </li>
          <li>
            <strong>Hobby:</strong> {villager.hobby || "N/A"}
          </li>
        </ul>

        <div className="button-row">
          <button
            className="duplicate-button"
            onClick={() => onDuplicate(villager.id)}
          >
            Duplicate
          </button>

          <button
            className="delete-button"
            onClick={() => onDelete(villager.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default Villager