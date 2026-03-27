import React from "react";

// Certificates data
const certificates = [
  {
    name: "Marketing Analytics With Meta",
    issuer: "Meta",
    year: "2026"
  },
  {
    name: "AI in Marketing",
    issuer: "IIT Roorkee",
    year: "2025"
  },
  // {
  //   name: "IBM - SAP",
  //   issuer: "IBM",
  //   year: "2025"
  // },
  // {
  //   name: "Six Sigma (Green Belt)",
  //   issuer: "Six Sigma",
  //   year: "2025"
  // },
  {
    name: "HubSpot SEO II Certified",
    issuer: "HubSpot Academy",
    year: "2025"
  },
  {
    name: "HubSpot Digital Marketing Certified",
    issuer: "HubSpot Academy",
    year: "2025"
  },
  {
    name: "SEBI-Investor Certification Examination",
    issuer: "NISM",
    year: "2024"
  },
  {
    name: "Power BI for Beginners",
    issuer: "Skill Up",
    year: "2023"
  },
  {
    name: "Business Analytics With Excel",
    issuer: "Skill Up",
    year: "2023"
  },
  {
    name: "Diploma In Computing",
    issuer: "Karimganj College Computer Centre",
    year: "2017"
  }
];

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="py-24 px-[8vw] md:px-[6vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CERTIFICATIONS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Professional certifications and courses that enhance my expertise and skills
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-white/20 rounded-2xl p-6 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
            transform transition-transform duration-300 hover:scale-105 backdrop-blur-md"
          >
            {/* Certificate Icon/Header */}
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#8245ec] to-[#a855f7] rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
            </div>

            {/* Certificate Name */}
            <h3 className="text-lg font-semibold text-white text-center mb-2 min-h-[56px] flex items-center justify-center">
              {cert.name}
            </h3>

            {/* Issuer */}
            <p className="text-sm text-gray-400 text-center mb-2">
              {cert.issuer}
            </p>

            {/* Year */}
            <p className="text-xs text-purple-400 text-center font-medium">
              {cert.year}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;