import { useState } from 'react'

export default function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <a href="#home" className="brand">Simpler<span>Tech</span></a>

        <button
          className="hamburger"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}