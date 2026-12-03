import Navbar from '../components/Navbar.jsx'

export default function AppliedJobs({ jobDetails }) {

  const appliedJobId = JSON.parse(localStorage.getItem('appliedJobId')) || []
  const appliedJobs = jobDetails.filter((detail) => appliedJobId.includes(detail.id))
  console.log(appliedJobs)

  return (
    <div className="container mt-5 pt-5">
      <Navbar />
      <h3>My Jobs</h3>
      <div className="container applied-jobs-container my-5">
        {
          appliedJobs.map((jobs) => (
            <div key={jobs.id} className="d-flex details-card">
              <div>
                <i class="fa-solid fa-building me-2"></i>
              </div>
              <div className="my-jobs">
                <h6>{jobs.role}</h6>
                <p className="my-2 company-name">{jobs.company}</p>
                <p>{jobs.location}</p>
              </div>
            </div>
          ))
        }
      </div>
    </div>

  )
}
