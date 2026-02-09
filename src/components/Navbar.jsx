import { useState, useEffect, useRef, useCallback } from 'react'
import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef(null)
  const toggleRef = useRef(null)

  const closeMenu = useCallback(() => {
    setMobileMenuOpen(false)
    document.body.style.overflow = ''
  }, [])

  const toggleMenu = () => {
    setMobileMenuOpen(prev => {
      const next = !prev
      document.body.style.overflow = next ? 'hidden' : ''
      return next
    })
  }

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        mobileMenuOpen &&
        navRef.current &&
        !navRef.current.contains(e.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target)
      ) {
        closeMenu()
      }
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        closeMenu()
        toggleRef.current?.focus()
      }
    }

    const handleResize = () => {
      if (window.innerWidth > 768) {
        closeMenu()
      }
    }

    document.addEventListener('click', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    window.addEventListener('resize', handleResize)

    return () => {
      document.removeEventListener('click', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
      window.removeEventListener('resize', handleResize)
    }
  }, [mobileMenuOpen, closeMenu])

  return (
    <nav className="navbar" role="banner">
      <div className="container">
        <Link to="/" className="logo">
          <span className="logo-cafe">cafe</span>
          <span className="logo-name">ibizicus</span>
          <span className="logo-dot"></span>
        </Link>
        <ul
          className={`nav-links${mobileMenuOpen ? ' active' : ''}`}
          ref={navRef}
          role="navigation"
          aria-label="Main navigation"
        >
          <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
          <li><NavLink to="/menu" onClick={closeMenu}>Menu</NavLink></li>
          <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
        </ul>
        <button
          className={`menu-toggle${mobileMenuOpen ? ' active' : ''}`}
          ref={toggleRef}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
