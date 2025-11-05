import { NavLink } from "react-router-dom";
import { FaPeopleGroup } from "react-icons/fa6";
import { BsFillPeopleFill } from "react-icons/bs";
import { VscGraph } from "react-icons/vsc";
import { TbLogout2 } from "react-icons/tb";
import { IoMdMenu } from "react-icons/io";
import { useContext } from "react";
import { AdminAuthContext } from "../context/AdminAuthContext";

const Sidebar = () => {
  const { admin, adminLogout } = useContext(AdminAuthContext);

  return (
    <div className="drawer lg:drawer-open min-h">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col items-center justify-center">
        
        <label
          htmlFor="my-drawer-2"
          className="btn btn-primary drawer-button lg:hidden self-start m-4"
        >
          <IoMdMenu className="text-2xl" />
        </label>
      </div>

      <div className="drawer-side ">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay w-[22rem]"
        ></label>

        
        <ul className="menu min-h-full w-80 p-4 gap-y-6 bg-gray-800 text-white">
          
          <li>
            <div>
              <p className="font-medium text-sm text-white">
                HIRE
                <span className="text-[#00BFFF] text-xl font-bold">HAVEN</span>
              </p>
            </div>
          </li>

          
          <li>
            <NavLink
              to={"applicants"}
              className={({ isActive }) =>
                isActive
                  ? "bg-blue-900 text-white rounded-lg"
                  : "text-gray-300 hover:text-white"
              }
            >
              <div className="flex gap-2 items-center">
                <BsFillPeopleFill size={20} />
                <p className="font-medium">Applicants</p>
              </div>
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"employers"}
              className={({ isActive }) =>
                isActive
                  ? "bg-blue-900 text-white rounded-lg"
                  : "text-gray-300 hover:text-white"
              }
            >
              <div className="flex gap-2 items-center">
                <FaPeopleGroup size={20} />
                <p className="font-medium">Employers</p>
              </div>
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"statistics"}
              className={({ isActive }) =>
                isActive
                  ? "bg-blue-900 text-white rounded-lg"
                  : "text-gray-300 hover:text-white"
              }
            >
              <div className="flex gap-2 items-center">
                <VscGraph size={20} />
                <p className="font-medium">Statistics</p>
              </div>
            </NavLink>
          </li>

           
          <div className="border-t border-gray-700 my-4"></div>

          
          <li>
            <button
              onClick={adminLogout}
              className="flex gap-2 text-gray-300 hover:text-white"
            >
              <TbLogout2 size={20} />
              <p className="font-medium">Logout</p>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
