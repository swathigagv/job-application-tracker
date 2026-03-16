import { useState ,useEffect} from 'react'
import JobFilter from "../components/JobFilter"
import JobList from "../components/JobList"
import AddJobForm from '../components/AddJobForm'
import { getStorage, setStorage } from "../utils/Storage";

export default function Application(){

const defaultJobs = [
{
id:1,
company:"Google",
position:"Frontend Developer",
status:"Applied",
location:"Remote",
dateApplied:"2026-03-10"
},
{
id:2,
company:"Amazon",
position:"React Developer",
status:"Interviewing",
location:"Bangalore",
dateApplied:"2026-03-08"
},
{
id:3,
company:"Microsoft",
position:"UI Engineer",
status:"Rejected",
location:"Hyderabad",
dateApplied:"2026-03-05"
}
]

const [jobs,setJobs] = useState(()=>{
 const stored = getStorage("jobs")
 return stored.length ? stored : defaultJobs
})

 //state for search and filter functionality
 const [searchTerm,setSearchTerm] = useState ('')
 const [statusFilter, setStatusFilter] = useState('all')

 //state for from visibility
    const [showAddForm, setShowAddForm] = useState(false)
 
 // State for editing (stores the job being edited, or null)
  const [editingJob, setEditingJob] = useState(null)


 // Save jobs to local storage whenever jobs change
   useEffect(() => {
     setStorage("jobs", jobs)
   }, [jobs])
 
   // Function to add a new job
   const addJob = (jobData) => {
     const newJob = {
       id: Date.now(), // Simple unique ID using timestamp
       ...jobData,
       createdAt: new Date().toISOString(),
       updatedAt: new Date().toISOString()
     }
     setJobs(prev => [newJob, ...prev])
     setShowAddForm(false)
   }

 // Function to update an existing job
  const updateJob = (id, updatedData) => {
    setJobs(jobs.map(job => 
      job.id === id 
        ? { ...job, ...updatedData, updatedAt: new Date().toISOString() }
        : job
    ))
    setEditingJob(null)
  }
  // Function to delete a job
  const deleteJob = (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      setJobs(jobs.filter(job => job.id !== id))
    }
  }

  // Function to start editing a job
  const startEditing = (job) => {
    setEditingJob(job)
    setShowAddForm(false)
  }

  // Function to cancel editing
  const cancelEditing = () => {
    setEditingJob(null)
  }

   // Filter jobs based on search term and status filter
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.position.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter
    return matchesSearch && matchesStatus
  })


 const stats = {
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'Applied').length,
    interview: jobs.filter(j => j.status === 'Interviewing').length,
    offer: jobs.filter(j => j.status === 'Offer').length,
    rejected: jobs.filter(j => j.status === 'Rejected').length
  }

    return(
        <>
          {(showAddForm || editingJob) && (
                  <AddJobForm 
                    onAdd={addJob}
                    onUpdate={updateJob}
                    onCancel={() => {
                      setShowAddForm(false)
                      setEditingJob(null)
                    }}
                    editingJob={editingJob}
                  />
                )}
         <JobFilter 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
        <JobList 
          jobs={filteredJobs}
          onEdit={startEditing}
          onDelete={deleteJob}
        />
        </>
    )
}