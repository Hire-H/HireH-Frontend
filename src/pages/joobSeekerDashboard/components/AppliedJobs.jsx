import React, { useEffect, useState, useContext } from "react";
import { api } from "../../../config/axios";
import toast from "react-hot-toast";
import { JobSeekerAuthContext } from "../../../context/JobSeekerAuthContext";

const AppliedJobs = () => {
  const { jobSeeker } = useContext(JobSeekerAuthContext);
  const jobSeekerId = jobSeeker?._id;

  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      if (!jobSeekerId) {
        toast.error("You must be logged in as a job seeker to view applied jobs");
        setLoading(false);
        return;
      }

      try {
        const res = await api.get(`/jobseeker/applied-jobs?jobSeekerId=${jobSeekerId}`);
        setAppliedJobs(res.data.jobs || []);
      } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || "Failed to fetch applied jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchAppliedJobs();
  }, [jobSeekerId]);

  if (loading) {
    return <div className="text-center text-gray-500 p-8">Loading applied jobs...</div>;
  }

  if (appliedJobs.length === 0) {
    return <div className="text-center text-gray-500 p-8">You haven't applied to any jobs yet.</div>;
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h3 className="text-center text-xl font-semibold text-[#1b1ba3] mb-6">
        Your Applied Jobs
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {appliedJobs.map((job) => (
          <div
            key={job._id}
            className="p-5 bg-white rounded-2xl shadow-xl hover:shadow-md transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-semibold text-blue-700 text-lg">{job.title}</h4>
              <span className="text-blue-700 text-sm">{job.status || "Applied"}</span>
            </div>

            <p className="text-gray-600 text-sm font-medium mb-1">
              {job.company?.companyname || "Unknown Company"}
            </p>
            <p className="text-gray-500 text-sm mb-3">{job.location || "Not specified"}</p>

            <h5 className="font-semibold text-gray-800 mb-1">Description:</h5>
            <p className="text-gray-600 text-sm">
              {job.description?.length > 120
                ? job.description.slice(0, 120) + "..."
                : job.description || "No description provided"}
            </p>

            {job.skills && job.skills.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {job.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-sm px-2 py-0.5 rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppliedJobs;
