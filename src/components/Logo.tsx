import type React from 'react'
import { Link } from 'react-router'
import './Logo.css'

export const Logo: React.FC = () => {
  return (
    <Link to="/" className="logo font-monospace fw-bold text-decoration-none text-nowrap" aria-label="Gabriel Almeida, home">
      <span className="text-primary">GABRIEL</span>
      <span className="logo__sep text-primary">_</span>
      ALMEIDA
    </Link>
  )
}
