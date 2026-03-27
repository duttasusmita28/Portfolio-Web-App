import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 px-5 sm:px-10 md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development.
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative flex flex-col gap-24">
        {/* Vertical Line */}
        <div className="absolute left-6 sm:left-1/2 top-0 h-full w-1 bg-white/30 sm:-translate-x-1/2"></div>

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex flex-col sm:flex-row pl-14 sm:pl-0 sm:${index % 2 === 0 ? "justify-start" : "justify-end"}
               mb-16`}
          >

            {/* Timeline Circle */}
            <div className="absolute left-6 sm:left-1/2 top-6 -translate-x-1/2 z-10 bg-gray-900 border-4 border-[#8245ec] w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Card */}
            <div
              className={`w-full sm:w-[480px] bg-gray-900 border border-white/20
              rounded-2xl p-5 sm:p-6 shadow-2xl backdrop-blur-md
              shadow-[0_0_25px_1px_rgba(130,69,236,0.35)]
              h-auto min-h-fit overflow-visible
              transform transition-transform duration-300 hover:scale-[1.03]
              ${index % 2 === 0
                  ? "sm:mr-auto sm:pr-24"
                  : "sm:ml-auto sm:pl-24"
                }`}
            >
              {/* Header */}
              <div className="flex items-center gap-6">
                {/* Logo */}
                <div className="w-20 h-14 bg-white rounded-md overflow-hidden">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-gray-300">{edu.school}</p>
                  <p className="text-sm text-gray-500 mt-1">{edu.date}</p>
                </div>
              </div>

              {/* Grade */}
              {edu.grade && (
                <p className="mt-4 text-gray-400 font-semibold">
                  Grade: {edu.grade}
                </p>
              )}

              {/* Description */}
              <p className="mt-4 text-gray-400 text-left md:text-justify leading-relaxed tracking-wide">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
