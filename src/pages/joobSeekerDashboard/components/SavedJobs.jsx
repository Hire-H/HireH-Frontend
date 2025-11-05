import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [visibleJobId, setVisibleJobId] = useState(null);

  // Load saved jobs from localStorage
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
    setSavedJobs(storedJobs);
  }, []);

  // Remove job and show toast
  const removeJob = (id) => {
    const updatedJobs = savedJobs.filter((job) => job._id !== id);
    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
    toast.success("Job removed from saved list!");
  };

  // Toggle details dropdown
  const toggleDetails = (id) => {
    setVisibleJobId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h3 className="text-center text-2xl font-bold text-[#1b1ba3] mb-8">
        Saved Jobs
      </h3>

      {savedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedJobs.map((job) => {
            const jobId = job._id;
            const isVisible = visibleJobId === jobId;

            return (
              <div
                key={jobId}
                className="p-5 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
              >
               
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-blue-700 text-lg">
                    {job.title || "Untitled Job"}
                  </h4>
                  <button
                    onClick={() => removeJob(jobId)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>

               
                <p className="text-gray-600 text-sm mb-1">
                  {job.company?.companyname || "Unknown Company"}
                </p>
                <p className="text-gray-500 text-sm mb-3">{job.location}</p>

                
                <button
                  onClick={() => toggleDetails(jobId)}
                  className="text-sm text-blue-600 hover:underline mb-3"
                >
                  {isVisible ? "Hide Details" : "View Details"}
                </button>

                
                {isVisible && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-md p-4 mb-3 transition-all duration-300">
                    <h5 className="font-semibold text-gray-800 mb-2">
                      Skills Required:
                    </h5>
                    <p className="text-gray-600 text-sm mb-3">
                      {Array.isArray(job.skills)
                        ? job.skills.join(", ")
                        : job.skills || "Not specified"}
                    </p>

                    <h5 className="font-semibold text-gray-800 mb-2">
                      Description:
                    </h5>
                    <p className="text-gray-600 text-sm">
                      {job.description?.length > 120
                        ? job.description.slice(0, 120) + "..."
                        : job.description || "No description provided"}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-8">
          You haven't saved any jobs yet.
        </p>
      )}
    </div>
  );
};

export default SavedJobs;
