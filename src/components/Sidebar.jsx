import NavItem from './NavItem'
import { Menu, HomeIcon, LayoutDashboard, FileText, Upload } from 'lucide-react'


export default function Sidebar({isExpanded, toggleSidebar}){

   return (
         <aside className={`sidebar ${isExpanded ? "expanded" : "collapsed"}`}>
         <button className= "menu-btn" onClick={toggleSidebar}>
                 <Menu size={24} />
                 </button>
         <ul className="nav-links">
            <NavItem 
            icon={<HomeIcon/>} 
            label="Home" 
            isExpanded={isExpanded } 
            to="/Home"
            />
            <NavItem 
            icon={<LayoutDashboard/>} 
            label="Dashboard" 
            isExpanded={isExpanded}
            to="/Dashboard"
            />
            <NavItem 
            icon={<FileText/>} 
            label="All Applications" 
            isExpanded= {isExpanded} 
            to="/Application"
            />
            <NavItem 
            icon={<Upload/>} 
            label="Upload resume" 
            isExpanded={isExpanded}
            to="/Resume"
            />
            <NavItem 
            icon={<FileText/>} 
            label="Cover letter(if needed)"
            isExpanded={isExpanded} 
            to="/cover-letter"
            />
         </ul>
            </aside>
    )
}