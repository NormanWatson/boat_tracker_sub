import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Section */}
      <div className="bg-gradient-to-t from-red-900 to-red-500 text-white py-16 mt-35 px-8">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center ">
  
          {/* Text Content */}
          <div className="lg:w-2/3 text-center lg:text-left">
            <h1 className="text-5xl font-bold mt-10">WAVE</h1>
            <h2 className="text-3xl font-semibold mt-2">
              Watercraft Analytics & Vessel Exploration
            </h2>
            <p className="mt-4 text-lg">
              It visualizes real-time fishing vessel activity across the 
              Philippines, using geospatial data to track density, movement, 
              and fishing patterns—supporting sustainable fisheries management 
              through an interactive map.
            </p>
          </div>

          {/* Image */}
          <div className="lg:w-1/3 mt-6 lg:mt-0 flex justify-center">
            <img 
              src="/img/FMA.png" 
              alt="Fishing Boat" 
              className="w-60 h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Image Card Section */}
      <div className="bg-gradient-to-b from-red-900 to-red-500 text-white py-6 px-6 h-screen mt-35 relative rounded-lg m-10"> 
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Objectives of FMAs */}
          <div className="text-center -mt-16">
            <img src="/img/FMAOBJ.jpg" alt="Objectives" className="w-full h-full object-cover rounded-lg" />
            <h3 className="text-xl font-semibold mt-4">Objectives of FMAs</h3>
            <ul className="mt-2 text-white text-sm text-left">
              <li>✅ Promote sustainable fishing practices.</li>
              <li>✅ Implement science-based policies.</li>
              <li>✅ Strengthen stakeholder participation.</li>
            </ul>
          </div>

          {/* Card 2 - Why FMAs Matter */}
          <div className="text-center -mt-16">
            <img src="/img/FMAMATTER.jpg" alt="Why FMAs Matter" className="w-full h-full object-cover rounded-lg" />
            <h3 className="text-xl font-semibold mt-4">Why FMAs Matter</h3>
            <ul className="mt-2 text-white text-sm text-left">
              <li>✅ Overfishing threatens marine ecosystems.</li>
              <li>✅ FMAs regulate fishing to maintain fish stock.</li>
              <li>✅ Ensures long-term livelihood for fishers.</li>
            </ul>
          </div>

          {/* Card 3 - Challenges in Fisheries Management */}
          <div className="text-center -mt-16">
            <img src="/img/FMACHAL.png" alt="Challenges" className="w-full h-full object-cover rounded-lg" />
            <h3 className="text-xl font-semibold mt-4">Challenges in Fisheries Management</h3>
            <ul className="mt-2 text-white text-sm text-left">
              <li>❌ Illegal, unreported, and unregulated (IUU) fishing.</li>
              <li>❌ Climate change impacts on fish populations.</li>
              <li>❌ Need for stronger enforcement and compliance.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
