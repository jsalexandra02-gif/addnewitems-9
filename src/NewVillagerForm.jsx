import { useState } from "react"

function NewVillagerForm(props) {
  const emptyForm = {
    name: "",
    personality: "",
    species: "",
    birthday: "",
    catchphrase: "",
    hobby: "",
    image: "",
  }

  const [formData, setFormData] = useState(emptyForm)
  const [errorMessage, setErrorMessage] = useState("")

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleReset() {
    setFormData(emptyForm)
    setErrorMessage("")
  }

  function handleSubmit(event) {
    event.preventDefault()

    const filledFields = Object.values(formData).filter(
      (value) => value.trim() !== ""
    )

    if (filledFields.length < 2) {
      setErrorMessage("Please fill in at least two fields before submitting.")
      return
    }

    props.onAddVillager(formData)
    setFormData(emptyForm)
    setErrorMessage("")
  }

  return (
    <section className="form-section">
      <h2 className="form-heading">Add a New Villager</h2>

      <form className="villager-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Personality
          <input
            type="text"
            name="personality"
            value={formData.personality}
            onChange={handleChange}
          />
        </label>

        <label>
          Species
          <input
            type="text"
            name="species"
            value={formData.species}
            onChange={handleChange}
          />
        </label>

        <label>
          Birthday
          <input
            type="text"
            name="birthday"
            value={formData.birthday}
            onChange={handleChange}
          />
        </label>

        <label>
          Catchphrase
          <input
            type="text"
            name="catchphrase"
            value={formData.catchphrase}
            onChange={handleChange}
          />
        </label>

        <label>
          Hobby
          <input
            type="text"
            name="hobby"
            value={formData.hobby}
            onChange={handleChange}
          />
        </label>



        {errorMessage && <p className="form-error">{errorMessage}</p>}

        <div className="form-button-row">
          <button type="submit" className="submit-button">
            Add Villager
          </button>
          <button
            type="button"
            className="reset-button"
            onClick={handleReset}
          >
            Reset Form
          </button>
        </div>
      </form>
    </section>
  )
}

export default NewVillagerForm