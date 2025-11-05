import React, { useContext, useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaEdit,
  FaPlus,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FiUpload } from "react-icons/fi";
import { EmployerAuthContext } from "../../../context/EmployerAuthContext";
import toast from "react-hot-toast";
import { api } from "../../../config/axios";

const EProfile = () => {
  const { employer, updateEmployer } = useContext(EmployerAuthContext); // added updateEmployer
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    companyname: employer?.companyname || "",
    email: employer?.email || "",
    contact: employer?.contact || "",
    location: employer?.location || "",
    aboutcompany: employer?.aboutcompany || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async () => {
    try {
      const res = await api.put("/auth/update-profile", {
        id: employer._id,
        ...formData,
      });

      if (res.data.success) {
        toast.success("Profile updated successfully!");

        // Immediately update context
        updateEmployer(res.data.employer);

        setIsEditing(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  const handleUploadLogo = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("logo", file);

    try {
      const res = await api.post("/auth/eupload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("Logo uploaded successfully!");
        updateEmployer(res.data.employer); // update global context
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  };

  const [isPostingJob, setIsPostingJob] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    skills: [],
  });

  const handleJobChange = (e) => {
    const { name, value } = e.target;
    if (name === "skills") {
      
      setJobForm({ ...jobForm, skills: value.split(",").map((s) => s.trim()) });
    } else {
      setJobForm({ ...jobForm, [name]: value });
    }
  };

  const handlePostJob = async () => {
    try {
      const res = await api.post("/employer/postjob", jobForm, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("Job posted successfully!");
        setIsPostingJob(false);
        setJobForm({
          title: "",
          description: "",
          location: "",
          salary: "",
          skills: [],
        });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post job");
    }
  };

return (
  <div className="min-h-screen bg-[#F9FAFB] flex justify-center  py-16 px-4">
    <div className="w-full max-w-5xl space-y-8">
    
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#1b1ba3]">Company Profile</h1>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 bg-[#1b1ba3] text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-all"
          >
            <FaEdit /> Edit Profile
          </button>
          <label className="flex items-center gap-2 bg-[#1b1ba3] text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-all cursor-pointer">
            <FiUpload /> Upload Logo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUploadLogo}
            />
          </label>
        </div>
      </div>

      
      <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 sm:gap-36 mx-auto max-w-3xl">
        <img
          src={
            employer?.profilepic
              ? `http://localhost:7000/${employer.profilepic}`
              : "/default-logo.png"
          }
          alt="Company Logo"
          className="w-28 h-28 object-cover rounded-lg border border-gray-200"
        />

        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-semibold text-blue-800">{employer?.companyname}</h2>
          <p className="text-gray-500 text-lg flex items-center justify-center sm:justify-start gap-4 mt-1">
            <FaEnvelope className="text-[#1b1ba3]" /> {employer?.email}
          </p>
          <p className="text-gray-500 text-lg flex items-center justify-center sm:justify-start gap-4 mt-1">
            <FaPhoneAlt className="text-[#1b1ba3]" /> {employer?.contact}
          </p>
          <p className="text-gray-500 text-lg flex items-center justify-center sm:justify-start gap-4 mt-1">
            <FaLocationDot className="text-[#1b1ba3]" /> {employer?.location}
          </p>
        </div>
      </div>

      
      <div className="bg-white shadow-md rounded-2xl p-6 max-w-3xl mx-auto">
        <h3 className="text-lg font-semibold text-[#1b1ba3] mb-3">
          About the Company
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {employer?.aboutcompany || "No company description available."}
        </p>
      </div>

      
      <div className="flex justify-center">
        <button
          onClick={() => setIsPostingJob(true)}
          className="flex items-center gap-2 bg-[#1b1ba3] text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-800 transition-all"
        >
          <FaPlus /> Post a Job
        </button>
      </div>

      
      {isPostingJob && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-xl font-semibold text-[#1b1ba3] mb-4 text-center">
              Post a Job
            </h2>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                name="title"
                value={jobForm.title}
                onChange={handleJobChange}
                placeholder="Job Title"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                name="description"
                value={jobForm.description}
                onChange={handleJobChange}
                placeholder="Job Description"
                className="border border-gray-300 rounded-lg p-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="location"
                value={jobForm.location}
                onChange={handleJobChange}
                placeholder="Location"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="salary"
                value={jobForm.salary}
                onChange={handleJobChange}
                placeholder="Salary"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="skills"
                value={jobForm.skills}
                onChange={handleJobChange}
                placeholder="Skills (separate with commas)"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setIsPostingJob(false)}
                className="px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handlePostJob}
                className="px-4 py-2 bg-[#1b1ba3] text-white rounded-lg hover:bg-blue-800"
              >
                Post Job
              </button>
            </div>
          </div>
        </div>
      )}

      
      {isEditing && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-xl font-semibold text-[#1b1ba3] mb-4 text-center">
              Edit Profile
            </h2>

            <div className="flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Company Name</label>
                  <input
                    type="text"
                    name="companyname"
                    value={formData.companyname}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>

              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Contact</label>
                  <input
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Contact"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Location"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>

              
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">
                  About Company
                </label>
                <textarea
                  name="aboutcompany"
                  value={formData.aboutcompany}
                  onChange={handleChange}
                  placeholder="About the company"
                  className="border border-gray-300 rounded-lg p-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateProfile}
                className="px-4 py-2 bg-[#1b1ba3] text-white rounded-lg hover:bg-blue-800"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);

};

export default EProfile;
