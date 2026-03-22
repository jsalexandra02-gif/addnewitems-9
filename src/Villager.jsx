function Villager(props) {
  const { villager, onDelete, onDuplicate } = props
  const personalityClass = villager.personality.toLowerCase()

  return (
    <article className={`villager-card ${personalityClass}`}>
      <img
        src={villager.image}
        alt={villager.name}
        className="villager-image"
      />

      <div className="villager-info">
        <h2>{villager.name}</h2>

        <ul>
          <li>
            <strong>Personality:</strong> {villager.personality}
          </li>
          <li>
            <strong>Species:</strong> {villager.species}
          </li>
          <li>
            <strong>Birthday:</strong> {villager.birthday}
          </li>
          <li>
            <strong>Catchphrase:</strong> "{villager.catchphrase}"
          </li>
          <li>
            <strong>Hobby:</strong> {villager.hobby}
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