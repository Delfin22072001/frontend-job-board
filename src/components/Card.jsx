import { useNavigate } from "react-router-dom"

export default function Card({ id, company, role, location, postedDaysAgo, skills }) {

  const navigate = useNavigate()

  return (
    <div className="card" key={id}>
      <h5>{role}</h5>
      <p className="company-name">{company}</p>
      <p className="mb-2"> {location}</p>
      <p className="skills">Skills: {skills.join(", ")}</p>
      <div className="d-flex justify-content-between align-items-center">
        <div className="job-posted">
          <p>{`${postedDaysAgo > 1 ? `Posted ${postedDaysAgo} days ago`: `Posted ${postedDaysAgo} day ago`}`}</p>
        </div>
        <div>
          <button onClick={() => navigate(`/jobdetails/${id}`)} className="my-btn">View Description</button>
        </div>
      </div>
    </div>
  )
}
