import { useNavigate, useParams } from "react-router-dom"
import Navbar from '../components/Navbar.jsx'
import { useState } from "react"

export default function ShowDetails({ jobDetails }) {

  const { jobid } = useParams()
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const selectedDetails = jobDetails.find((item) => item.id === Number(jobid))
  const appliedJobId = JSON.parse(localStorage.getItem('appliedJobId')) || []

  const applyJob = (selectedId) => {
    appliedJobId.push(selectedId)
    localStorage.setItem('appliedJobId', JSON.stringify(appliedJobId))
    setMessage("Applied successfully!!!")
    setTimeout(() => {
      setMessage("");
    }, 1000);
  }

  return (
    <>
      <Navbar />
      <div className="container job-details d-flex flex-column justify-content-center my-5 pt-5">
        {message && (
          <div className="message-slider">{message}</div>
        )}
        <div className="back-arrow">
          <i className="fa-solid fa-arrow-left me-2"></i>
          <button onClick={() => navigate(-1)} className="my-btn mb-3">Back</button>
        </div>
        <div className="details-card p-4">
          <h4>{selectedDetails.role}</h4>
          <p className="company-name">{selectedDetails.company}</p>
          <p className="my-2">{selectedDetails.location}</p>
          <p>{selectedDetails.salary}</p>
          <div>
            <button disabled={appliedJobId.includes(selectedDetails.id)} onClick={() => applyJob(selectedDetails.id)} className="my-btn">{appliedJobId.includes(selectedDetails.id) ? "Applied" : "Apply Now"}</button>
          </div>

          <h5 className="mt-4 mb-3">Full job description</h5>
          <p><b>Job Title: </b>{selectedDetails.role}</p>
          <p><b>Experience: </b>{selectedDetails.experience}</p>
          <p><b>Employment Type: </b>{selectedDetails.type}</p>
          <p><b>Job Description:</b></p>
          <p>{selectedDetails.description}</p>

          <p>Key Responsibilities:</p>
          <ul>
            {
              selectedDetails.responsibilities.map((work, index) =>
              (
                <li key={index}>{work}</li>
              )
              )
            }
          </ul>
          <p>Good to have:</p>
          <ul>
            {
              selectedDetails.requirements.map((work, index) =>
              (
                <li key={index}>{work}</li>
              )
              )
            }
          </ul>
          <p>Benefits:</p>
          <ul>
            {
              selectedDetails.benefits.map((work, index) =>
              (
                <li key={index}>{work}</li>
              )
              )
            }
          </ul>
        </div>
      </div>
    </>
  )
}
