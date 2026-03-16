import './JobFilter.css'

function JobFilter({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) {
  return (
    <div className="filter-container card">
      <div className="search-box">
        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          className="input search-input"
          placeholder="Search by company or position..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="filter-buttons">
        <button
          className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => setStatusFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${statusFilter === 'applied' ? 'active' : ''}`}
          onClick={() => setStatusFilter('applied')}
        >
          Applied
        </button>
        <button
          className={`filter-btn ${statusFilter === 'interview' ? 'active' : ''}`}
          onClick={() => setStatusFilter('interview')}
        >
          Interview
        </button>
        <button
          className={`filter-btn ${statusFilter === 'offer' ? 'active' : ''}`}
          onClick={() => setStatusFilter('offer')}
        >
          Offer
        </button>
        <button
          className={`filter-btn ${statusFilter === 'rejected' ? 'active' : ''}`}
          onClick={() => setStatusFilter('rejected')}
        >
          Rejected
        </button>
      </div>
    </div>
  )
}

export default JobFilter