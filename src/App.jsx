import { Routes, Route , Navigate} from 'react-router-dom'
import './App.css'

import CoverLetterSection from './pages/CoverLetterSection'
import Application from './pages/Application'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import ResumeSection from './pages/ResumeSection'
import MainLayout from './layout/MainLayout'


export default function App() {

return (
  <>
      <Routes>
        <Route path="/" element={<MainLayout />} >
            <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/cover-letter" element={<CoverLetterSection />} />
          <Route path="/Application" element={<Application />}/>
          <Route path="/Resume" element={<ResumeSection />} />
      </Route>
      </Routes>
    </>
  )
}
