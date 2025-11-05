import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/homePage/HomePage";
import Loader from "./components/Loader";
import { useEffect, useState } from "react";
import About from "./pages/aboutPage/About";
import ContactUs from "./pages/ContactUs/ContactUs";
import ESignup from "./components/Employer/ESignup";
import ELogin from "./components/Employer/Elogin";
import ASignup from "./components/Admin/ASignup";
import ALogin from "./components/Admin/ALogin";
import AForgotPassword from "./components/Admin/AForgotPassword";
import EForgotPassword from "./components/Employer/EforgotPassword";
import AResetPassword from "./components/Admin/AResetPassword";
import EResetPassword from "./components/Employer/EResetPassword";
import RootLayout from "./layout/RootLayout";
import Welcome from "./pages/adminDashboard/Welcome";
import Applicants from "./pages/adminDashboard/components/Applicants";
import Employers from "./pages/adminDashboard/components/Employers";
import Statistics from "./pages/adminDashboard/components/Statistics";
import JsignUp from "./components/JobSeeker/JSignup";
import JLogin from "./components/JobSeeker/JLogin";
import EmployerLayout from "./layout/EmployerLayout";
import EWelcome from "./pages/employerDashboard/components/EWelcome";
import EProfile from "./pages/employerDashboard/components/EProfile";
import MyJobs from "./pages/employerDashboard/components/MyJobs";
import Applications from "./pages/employerDashboard/components/Applications";
import JobSeekerLayout from "./layout/JobSeekerLayout";
import AppliedJobs from "./pages/joobSeekerDashboard/components/AppliedJobs";
import SavedJobs from "./pages/joobSeekerDashboard/components/SavedJobs";
import JProfile from "./pages/joobSeekerDashboard/components/JProfile";
import JForgotPassword from "./components/JobSeeker/JForgotPassword";
import JResetPassword from "./components/JobSeeker/JResetPassword";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/about", element: <About /> },
  { path: "/contactUs", element: <ContactUs /> },
  { path: "/esignup", element: <ESignup /> },
  { path: "/elogin", element: <ELogin /> },
  { path: "/asignup", element: <ASignup /> },
  { path: "/alogin", element: <ALogin /> },
  { path: "/aforgotpassword", element: <AForgotPassword /> },
  { path: "/eforgotpassword", element: <EForgotPassword /> },
  { path: "/jforgotpassword", element: <JForgotPassword /> },
  { path: "aresetpassword/:token", element: <AResetPassword /> },
  { path: "eresetpassword/:token", element: <EResetPassword /> },
  { path: "jresetpassword/:token", element: <JResetPassword /> },
  { path: "/jsignup", element: <JsignUp /> },
  { path: "/jlogin", element: <JLogin /> },

  {
    path: "/rootlayout",
    element: <RootLayout />,
    children: [
      { index: true, element: <Welcome /> },
      { path: "applicants", element: <Applicants /> },
      { path: "employers", element: <Employers /> },
      { path: "statistics", element: <Statistics /> },
    ],
  },
  {
    path: "/employer",
    element: <EmployerLayout />,
    children: [
      { index: true, element: <EWelcome /> },
      { path: "overview", element: <EWelcome /> },
      { path: "profile", element: <EProfile /> },
      { path: "jobs", element: <MyJobs /> },
      { path: "applications", element: <Applications /> },
    ],
  },

  {path: "/jobseeker",
    element: <JobSeekerLayout />,
    children: [
      {index: true, element: <JProfile />},
      {path: 'welcome', element: <JProfile />},
      {path: 'applied', element: <AppliedJobs />},
      {path: 'saved', element: <SavedJobs  />}
    ]
  }
]);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a short delay (e.g., data fetching)
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return <RouterProvider router={router} />;


}

export default App;
