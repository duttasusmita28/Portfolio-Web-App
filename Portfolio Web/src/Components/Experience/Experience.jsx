import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 px-5 sm:px-10 md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 sm:left-1/2 top-0 h-full w-1 bg-white/30 sm:-translate-x-1/2"></div>

        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative flex flex-col sm:flex-row pl-12 sm:pl-0 ${index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"}
               mb-16`}
          >
            {/* Timeline dot */}
            <div className="absolute left-6 sm:left-1/2 w-6 h-6 bg-[#8245ec] border-4 border-white rounded-full z-10 top-6 sm:-translate-x-1/2"></div>

            {/* Card */}
            <div
              className="w-full sm:max-w-[420px] bg-gray-900 border border-white/10 
  rounded-2xl p-5 sm:p-6 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
  transition-transform duration-300 hover:scale-105"
            >
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-md overflow-hidden">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {experience.role}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {experience.company}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {experience.date}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-gray-400 line-clamp-5">
                {experience.desc}
              </p>

              {/* Skills */}
              <div className="mt-4">
                <p className="text-sm font-medium text-white mb-2">Skills</p>
                <div className="flex flex-wrap gap-2 max-h-[120px] overflow-hidden">
                  {experience.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-[#8245ec] text-white text-xs px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
