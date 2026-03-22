import { useState } from "react"
import "./App.css"
import Villager from "./Villager"
import logo from "./assets/acnhvillagerhunting.png"

import anicottiImg from "./acnhvillagers/Anicotti.png"
import cherryImg from "./acnhvillagers/Cherry.png"
import daisyImg from "./acnhvillagers/Daisy.png"
import gayleImg from "./acnhvillagers/Gayle.png"
import hornsbyImg from "./acnhvillagers/Hornsby.png"
import leopoldImg from "./acnhvillagers/Leopold.png"
import pashminaImg from "./acnhvillagers/Pashmina.png"
import stellaImg from "./acnhvillagers/Stella.png"
import tangyImg from "./acnhvillagers/Tangy.png"
import tiaImg from "./acnhvillagers/Tia.png"

function App() {
  const initialVillagers = [
    {
      id: 1,
      name: "Anicotti",
      personality: "Peppy",
      species: "Mouse",
      birthday: "February 24",
      catchphrase: "cannoli",
      hobby: "Fashion",
      image: anicottiImg,
    },
    {
      id: 2,
      name: "Cherry",
      personality: "Sisterly",
      species: "Dog",
      birthday: "May 11",
      catchphrase: "what what",
      hobby: "Music",
      image: cherryImg,
    },
    {
      id: 3,
      name: "Daisy",
      personality: "Normal",
      species: "Dog",
      birthday: "November 16",
      catchphrase: "bow-WOW",
      hobby: "Education",
      image: daisyImg,
    },
    {
      id: 4,
      name: "Gayle",
      personality: "Normal",
      species: "Alligator",
      birthday: "May 17",
      catchphrase: "snacky",
      hobby: "Nature",
      image: gayleImg,
    },
    {
      id: 5,
      name: "Hornsby",
      personality: "Lazy",
      species: "Rhino",
      birthday: "March 20",
      catchphrase: "schnozzle",
      hobby: "Nature",
      image: hornsbyImg,
    },
    {
      id: 6,
      name: "Leopold",
      personality: "Smug",
      species: "Lion",
      birthday: "August 14",
      catchphrase: "lion cub",
      hobby: "Education",
      image: leopoldImg,
    },
    {
      id: 7,
      name: "Pashmina",
      personality: "Sisterly",
      species: "Goat",
      birthday: "December 26",
      catchphrase: "kidders",
      hobby: "Music",
      image: pashminaImg,
    },
    {
      id: 8,
      name: "Stella",
      personality: "Normal",
      species: "Sheep",
      birthday: "April 9",
      catchphrase: "baa-dabing",
      hobby: "Nature",
      image: stellaImg,
    },
    {
      id: 9,
      name: "Tangy",
      personality: "Peppy",
      species: "Cat",
      birthday: "June 17",
      catchphrase: "reeeeOWR",
      hobby: "Music",
      image: tangyImg,
    },
    {
      id: 10,
      name: "Tia",
      personality: "Normal",
      species: "Elephant",
      birthday: "November 18",
      catchphrase: "teacup",
      hobby: "Nature",
      image: tiaImg,
    },
  ]

  const [villagers, setVillagers] = useState(initialVillagers)

  function deleteVillager(idToDelete) {
    const updatedVillagers = villagers.filter(
      (villager) => villager.id !== idToDelete
    )
    setVillagers(updatedVillagers)
  }

  function duplicateVillager(idToDuplicate) {
    const villagerToCopy = villagers.find(
      (villager) => villager.id === idToDuplicate
    )

    if (!villagerToCopy) return

    const duplicatedVillager = {
      ...villagerToCopy,
      id: Date.now() + Math.random(),
    }

    setVillagers([...villagers, duplicatedVillager])
  }

  return (
    <div className="app">
      <header className="hero">
        <img src={logo} alt="Villager Hunting logo" className="logo" />
        <p className="subtitle">
          A current list of villagers to find on my island and ones I hope will
          live there eventually.
        </p>
      </header>

      <section className="villager-grid">
        {villagers.map((villager) => (
          <Villager
            key={villager.id}
            villager={villager}
            onDelete={deleteVillager}
            onDuplicate={duplicateVillager}
          />
        ))}
      </section>
    </div>
  )
}

export default App