export default function StatCard({stats ={} , onAddClick}){
    return (
        <div className= "intro-page">
      <button className="Application-btn" onClick={onAddClick}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Application
        </button>
       <div className="stats-container">
        <div className="stat-card">
          <span className="stat-number">{stats.total || 0}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card stat-applied">
          <span className="stat-number">{stats.applied || 0}</span>
          <span className="stat-label">Applied</span>
        </div>
        <div className="stat-card stat-interview">
          <span className="stat-number">{stats.interview || 0}</span>
          <span className="stat-label">Interview</span>
        </div>
        <div className="stat-card stat-offer">
          <span className="stat-number">{stats.offer || 0}</span>
          <span className="stat-label">Offers</span>
        </div>
        <div className="stat-card stat-rejected">
          <span className="stat-number">{stats.rejected || 0}</span>
          <span className="stat-label">Rejected</span>
        </div>
    </div>
    </div>
    )
}