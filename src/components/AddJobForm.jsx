// src/components/JobForm.jsx
// Form component for adding new job applications

import { useState , useEffect } from 'react';
import './AddJobForm.css';

function AddJobForm({ onAdd, onUpdate, onCancel, editingJob }) {
  // Form state - each field has its own state
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    salary: '',
    status: 'Applied',
    notes: '',
    contactName: '',
    contactEmail: '',
    jobUrl: '',
    dateApplied: new Date().toISOString().split('T')[0], // Today's date
  });

  // Populate form with existing job data when editing
  useEffect(() => {
    if (editingJob) {
      setFormData({
        company: editingJob.company || '',
        position: editingJob.position || '',
        status: editingJob.status || 'applied',
        salary: editingJob.salary || '',
        applicationDate: editingJob.dateApplied || new Date().toISOString().split('T')[0],
        notes: editingJob.notes || '',
        contactName: editingJob.contactName || '',
        contactEmail: editingJob.contactEmail || '',
        jobUrl: editingJob.jobUrl || ''
      })
    }
  }, [editingJob])


  const [isExpanded, setIsExpanded] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh

    // Basic validation
    if (!formData.company.trim() || !formData.position.trim()) {
      alert('Please fill in at least the company name and position.');
      return;
    }

    const jobData = {
    ...formData,
    id: editingJob ? editingJob.id : Date.now(),
    createdAt: new Date().toISOString()
  };

    if (editingJob) {
      onUpdate(editingJob.id, formData)
    } else {
      onAdd(formData)
    }

    // Create new job object with unique ID
    // const newJob = {
    //   id: Date.now(), // Simple unique ID based on timestamp
    //   ...formData,
    //   createdAt: new Date().toISOString()
    // };

    // Call the parent component's function
    onAdd(newJob);

    // Reset form
    setFormData({
      company: '',
      position: '',
      location: '',
      salary: '',
      status: 'Applied',
      notes: '',
      dateApplied: new Date().toISOString().split('T')[0],
      applicationUrl: ''
    });

    setIsExpanded(false);
  };

  return (
    <div className="job-form-container">
      <button 
        className="toggle-form-btn"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? '− Hide Form' : '+ Add New Application'}
      </button>

      {isExpanded && (
        <form className="job-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company">Company Name *</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g., Google"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="position">Position *</label>
              <input
                type="text"
                id="position"
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g., Frontend Developer"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Remote, New York"
              />
            </div>

            <div className="form-group">
              <label htmlFor="salary">Salary Range</label>
              <input
                type="text"
                id="salary"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g., $80,000 - $120,000"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
                <option value="Withdrawn">Withdrawn</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dateApplied">Date Applied</label>
              <input
                type="date"
                id="dateApplied"
                name="dateApplied"
                value={formData.dateApplied}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="applicationUrl">Application URL</label>
            <input
              type="url"
              id="applicationUrl"
              name="applicationUrl"
              value={formData.applicationUrl}
              onChange={handleChange}
              placeholder="https://careers.company.com/jobs/123"
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any notes about this application..."
              rows="3"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setIsExpanded(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Add Application
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AddJobForm;