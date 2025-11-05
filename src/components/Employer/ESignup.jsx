import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../config/axios";

const ESignup = () => {
  const [formData, setFormData] = useState({
    companyname: "",
    email: "",
    password: "",
    contact: "",
    location: "",
    aboutcompany: "",
  });

  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const { companyname, email, password, contact, location, aboutcompany } = formData;
    if (!companyname || !email || !password || !contact || !location || !aboutcompany) {
      return toast.error("All fields are required");
    }

    try {
      const response = await api.post("/auth/esignup", {
        companyname,
        email,
        password,
        contact,
        location,
        aboutcompany,
      });

      if (response.data.success) {
        toast.success("You have signed up successfully");
        navigate("/elogin", { replace: true });
      }
    } catch (error) {
      toast.error(error.response.data.message);
      setErrorMessage(error.response.data.message);
    }
  }

  return (
    <section className="bg-[#E7EAFC] min-h-screen flex justify-center items-center p-4">
      <div className="bg-white flex flex-col w-full max-w-[30rem] py-4 px-6 shadow-2xl rounded-lg sm:px-10 sm:py-6">
     
        <div className="text-[#0000FF] flex flex-col sm:flex-row justify-between items-center mb-6">
          <p className="font-bold text-xl text-center sm:text-left mb-2 sm:mb-0">
            EMPLOYER SIGNUP
          </p>
          <Link to={"/"} className="cursor-pointer text-sm hover:underline">
            Home
          </Link>
        </div>

        
        <form onSubmit={handleSubmit} className="flex flex-col gap-y-5 w-full">
          {errorMessage && <div className="text-red-500">{errorMessage}</div>}

          
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1">
              <label htmlFor="companyname" className="block text-sm font-medium mb-1">
                Company Name *
              </label>
              <input
                type="text"
                name="companyname"
                value={formData.companyname}
                onChange={(e) =>
                  setFormData({ ...formData, companyname: e.target.value })
                }
                placeholder="Enter Company Name"
                className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3"
              />
            </div>

            <div className="flex-1">
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter your email"
                className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3"
              />
            </div>
          </div>

          
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1 relative">
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Enter your password"
                className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-8 text-gray-400"
              >
                <FaRegEyeSlash />
              </button>
            </div>

            <div className="flex-1">
              <label htmlFor="contact" className="block text-sm font-medium mb-1">
                Contact
              </label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={(e) =>
                  setFormData({ ...formData, contact: e.target.value })
                }
                placeholder="024 567 8910"
                className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3"
              />
            </div>
          </div>

         
          <div>
            <label htmlFor="location" className="block text-sm font-medium mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              placeholder="Accra"
              className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3"
            />
          </div>

          
          <div>
            <label htmlFor="aboutcompany" className="block text-sm font-medium mb-1">
              About Company
            </label>
            <textarea
              name="aboutcompany"
              value={formData.aboutcompany}
              onChange={(e) =>
                setFormData({ ...formData, aboutcompany: e.target.value })
              }
              placeholder="Describe your company — what you do, your mission, and values..."
              className="border border-[#1b1ba3] rounded-lg w-full h-28 p-3 resize-none focus:ring-2 focus:ring-[#1b1ba3] outline-none"
            ></textarea>
          </div>

          
          <button
            type="submit"
            className="bg-[#1b1ba3] text-white font-bold rounded-lg h-10 w-full hover:bg-[#0000FF] transition-all duration-200"
          >
            Sign Up
          </button>

          
          <ul className="flex flex-wrap gap-4 font-medium mt-4 justify-center text-sm">
            <Link to="/jsignup" className="hover:text-[#1b1ba3]">
              Job Seeker
            </Link>
            <span>|</span>
            <Link className="text-[#0000FF]">Employer</Link>
          </ul>
        </form>
      </div>
    </section>
  );
};

export default ESignup;
