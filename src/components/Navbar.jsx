import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

export default function Navbar() {

  const [isScrolled, setIsScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 80)
    }

    handleScroll() 
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const solid = isScrolled || pathname !== '/'

  return (
    <>
      <header>
        <nav className={`navbar ${solid ? 'scrolled' : ''}`}>
          <div className="container">
            <Link className="navbar-brand" to="/">JobOrbit</Link>
            <Link title="My Jobs" className="login-text" to="/appliedJobs"><i className="fa-solid fa-bookmark fs-4"></i></Link>
          </div>
        </nav>
      </header>
    </>
  )
}