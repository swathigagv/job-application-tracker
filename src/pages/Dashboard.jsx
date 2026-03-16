import StatCard from "../components/StatCard"

export default function Dashboard(){

    const stats ={
        total:10,
        applied:5,
        interview:2,
        offer:1,
        rejected:1
    }
    return(
        <>
        <div className="Dashboard-section">
            <h2>Dashboard</h2>
        </div>
        <StatCard stats={stats} />
        </>
    )
}