"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import "./Header.css"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="header-container">
      <div className="header-wrapper">
        <div className="header-content">
          {/* Logo */}
          <div className="header-logo">
            <div className="logo-badge">
              <span className="logo-text">C</span>
            </div>
            <span className="logo-name">Crowdd</span>
          </div>

          {/* Navigation */}
          <nav className="header-nav">
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#how" className="nav-link">
              How It Works
            </a>
            <a href="#stories" className="nav-link">
              Success Stories
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="header-buttons">
            <button className="btn-signin">Sign In</button>
            <button className="btn-campaign">Start Campaign</button>
          </div>

          {/* Mobile menu button */}
          <button className="header-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="header-mobile-menu">
            <nav className="mobile-nav">
              <a href="#projects" className="mobile-nav-link">
                Projects
              </a>
              <a href="#how" className="mobile-nav-link">
                How It Works
              </a>
              <a href="#stories" className="mobile-nav-link">
                Success Stories
              </a>
              <button className="mobile-campaign-btn">Start Campaign</button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
