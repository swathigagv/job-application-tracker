import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function MainLayout(){
   
    const[collapsed,setCollapsed] = useState(false)
 
return (
        <>
    <div className={`app-layout ${collapsed ? 'collapsed' : ""}`}>

        <Header />
             <Sidebar isExpanded={!collapsed}
                 toggleSidebar={() => setCollapsed(!collapsed)}
             />
        
        <div className="page-content">
         <Outlet />
        </div>
    </div>
        </>
    )
}