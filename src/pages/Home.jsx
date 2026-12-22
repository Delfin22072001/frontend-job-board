import Card from '../components/Card'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import heroImage from '../assets/Images/hero-image.jpg'

export default function Home({ jobDetails }) {

  const [jobRole, setJobRole] = useState("")
  const [jobLocation, setJobLocation] = useState("")
  const [submittedQuery, setSubmittedQuery] = useState({ role: "", location: "" })
  const [inputError, setInputError] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 10

  const filterJobs = (e) => {
    e.preventDefault()
    if (jobRole || jobLocation) {
      setInputError("")
      setSubmittedQuery({ role: jobRole, location: jobLocation })
      setCurrentPage(1)
    }
    else {
      setInputError("Enter job role or location to start a search")
    }
  }

  const filteredJobs = jobDetails.filter((detail) =>
    detail.role.toLowerCase().includes(submittedQuery.role.toLowerCase().trim())
    && detail.location.toLowerCase().includes(submittedQuery.location.toLowerCase().trim()))

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage)
  const lastIndex = currentPage * itemsPerPage
  const firstIndex = lastIndex - itemsPerPage
  const currentPageJobs = filteredJobs.slice(firstIndex, lastIndex)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [currentPage])

  return (
    <>
      <Navbar />
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(20, 43, 74, 0.7), rgba(20, 43, 74, 0.7)), url(${heroImage})`,
        }}
      >
        <div className="hero-contents d-flex flex-column justify-content-center align-items-center">
          <h1 className='mt-5'>Choose your path</h1>
          <form onSubmit={filterJobs}>
            <div className="search-container d-flex flex-wrap">
              <div className="job-role">
                <input type="text" placeholder="Enter role" value={jobRole} onChange={(e) => setJobRole(e.target.value)} />
                <span><i className="fa-solid fa-magnifying-glass"></i></span>
              </div>
              <div className="job-location">
                <input className="border-start" type="text" placeholder="Enter location" value={jobLocation} onChange={(e) => setJobLocation(e.target.value)} />
                <span><i className="fa-solid fa-location-dot"></i></span>
              </div>
              <button className="my-btn">Search</button>
            </div>
          </form>
          <p className="search-error mt-2">{inputError}</p>
        </div>
      </section>

      <section>
        <div className="container card-container my-5">
          {
            currentPageJobs.length > 0 ? (
              currentPageJobs.map((detail) => (
                <Card {...detail} key={detail.id} />
              ))) : (<p>No result found</p>)
          }
        </div>
      </section>

      <section className="container d-flex gap-3 justify-content-center align-items-center mb-5">
        <button className="my-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
        {currentPage} of {totalPages}
        <button className="my-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
      </section>
    </>
  )
}