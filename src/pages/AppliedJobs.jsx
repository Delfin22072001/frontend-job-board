import Navbar from '../components/Navbar.jsx'
import { Link } from 'react-router-dom'

export default function AppliedJobs({ jobDetails }) {

  const appliedJobId = JSON.parse(localStorage.getItem('appliedJobId')) || []
  const appliedJobs = jobDetails.filter((detail) => appliedJobId.includes(detail.id))

  return (
    <div className="container mt-5 pt-5">
      <Navbar />
      <h3>My Jobs</h3>
      <div className="container applied-jobs-container my-5">
        {
          appliedJobs.length > 0? (
          appliedJobs.map((jobs) => (
            <div key={jobs.id} className="d-flex details-card">
              <div>
                <i className="fa-solid fa-building me-2"></i>
              </div>
              <div className="my-jobs">
                <h6>{jobs.role}</h6>
                <p className="my-2 company-name">{jobs.company}</p>
                <p>{jobs.location}</p>
              </div>
            </div>
          ))
        ):
        (<div className="my-3">
          <h5 className="mb-4">No jobs found</h5>
          <Link className="my-btn text-decoration-none text-dark" to="/">Search Jobs</Link>
        </div>)}
      </div>
    </div>

  )
}
