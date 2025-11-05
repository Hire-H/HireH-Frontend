import React, { useContext, useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaEdit } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FiUpload } from "react-icons/fi";
import toast from "react-hot-toast";
import { api } from "../../../config/axios";
import { JobSeekerAuthContext } from "../../../context/JobSeekerAuthContext";
import RecommendedJobs from "./RecommendedJobs";

const JProfile = () => {
  const { jobSeeker, updateJobSeeker } = useContext(JobSeekerAuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstname: jobSeeker?.firstname || "",
    lastname: jobSeeker?.lastname || "",
    email: jobSeeker?.email || "",
    contact: jobSeeker?.contact || "",
    location: jobSeeker?.location || "",
  });

  // handle input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // update profile API
  const handleUpdateProfile = async () => {
    try {
      const res = await api.put("/auth/jupdate-profile", {
        id: jobSeeker._id,
        ...formData,
      });

      if (res.data.success) {
        toast.success("Profile updated successfully!");
        updateJobSeeker(res.data.jobSeeker);
        setIsEditing(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  // handle resume upload
  const handleUploadResume = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("logo", file); // same key used in backend

    try {
      const res = await api.post("/auth/jupload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("Profile picture uploaded successfully!");
        updateJobSeeker(res.data.jobSeeker);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex justify-center py-16 px-4">
      <div className="w-full max-w-4xl space-y-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold text-[#1b1ba3]">
            Job Seeker Profile
          </h1>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-[#1b1ba3] text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-all"
            >
              <FaEdit /> Edit Profile
            </button>

            <label className="flex items-center gap-2 bg-[#1b1ba3] text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-all cursor-pointer">
              <FiUpload /> Upload Picture
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUploadResume}
              />
            </label>
          </div>
        </div>

        
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 mx-auto max-w-3xl">
          <img
            src={
              jobSeeker?.profilepic
                ? `http://localhost:7000/${jobSeeker.profilepic}`
                : "/default-profile.png"
            }
            alt="Profile"
            className="w-28 h-28 object-cover rounded-full border border-gray-200"
          />

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-semibold text-blue-800">
              {jobSeeker?.firstname} {jobSeeker?.lastname}
            </h2>
            <p className="text-gray-500 flex items-center justify-center sm:justify-start gap-3 mt-1">
              <FaEnvelope className="text-[#1b1ba3]" /> {jobSeeker?.email}
            </p>
            <p className="text-gray-500 flex items-center justify-center sm:justify-start gap-3 mt-1">
              <FaPhoneAlt className="text-[#1b1ba3]" /> {jobSeeker?.contact}
            </p>
            <p className="text-gray-500 flex items-center justify-center sm:justify-start gap-3 mt-1">
              <FaLocationDot className="text-[#1b1ba3]" /> {jobSeeker?.location}
            </p>
          </div>
        </div>

        <RecommendedJobs jobSeekerId={jobSeeker?._id}/>


        
        {isEditing && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 px-4">
            <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg">
              <h2 className="text-xl font-semibold text-[#1b1ba3] mb-4 text-center">
                Edit Profile
              </h2>

              <div className="flex flex-col gap-4">
               
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleChange}
                    placeholder="First Name"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Contact"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Location"
                    className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

               
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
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

export default JProfile;
