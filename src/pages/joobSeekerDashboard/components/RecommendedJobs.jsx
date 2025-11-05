import React, { useEffect, useState, useRef } from "react";
import { api } from "../../../config/axios";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import toast from "react-hot-toast";

const RecommendedJobs = ({ jobSeekerId }) => {
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [visibleJobId, setVisibleJobId] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const fileInputRef = useRef(null);
  const [selectedJobId, setSelectedJobId] = useState(null);

  // Load saved jobs from localStorage
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
    setSavedJobs(storedJobs);
  }, []);

  // Fetch recommended jobs
  useEffect(() => {
    const fetchRecommendedJobs = async () => {
      try {
        const response = await api.get(`auth/recommended-jobs?id=${jobSeekerId}`);
        setRecommendedJobs(response.data.jobs);
      } catch (error) {
        console.error("Failed to fetch recommended jobs", error);
      }
    };
    if (jobSeekerId) fetchRecommendedJobs();
  }, [jobSeekerId]);

  // Toggle Save/Unsave
  const toggleSaveJob = (job) => {
    const storedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
    const isSaved = storedJobs.some((saved) => saved._id === job._id);

    let updatedJobs;
    if (isSaved) {
      updatedJobs = storedJobs.filter((saved) => saved._id !== job._id);
    } else {
      updatedJobs = [...storedJobs, job];
    }

    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
    setSavedJobs(updatedJobs);
  };

  const isJobSaved = (id) => savedJobs.some((job) => job._id === id);

  // Trigger file input when Apply is clicked
  const handleApplyClick = (jobId) => {
    setSelectedJobId(jobId);
    fileInputRef.current.click(); // open file picker
  };

  // Handle CV file upload 
  const handleCvUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!selectedJobId) {
      toast.error("No job selected for application.");
      return;
    }

    const formData = new FormData();
    formData.append("cv", file);
    formData.append("jobId", selectedJobId);
    formData.append("jobSeekerId", jobSeekerId);

    try {
      const res = await api.post("/auth/apply", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Applied successfully!");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to apply for job");
    }
  };

  return (
    <div className="py-8">
      <h3 className="text-center text-xl font-semibold text-[#1b1ba3] mb-6">
        Recommended Jobs
      </h3>

      
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        ref={fileInputRef}
        onChange={handleCvUpload}
        className="hidden"
      />

      {recommendedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {recommendedJobs.map((job) => (
            <div
              key={job._id}
              className="p-5 bg-white rounded-2xl shadow-xl hover:shadow-md transition-all duration-300"
            >
              
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-semibold text-blue-700 text-lg">{job.title}</h4>
                <button
                  onClick={() => toggleSaveJob(job)}
                  className={`transition ${isJobSaved(job._id)
                    ? "text-[#1b1ba3]"
                    : "text-gray-400 hover:text-blue-600"
                    }`}
                  title={isJobSaved(job._id) ? "Unsave Job" : "Save Job"}
                >
                  {isJobSaved(job._id) ? (
                    <FaBookmark size={18} />
                  ) : (
                    <FaRegBookmark size={18} />
                  )}
                </button>
              </div>

              <p className="text-gray-600 text-sm mb-1">
                {job.company?.companyname || "Unknown Company"}
              </p>
              <p className="text-gray-500 text-sm mb-3">{job.location}</p>

              <div className="flex justify-between items-center mt-2 relative group">
                <button
                  className="text-sm text-blue-600 hover:underline relative z-10"
                  onClick={() =>
                    setVisibleJobId(visibleJobId === job._id ? null : job._id)
                  }
                >
                  View Details
                </button>

                <div
                  className={`absolute left-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg p-4 transition-opacity duration-300 z-20
                    ${visibleJobId === job._id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                >
                  <h5 className="font-semibold text-gray-800 mb-2">Skills Required:</h5>
                  <p className="text-gray-600 text-sm mb-3">
                    {Array.isArray(job.skills)
                      ? job.skills.join(", ")
                      : job.skills || "Not specified"}
                  </p>

                  <h5 className="font-semibold text-gray-800 mb-2">Description:</h5>
                  <p className="text-gray-600 text-sm">
                    {job.description?.length > 120
                      ? job.description.slice(0, 120) + "..."
                      : job.description || "No description provided"}
                  </p>
                </div>

                <button
                  className="bg-[#1b1ba3] text-white text-sm px-4 py-1.5 rounded-lg hover:bg-blue-800 transition"
                  onClick={() => handleApplyClick(job._id)}
                >
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No job recommendations yet.</p>
      )}
    </div>
  );
};

export default RecommendedJobs;
