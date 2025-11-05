import { useEffect, useState, useContext } from "react";
import { FaBriefcase, FaUserCheck, FaClipboardList } from "react-icons/fa";
import { MdWorkOutline } from "react-icons/md";
import { api } from "../../../config/axios";
import { EmployerAuthContext } from "../../../context/EmployerAuthContext";
import toast from "react-hot-toast";

const EWelcome = () => {
  const { employer } = useContext(EmployerAuthContext);
  const [applicants, setApplicants] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);


useEffect(() => {
  const fetchJobs = async () => {
    if (!employer?._id) return; // wait until employer data is loaded
    try {
      const res = await api.get(`/auth/jobs/${employer._id}`);
      console.log("Jobs response:", res.data);
      setJobs(res.data.jobs || []); // ensure array
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  fetchJobs();
}, [employer]); // run whenever employer changes



  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        if (!employer?._id) return;
        const res = await api.get(`/auth/applicants/${employer._id}`);
        console.log("Applicants response:", res.data);

        setApplicants(Array.isArray(res.data.applicants) ? res.data.applicants : []);
      } catch (error) {
        toast.error("Failed to fetch applicants");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [employer]);

  return (
    <div className="p-6">
      
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Welcome Back </h1>
      <p className="text-gray-600 mb-8">
        Here's an overview of your recruitment activity and performance.
      </p>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-md rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-500">Total Jobs</p>
            <h3 className="text-2xl font-semibold text-gray-800">{jobs.length}</h3>
          </div>
          <FaBriefcase className="text-blue-600 text-3xl" />
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-500">Applications</p>
            <h3 className="text-2xl font-semibold text-gray-800">{applicants.length}</h3>
          </div>
          <FaClipboardList className="text-green-600 text-3xl" />
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-500">Active Jobs</p>
            <h3 className="text-2xl font-semibold text-gray-800">{jobs.length}</h3>
          </div>
          <MdWorkOutline className="text-yellow-600 text-3xl" />
        </div>

        
      </div>

      
      <div className="bg-white shadow-md rounded-2xl p-6 overflow-x-auto">
  <h2 className="text-xl font-semibold text-gray-800 mb-4">
    Recent Applications
  </h2>

  {loading ? (
    <p className="text-gray-500">Loading applicants...</p>
  ) : applicants.length === 0 ? (
    <p className="text-gray-500">No applications yet.</p>
  ) : (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left border-collapse text-sm sm:text-base">
        <thead>
          <tr className="bg-[#E7EAFC]">
            <th className="p-3 text-gray-600 font-medium whitespace-nowrap">Applicant</th>
            <th className="p-3 text-gray-600 font-medium whitespace-nowrap">Email</th>
            <th className="p-3 text-gray-600 font-medium whitespace-nowrap">Job Title</th>
            <th className="p-3 text-gray-600 font-medium whitespace-nowrap">CV</th>
            <th className="p-3 text-gray-600 font-medium whitespace-nowrap">Date Applied</th>
          </tr>
        </thead>

        <tbody>
          {applicants.map((app, index) => (
            <tr
              key={index}
              className="border-b border-blue-200 hover:bg-gray-50 transition"
            >
              <td className="p-3 whitespace-nowrap">
                {app.firstname && app.lastname
                  ? `${app.firstname} ${app.lastname}`
                  : app.firstname || app.lastname || "N/A"}
              </td>
              <td className="p-3 whitespace-nowrap">{app.email || "N/A"}</td>
              <td className="p-3 whitespace-nowrap">{app.jobTitle || "N/A"}</td>
              <td className="p-3 whitespace-nowrap">
                {app.cv ? (
                  <a
                    href={`http://localhost:7000${
                      app.cv.startsWith("/") ? app.cv : `/${app.cv}`
                    }`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    View CV
                  </a>
                ) : (
                  <span className="text-gray-500 italic">No CV</span>
                )}
              </td>
              <td className="p-3 whitespace-nowrap">
                {app.appliedAt
                  ? new Date(app.appliedAt).toLocaleDateString()
                  : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>

    </div>
  );
};

export default EWelcome;
