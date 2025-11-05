import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaLinkedin, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { JobSeekerAuthContext } from "../../context/JobSeekerAuthContext";

const JLogin = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);
  const { jobSeekerLogin } = useContext(JobSeekerAuthContext);

  const [jobSeeker, setJobSeeker] = useState({
    email: "",
    password: "",
  });

  async function handleLogin(e) {
    e.preventDefault();

    if (!jobSeeker.email || !jobSeeker.password) {
      return toast.error("Email or password is required");
    }

    try {
      const response = await jobSeekerLogin(jobSeeker.email, jobSeeker.password);
      if (response?.success) {
        toast.success("You have logged in successfully");
        return navigate("/jobseeker", { replace: true });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      setErrorMessage(error.response?.data?.message);
    }
  }

  return (
    <section className="bg-[#E7EAFC] min-h-screen flex justify-center items-center p-4">
      <div className="bg-white w-full sm:w-[28rem] md:w-[30rem] py-8 px-6 shadow-2xl rounded-lg">
       
        <div className="flex justify-between items-center mb-6 text-[#0000FF]">
          <p className="font-bold text-lg sm:text-xl">JOBSEEKER LOGIN</p>
          <Link
            to="/"
            className="text-sm sm:text-base text-gray-700 hover:text-[#0000FF]"
          >
            Home
          </Link>
        </div>

        
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          {errorMessage && (
            <div className="text-red-500 text-sm">{errorMessage}</div>
          )}

        
          <div>
            <label htmlFor="email" className="block mb-1 text-sm font-medium">
              Email
            </label>
            <input
              value={jobSeeker.email}
              onChange={(e) =>
                setJobSeeker({ ...jobSeeker, email: e.target.value })
              }
              type="email"
              name="email"
              placeholder="Enter your email"
              className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:ring-2 focus:ring-[#1b1ba3] outline-none"
              required
            />
          </div>

          
          <div className="relative">
            <label
              htmlFor="password"
              className="block mb-1 text-sm font-medium"
            >
              Password
            </label>
            <input
              value={jobSeeker.password}
              onChange={(e) =>
                setJobSeeker({ ...jobSeeker, password: e.target.value })
              }
              type="password"
              name="password"
              placeholder="Enter your password"
              className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 pr-10 focus:ring-2 focus:ring-[#1b1ba3] outline-none"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-[2.6rem] text-gray-500"
            >
              <FaRegEyeSlash />
            </button>
          </div>

          
          <button
            type="submit"
            className="bg-[#1b1ba3] text-white font-semibold rounded-lg h-10 w-full hover:bg-[#0000FF] transition-colors"
          >
            Login
          </button>
        </form>

        
        <div className="flex justify-center gap-3 text-sm sm:text-base mt-6 font-medium">
          <Link className="text-[#0000FF]">Job Seeker</Link>
          <span>|</span>
          <Link to="/elogin" className="hover:text-[#1b1ba3]">
            Employer
          </Link>
        </div>

        
        <div className="flex flex-col sm:flex-row justify-between mt-6 text-sm sm:text-base text-gray-700">
          <div className="flex gap-1">
            <p>Don't have an account?</p>
            <Link to="/jsignup" className="text-[#0000FF] hover:underline">
              Sign Up
            </Link>
          </div>
          <Link
            to="/jforgotpassword"
            className="text-[#0000FF] hover:underline mt-2 sm:mt-0"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
    </section>
  );
};

export default JLogin;
