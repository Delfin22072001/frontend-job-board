import Home from "./pages/Home"
import data from '../src/data/details.js'
import AppliedJobs from '../src/pages/AppliedJobs.jsx'
import ShowDetails from '../src/components/ShowDetails.jsx'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import ScrollToTop from "./components/ScrollToTop.jsx"

function App() {

  return (
    <>
      <BrowserRouter>
        <main>
          <ScrollToTop/>
          <Routes>
            <Route path="/jobdetails/:jobid" element={<ShowDetails jobDetails={data} />} />
            <Route path="/" element={<Home jobDetails={data} />} />
            <Route path="/appliedJobs" element={<AppliedJobs jobDetails={data} />} />
          </Routes>
        </main>
      </BrowserRouter>
    </>
  )
}

export default App
