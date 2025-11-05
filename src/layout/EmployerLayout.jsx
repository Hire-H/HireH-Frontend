import { Outlet } from "react-router-dom";
import ESidebar from "../components/ESidebar";

const EmployerLayout = () => {
  return (
    <div className=" min-h-screen bg-[#E7EAFC]">
        <div className='flex flex-col lg:flex-row'>
            {/* Sidebar */}
      <div className='lg:w-1/4 w-full bg-gray-800'>
        <ESidebar />
      </div>

      {/* Main content */}
      <div className='lg:w-3/4 w-full'>
        <Outlet />
      </div>
        </div>
      
    </div>
  );
};

export default EmployerLayout;
