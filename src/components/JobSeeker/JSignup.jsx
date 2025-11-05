import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaLinkedin, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../config/axios";

const JsignUp = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    contact: "",
    location: "",
    skills: "",
  });

  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const { firstname, lastname, email, password, contact, location, skills } = formData;
    if (!firstname || !lastname || !email || !password || !contact || !location || !skills) {
      return toast.error("All fields are required");
    }

    try {
      const response = await api.post("/auth/jsignup", {
        firstname,
        lastname,
        email,
        password,
        contact,
        location,
        skills,
      });

      if (response.data.success) {
        toast.success("You have signed up successfully");
        navigate("/jlogin", { replace: true });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
      setErrorMessage(error.response?.data?.message);
    }
  }

  return (
    <section className="bg-[#E7EAFC] p-6 flex justify-center items-center min-h-screen">
      <div className="bg-white flex flex-col w-[30rem] py-10 shadow-2xl rounded-lg relative">

       
        <div className="text-[#0000FF] flex flex-col sm:flex-row justify-between items-center mb-6">
          <p className="font-bold text-xl text-center sm:text-left mb-2 sm:mb-0">JOBSEEKER SIGNUP</p>
          <Link to={"/"} className="text-[#1b1ba3] font-medium hover:underline">
            Home
          </Link>
        </div>

        
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col gap-3 mb-5">
            
            {/* <div className="flex gap-5 justify-center">
              <FcGoogle size={25} />
              <FaFacebook size={25} className="text-[#0000FF]" />
              <FaLinkedin size={25} className="text-[#0505ac]" />
            </div> */}
            {/* <div className="flex text-gray-400 justify-center items-center gap-2">
              <hr className="w-16 border-gray-300" />
              <p>or continue with</p>
              <hr className="w-16 border-gray-300" />
            </div> */}
          </div>

          
          <div className="flex flex-col gap-5 w-full px-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-y-5">
              {errorMessage && <div className="text-red-500">{errorMessage}</div>}

              
              <div className="flex gap-3">
                <div className="w-1/2">
                  <label htmlFor="firstname">First Name *</label>
                  <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={(e) =>
                      setFormData({ ...formData, firstname: e.target.value })
                    }
                    placeholder="Enter first name"
                    className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                  />
                </div>

                <div className="w-1/2">
                  <label htmlFor="lastname">Last Name *</label>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={(e) =>
                      setFormData({ ...formData, lastname: e.target.value })
                    }
                    placeholder="Enter last name"
                    className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                  />
                </div>
              </div>

              
              <div className="flex gap-3">
                <div className="w-1/2">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                  />
                </div>

                <div className="relative w-1/2">
                  <label htmlFor="password">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Enter your password"
                    className="border border-[#1b1ba3] rounded-lg h-10 w-full pr-12 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-8 text-gray-500"
                  >
                    <FaRegEyeSlash />
                  </button>
                </div>
              </div>

              
              <div className="flex flex-col gap-3">
                <div className="flex gap-3">
                  <div className="w-1/2">
                    <label htmlFor="contact">Contact *</label>
                    <input
                      type="text"
                      name="contact"
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({ ...formData, contact: e.target.value })
                      }
                      placeholder="024 567 8910"
                      className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                    />
                  </div>
                  <div className="w-1/2">
                    <label htmlFor="location">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      placeholder="e.g., Accra, Ghana"
                      className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="skills">Skills *</label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={(e) =>
                      setFormData({ ...formData, skills: e.target.value })
                    }
                    placeholder="e.g., React, Tailwind, JavaScript"
                    className="border border-[#1b1ba3] rounded-lg w-full h-10 p-3 focus:outline-none focus:ring-2 focus:ring-[#1b1ba3]"
                  />
                </div>
              </div>

              
              <button
                type="submit"
                className="bg-[#1b1ba3] text-white font-bold rounded-lg h-10 w-full cursor-pointer hover:bg-[#14148a] transition"
              >
                Sign Up
              </button>
            </form>

            
            <ul className="flex gap-4 font-medium mt-4 justify-center">
              <Link className="text-[#0000FF]">Job Seeker</Link>
              <span>|</span>
              <Link to="/esignup" className="hover:text-[#1b1ba3]">
                Employer
              </Link>
              {/* <span>|</span> */}
              {/* <Link to={"/asignup"} className="hover:text-[#1b1ba3]">
                Admin
              </Link> */}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JsignUp;
