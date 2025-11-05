import { useEffect, useState, useRef, useContext } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { api } from "../../../config/axios";
import toast from "react-hot-toast";
import { JobSeekerAuthContext } from "../../../context/JobSeekerAuthContext";

const BrowseJobs = () => {
  const { jobSeeker } = useContext(JobSeekerAuthContext);
  const jobSeekerId = jobSeeker?._id;

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);
  const [selectedJobId, setSelectedJobId] = useState(null);

  // Dummy jobs
  const dummyJobs = [
    {
      _id: "1",
      title: "Frontend Developer",
      description:
        "We are seeking a skilled React developer to join our creative team.",
      company: { companyname: "Techify Ghana" },
      location: "Accra",
      type: "Full Time",
      salary: "5000",
      skills: ["React", "Tailwind", "Git"],
    },
    {
      _id: "2",
      title: "UI/UX Designer",
      description:
        "Design modern user interfaces and improve user experience for our web apps.",
      company: { companyname: "DesignPro Studios" },
      location: "Kumasi",
      type: "Remote",
      salary: "4000",
      skills: ["Figma", "UX Research", "Prototyping"],
    },
    {
      _id: "3",
      title: "Backend Engineer",
      description:
        "Looking for an experienced Node.js developer to build scalable APIs.",
      company: { companyname: "CloudWorks Africa" },
      location: "Cape Coast",
      type: "Contract",
      salary: "6000",
      skills: ["Node.js", "MongoDB", "Express"],
    },
  ];

  const fetchJobs = async () => {
    try {
      const res = await api.get("/employer/jobs");
      if (res.data.success) {
        setJobs([...dummyJobs, ...res.data.jobs]);
      } else {
        setJobs(dummyJobs);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch jobs");
      setJobs(dummyJobs);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleApplyClick = (jobId) => {
    if (!jobSeekerId) {
      toast.error("You must be logged in as a job seeker to apply!");
      return;
    }
    setSelectedJobId(jobId);
    fileInputRef.current.click();
  };

  const handleCvUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!selectedJobId) {
      toast.error("No job selected for application.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("cv", file);
      formData.append("jobId", selectedJobId);
      formData.append("jobSeekerId", jobSeekerId);

      const res = await api.post("/auth/apply", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Applied successfully!");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to apply for job");
    }
  };

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading jobs...</div>;
  }

  return (
    <section className="bg-[#E7EAFC] py-10 sm:py-16">
      {/* Header */}
      <div className="flex flex-col justify-center items-center gap-y-3 sm:gap-y-4 px-4">
        <h2 className="text-xl sm:text-3xl md:text-4xl font-medium text-[#0000FF] text-center">
          Browse Recent Jobs
        </h2>
        <div className="text-sm sm:text-base md:text-lg text-gray-600 text-center">
          <p>Discover the latest job openings across various industries.</p>
          <p>Stay updated and be the first to apply.</p>
        </div>
      </div>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        ref={fileInputRef}
        onChange={handleCvUpload}
        className="hidden"
      />

      {/* Slider Section */}
      <div className="w-full px-3 sm:px-6 md:px-10 mt-8 sm:mt-10">
        <Slider {...settings}>
          {jobs.map((job) => (
            <div key={job._id} className="px-2">
              <div className="bg-white min-h-[18rem] md:min-h-[19rem] rounded-lg shadow flex flex-col justify-between p-4 sm:p-5 hover:shadow-xl transition-shadow">
                {/* Job Info */}
                <div className="flex flex-col gap-2">
                  <p className="text-[#0000FF] text-base sm:text-lg md:text-xl font-semibold">
                    {job.title}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm md:text-base line-clamp-3">
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-3 sm:gap-6">
                    {job.company?.companyname && (
                      <p className="text-gray-500 text-xs sm:text-sm">
                        <strong>Company:</strong> {job.company.companyname}
                      </p>
                    )}
                    {job.location && (
                      <p className="text-gray-500 text-xs sm:text-sm">
                        <strong>Location:</strong> {job.location}
                      </p>
                    )}
                  </div>
                </div>

                {/* Skills */}
                {job.skills && job.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {job.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 text-xs sm:text-sm px-2 py-0.5 rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Job Details */}
                <div className="flex flex-wrap justify-between gap-2 mt-2">
                  <span className="bg-[#E7EAFC] flex-1 sm:flex-none sm:w-28 text-center py-1 text-[#0000FF] rounded-sm text-xs sm:text-sm">
                    {job.type || "Full Time"}
                  </span>
                  <span className="bg-[#E7EAFC] flex-1 sm:flex-none sm:w-28 text-center py-1 text-[#0000FF] rounded-sm text-xs sm:text-sm">
                    GH₵ {job.salary || "N/A"}
                  </span>
                  <span className="bg-[#E7EAFC] flex-1 sm:flex-none sm:w-28 text-center py-1 text-[#0000FF] rounded-sm text-xs sm:text-sm">
                    {job.location || "Remote"}
                  </span>
                </div>

                {/* Apply Button */}
                <div className="mt-3 flex justify-center">
                  <button
                    onClick={() => handleApplyClick(job._id)}
                    className="bg-[#0000FF] text-white w-full sm:w-24 py-2 text-xs sm:text-sm font-bold rounded-sm cursor-pointer hover:bg-blue-800 transition"
                  >
                    APPLY
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default BrowseJobs;
