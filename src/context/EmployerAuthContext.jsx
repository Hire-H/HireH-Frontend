import { createContext, useState, useEffect } from "react";
import { api } from "../config/axios.js";

export const EmployerAuthContext = createContext(null);

export function EmployerAuthProvider({ children }) {
  const [employer, setEmployer] = useState(null);
  const [loading, setLoading] = useState(true);

  //Load employer from localStorage on mount
  useEffect(() => {
  try {
    const storedEmployer = localStorage.getItem("employer");
    if (storedEmployer && storedEmployer !== "undefined") {
      setEmployer(JSON.parse(storedEmployer));
    }
  } catch (error) {
    console.error("Failed to parse employer from localStorage:", error);
    localStorage.removeItem("employer"); // clean up bad data
  } finally {
    setLoading(false);
  }
}, []);


  
  async function employerLogin(email, password) {
    try {
      const res = await api.post("/auth/elogin", { email, password });

      if (res.data.success) {
        setEmployer(res.data.employer);
        localStorage.setItem("employer", JSON.stringify(res.data.employer));
        setLoading(false);
        return res.data;
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  
  async function employerLogout() {
    try {
      const res = await api.post("/auth/elogout");

      if (res.data.success) {
        setEmployer(null);
        localStorage.removeItem("employer");

        
        window.location.href = "/";
        return res.data;
      }
    } catch (error) {
      console.log("Logout failed", error);
    }
  }

  
  function updateEmployer(updatedEmployer) {
    setEmployer(updatedEmployer);
    localStorage.setItem("employer", JSON.stringify(updatedEmployer));
  }

  

  return (
    <EmployerAuthContext.Provider
      value={{
        employer,
        setEmployer,
        loading,
        employerLogin,
        employerLogout,
        updateEmployer,
      }}
    >
      {children}
    </EmployerAuthContext.Provider>
  );
}
