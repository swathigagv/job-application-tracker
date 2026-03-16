import Application from "./Application";
import CoverLetterSection from "./CoverLetterSection";
import ResumeSection from "./ResumeSection";
import Dashboard from "./Dashboard";

export default function Home(){
    return(
        <>
        <Dashboard />
        <Application />
        <CoverLetterSection />
        <ResumeSection />
        </>
    )
}