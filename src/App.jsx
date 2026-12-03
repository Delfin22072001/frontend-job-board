import Home from "./pages/Home"
import data from '../src/data/details.js'
import AppliedJobs from '../src/pages/AppliedJobs.jsx'
import ShowDetails from '../src/components/ShowDetails.jsx'
import {Routes, Route, BrowserRouter} from 'react-router-dom'

function App(){

  localStorage.setItem('jobList', JSON.stringify(data))
  const jobDetailsList = JSON.parse(localStorage.getItem('jobList'))

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/jobdetails/:jobid" element={<ShowDetails jobDetails={data}/>}/>
        <Route path="/" element={<Home jobDetails={jobDetailsList}/>}/>
        <Route path="/appliedJobs" element={<AppliedJobs/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
