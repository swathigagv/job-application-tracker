import { useState , useEffect } from "react"

export default function ResumeSection(){
 
   const [resumes,setResumes] = useState([])

useEffect(()=>{
    const saved = JSON.parse(localStorage.getItem("resumes")) || []
    setResumes(saved)
}, [])

useEffect(()=>{
    localStorage.setItem("resumes", JSON.stringify(resumes))
},[resumes])

const uploadResume = (e) => {
    const file = e.target.files[0]

    if(!file) return

    if(resumes.length >= 5){
        alert("only 5 resumes are allowed")
        return 
    }

    const newResume = {
        id: Date.now(),
        name: file.name,
        url: URL.createObjectURL(file)
    }
    setResumes([...resumes,newResume])
}
   const deleteResume = (id)=>{
    setResumes(resumes.filter(r => r.id !== id))
   }

   const handleSubmit = () => {
    alert("portfolio submited")
}   
   
    return(
        <>
        <div className="Resume-sec">
            <h2>Resume</h2>
            <input 
             type="file"
             accept="application/pdf"
             onChange={uploadResume}
            />
            <p>Stored {resumes.length}/5</p>
   
{resumes.map(resume => (
    <div className="stored-resume" key={resume.id}>
      <span>{resume.name}</span>

      <a href={resume.url} target="_blank">View</a>

      <button onClick={()=>deleteResume(resume.id)}>
        Delete
      </button>

    </div>
  ))}
       </div>
       <div className="portfolio-section">
      <h2>portfolio(If any)</h2>
      <input 
       type="link"
       placeholder="provide portfolio link eg: portfolio.com"
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
       </>
    )
}
