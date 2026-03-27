import React from "react";

// Projects data
const projects = [
  {
    title: "Unveiling Agent Preferences and Competitive Strategies",
    description: "An in-depth qualitative exploration of Bajaj Allianz General Insurance and competing insurers in Guwahati, Assam. Analyzed agent sentiment, highlighting satisfaction with training and support, but concerns over commission structures and competitive pressures.",
    location: "Guwahati, Assam",
    keyFindings: "Analysed agent sentiment, highlighting satisfaction with training and support, but concerns over commission structures and competitive pressures.",
    skills: ["Market Research", "Qualitative Analysis", "Competitive Analysis", "Agent Relations", "Insurance Industry"]
  },
  {
    title: "Unravelling the Comprehensive Health Implications of Whey Protein Supplementation",
    description: "A deep dive factor-analysis study conducted in Pune examining consumer knowledge, perceived effectiveness, and influence of social preferences on whey protein consumption. The research provided insights into health supplement usage patterns and consumer behavior.",
    location: "Pune",
    keyFindings: "Analysed consumer knowledge, perceived effectiveness, and influence of social preferences on whey protein consumption.",
    skills: ["Factor Analysis", "Consumer Research", "Health & Wellness", "Statistical Analysis", "Survey Design"]
  }
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-1"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Academic and professional projects showcasing research and analytical capabilities
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-white/20 rounded-2xl p-8 shadow-[0_0_25px_1px_rgba(130,69,236,0.35)]
            transform transition-transform duration-300 hover:scale-105 backdrop-blur-md"
          >
            {/* Project Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#8245ec] to-[#a855f7] rounded-lg flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white leading-tight">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Project Description */}
            <p className="text-gray-400 leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Project Details */}
            <div className="space-y-2">
              {project.location && (
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-sm text-gray-300">{project.location}</p>
                </div>
              )}

              {project.keyFindings && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-white mb-2">Key Findings:</p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {project.keyFindings}
                  </p>
                </div>
              )}
            </div>

            {/* Tags/Skills */}
            {project.skills && (
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-[#8245ec]/20 border border-[#8245ec]/50 text-purple-300 text-xs px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;