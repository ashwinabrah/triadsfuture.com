import { ExternalLink, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Portfolio() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  const projects = [
    {
      title: "E-Commerce Revolution",
      category: "Web Development",
      description: "Complete e-commerce platform with custom CMS.",
      color: "from-blue-500/30 to-cyan-500/30",
      sites: [
        {
          name: "StackUp Learning",
          url: "https://stackuplearning.com",
        },
      ],
    },
    {
      title: "Brand Identity 2.0",
      category: "Branding",
      description: "Full rebrand for a leading fintech startup.",
      color: "from-purple-500/30 to-pink-500/30",
      sites: [
        {
          name: "StackUp Learning",
          url: "https://stackuplearning.com",
        },
      ],
    },
    {
      title: "Social Impact Campaign",
      category: "Digital Marketing",
      description: "10M+ reach in 30 days through strategic targeting.",
      color: "from-green-500/30 to-emerald-500/30",
      sites: [
        {
          name: "StackUp Learning",
          url: "https://stackuplearning.com",
        },
      ],
    },
    {
      title: "Mobile Banking App",
      category: "UI/UX Design",
      description: "Award-winning mobile banking experience.",
      color: "from-orange-500/30 to-red-500/30",
      sites: [
        {
          name: "StackUp Learning",
          url: "https://stackuplearning.com",
        },
      ],
    },
    {
      title: "SaaS Dashboard",
      category: "Product Design",
      description: "Enterprise analytics and visualization platform.",
      color: "from-indigo-500/30 to-blue-500/30",
      sites: [
        {
          name: "StackUp Learning",
          url: "https://stackuplearning.com",
        },
      ],
    },
    {
      title: "AI Integration",
      category: "Development",
      description: "Custom AI-powered chatbot solution for businesses.",
      color: "from-teal-500/30 to-cyan-500/30",
      sites: [
        {
          name: "StackUp Learning",
          url: "https://stackuplearning.com",
        },
      ],
    },
  ];

  const selectedProject =
    selectedProjectIndex !== null ? projects[selectedProjectIndex] : null;

  useEffect(() => {
    if (selectedProjectIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProjectIndex]);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-16 w-full">
        {/* Heading */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Real results. Real impact. Real innovation.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
          {projects.map((project, index) => (
            <button
              key={index}
              onClick={() => setSelectedProjectIndex(index)}
              className="group relative w-full max-w-sm h-[360px] rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br from-gray-900 to-gray-800 hover:-translate-y-2 transition-all duration-300 text-left"
              type="button"
            >
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-40 group-hover:opacity-70 transition-opacity duration-300`}
              />

              {/* Dark Fade Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />

              {/* Hover Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="pt-2">
                  <ExternalLink className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Default View */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end space-y-2 group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold">{project.title}</h3>
              </div>

              {/* Border */}
              <div className="absolute inset-0 border border-white/10 group-hover:border-blue-500/50 rounded-2xl transition-colors duration-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <button
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProjectIndex(null)}
            aria-label="Close modal"
          />
          <div className="relative w-[min(92vw,48rem)] max-h-[85vh] overflow-y-auto bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">
            <button
              onClick={() => setSelectedProjectIndex(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <p className="text-sm text-blue-400 uppercase tracking-wider">
                {selectedProject.category}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold">
                {selectedProject.title}
              </h3>
              <p className="text-white/70">{selectedProject.description}</p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-white/50 uppercase tracking-widest">
                Live Projects
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProject.sites.map((site) => {
                  const initials = site.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

                  return (
                    <a
                      key={site.url}
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center text-sm font-semibold text-blue-400">
                        {initials}
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{site.name}</p>
                        <p className="text-white/50 text-sm">{site.url}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
