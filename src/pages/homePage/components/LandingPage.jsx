import React from "react";
import LandingPic1 from "../../../assets/images/LandingPic1.jpg";

const LandingPage = () => {
  return (
    <section>
      <div
        className="bg-cover bg-center h-screen relative"
        style={{ backgroundImage: `url(${LandingPic1})` }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/45"></div>

        
        <div className="absolute text-white text-3xl md:text-5xl font-medium  top-50 md:top-50  md:right-80 right-7  ">
          <p className="text-[#0000FF] font-bold">
            100+{" "}
            <span className="text-white font-medium">
              Jobs posted last week
            </span>
          </p>
        </div>

        
        <div className="absolute bg-[#387DD7]/55 w-full px-4 py-5 bottom-20">
          <div className="flex flex-col md:flex-row gap-4 md:gap-10 items-center justify-center">
            
            <div className="bg-white px-4 py-2 rounded w-full max-w-sm text-center">
              What are you looking for?
            </div>

            
            <div className="bg-white px-4 py-2 flex justify-center items-center rounded w-full max-w-sm">
              <p>Jobs in your area?</p>
              
            </div>

            
            <div className="bg-white px-4 py-2 flex justify-center items-center rounded w-full max-w-sm">
              <p>We've got you covered</p>
              
            </div>

           
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
