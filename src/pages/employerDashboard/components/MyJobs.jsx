import React, { useEffect, useState, useContext } from "react";
import { api } from "../../../config/axios";
import toast from "react-hot-toast";
import { EmployerAuthContext } from "../../../context/EmployerAuthContext";
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";

const MyJobs = () => {
  const { employer } = useContext(EmployerAuthContext);
  const [jobs, setJobs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [editJob, setEditJob] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    skills: "",
  });

  // Fetch Jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/employer/myjobs", { withCredentials: true });
        if (res.data.success) setJobs(res.data.jobs);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch jobs");
      }
    };
    fetchJobs();
  }, []);

  //Open delete confirmation modal
  const confirmDelete = (jobId) => {
    setJobToDelete(jobId);
    setShowDeleteModal(true);
  };

  //Delete Job
  const handleDelete = async () => {
    try {
      const res = await api.delete(`/employer/delete-job/${jobToDelete}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success("Job deleted successfully");
        setJobs((prev) => prev.filter((job) => job._id !== jobToDelete));
        setShowDeleteModal(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete job");
    }
  };

  // Edit Job
  const handleEditClick = (job) => {
    setEditJob(job);
    setFormData({
      title: job.title,
      description: job.description,
      location: job.location,
      salary: job.salary,
      skills: job.skills.join(", "),
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(
        `/employer/edit-job/${editJob._id}`,
        {
          ...formData,
          skills: formData.skills.split(",").map((s) => s.trim()),
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Job updated successfully");
        setJobs((prev) =>
          prev.map((job) => (job._id === editJob._id ? res.data.job : job))
        );
        setShowModal(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update job");
    }
  };

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1b1ba3] mb-6 sm:mb-8 text-center sm:text-left">
        My Posted Jobs
      </h1>

      {jobs.length === 0 ? (
        <p className="text-gray-500 text-lg text-center">No jobs posted yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-6 flex flex-col justify-between relative"
            >
              {/* Edit / Delete Buttons */}
              <div className="absolute top-4 right-4 flex gap-4">
                <button
                  onClick={() => handleEditClick(job)}
                  className="text-xl text-[#1b1ba3] hover:text-blue-800 transition"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => confirmDelete(job._id)}
                  className="text-xl text-red-500 hover:text-red-700 transition"
                >
                  <FaTrashCan />
                </button>
              </div>

              
              <div className="mt-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1b1ba3] mb-3">
                  {job.title}
                </h2>
                <p className="text-gray-700 mb-4 text-sm sm:text-base">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-[#1b1ba3] text-sm px-3 py-1 font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between text-gray-600 mt-4 border-t border-[#1b1ba3] pt-3 text-sm sm:text-base gap-1 sm:gap-0">
                  <span>
                    <strong>Location:</strong> {job.location}
                  </span>
                  <span>
                    <strong>Salary:</strong> GH₵ {job.salary}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="bg-white w-[95%] sm:w-[500px] p-6 rounded-xl shadow-lg relative">
            <h2 className="text-2xl font-semibold text-[#1b1ba3] mb-6 text-center">
              Edit Job
            </h2>

            <form onSubmit={handleUpdate} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="p-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="p-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="p-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Salary</label>
                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    className="p-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Skills</label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    className="p-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-red-400 text-white rounded-md hover:bg-red-500 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/*Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="bg-white w-[90%] sm:w-[400px] p-6 rounded-xl shadow-lg text-center">
            <h2 className="text-xl font-semibold text-red-600 mb-4">
              Confirm Deletion
            </h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this job? This action cannot be
              undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyJobs;
