import { createContext, useState } from "react";
import { api } from "../config/axios.js";
import { useNavigate } from "react-router-dom";


export const JobSeekerAuthContext = createContext(null);

export function JobSeekerAuthProvider({
    children
}) {
    const [jobSeeker, setJobSeeker] = useState(null);
    const [loading, setLoading] = useState(true);
    

    async function jobSeekerLogin(email, password) {
        try {
            const res = await api.post('/auth/jlogin',{
                email,
                password,
            });

            if(res.data.success) {
                setJobSeeker(res.data.jobSeeker);
                setLoading(false);
                return res.data;
            }
        } catch (error) {
            setLoading(false);
            console.log(error);
        }
    };

    async function jobSeekerLogout() {
        
        
        try {
            const res = await api.post('auth/jlogout');
            
            if(res.data.success) {
                setJobSeeker(null);
                 window.location.href = "/";
                return res.data;
            }
        } catch (error) {
            console.log('logout failed', error);
        }
    };

      function updateJobSeeker(updatedJobSeeker) {
    setJobSeeker(updatedJobSeeker);
    localStorage.setItem("jobSeeker", JSON.stringify(updatedJobSeeker));
  }

    return (
        <JobSeekerAuthContext.Provider value={{jobSeeker, setJobSeeker, loading, jobSeekerLogin, jobSeekerLogout, updateJobSeeker}}>
            {children}
        </JobSeekerAuthContext.Provider>
    )
}