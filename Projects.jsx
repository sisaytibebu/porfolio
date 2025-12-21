export default function Projects() {
  const projects = [
    {
      title: "Brave Seed Academy",
      description: "Empowers learners with practical skills and knowledge through hands-on training and real-world projects, helping students grow with confidence and achieve their goals.",
      image: "/projects/brave.jpg",
      demo: "https://braveseedeth.com"
    },
    {
      title: "Dorm Management System",
      description:
        "A web-based system for managing students, rooms, attendance, and reports.",
      image: "/projects/dorm.png",
      demo: "https://dormms.kesug.com",
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio showcasing projects, skills, and contact form.",
      image: "/projects/portfolio.png",
      demo: "https://my.braveseedeth.com"
    },
    {
      title: "Student Grading and Ranking System",
      description: "Automates grade calculation and ranks students based on performance, providing clear insights for educators and helping track academic progress efficiently.",
      image: "/projects/data.png",
      demo: "https://data.braveseedeth.com"
    }
  ];

  return (
    <section id="projects" className="px-8 py-24 max-w-7xl mx-auto text-white">
      <h2 className="text-4xl font-bold text-center mb-14">
        My <span className="text-sky-400">Projects</span>
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden
                       flex flex-col transform transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
          >
            <div className="h-44 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition duration-500 hover:scale-110"
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-gray-200 mb-5">{project.description}</p>

              {/* Moving Live Demo Button */}
              <div className="mt-auto text-center">
                <a
                  href={project.demo || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block px-12 py-2 rounded-lg
                             bg-gradient-to-r from-sky-400 to-indigo-500
                             text-white font-bold
                             animate-bounce
                             shadow-lg hover:scale-110 transition-transform duration-300"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
