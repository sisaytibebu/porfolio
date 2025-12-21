import {
  FaReact,
  FaNodeJs,
  FaPhp,
  FaDatabase,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiDotnet,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiTailwindcss,
} from "react-icons/si";

export default function Services() {
  const services = [
    {
      title: "React Development",
      icon: <FaReact className="text-sky-400" />,
      description:
        "Building fast, responsive, and interactive user interfaces using modern React.",
    },
    {
      title: "Node.js Backend",
      icon: <FaNodeJs className="text-green-400" />,
      description:
        "Creating scalable backend APIs and server-side logic with Node.js.",
    },
    {
      title: "PHP Development",
      icon: <FaPhp className="text-indigo-400" />,
      description:
        "Developing secure and dynamic server-side applications using PHP.",
    },
    {
      title: "C# / .NET Development",
      icon: <SiDotnet className="text-purple-400" />,
      description:
        "Building reliable backend systems and APIs using C# and .NET.",
    },
    {
      title: "MongoDB",
      icon: <SiMongodb className="text-green-500" />,
      description:
        "Managing flexible and scalable NoSQL databases for modern applications.",
    },
    {
      title: "PostgreSQL",
      icon: <SiPostgresql className="text-blue-400" />,
      description:
        "Handling relational data with powerful PostgreSQL databases.",
    },
    {
      title: "MySQL",
      icon: <SiMysql className="text-orange-400" />,
      description:
        "Designing and optimizing structured databases using MySQL.",
    },
    {
      title: "Database Design",
      icon: <FaDatabase className="text-yellow-400" />,
      description:
        "Creating efficient database structures focused on performance.",
    },
    {
      title: "Bootstrap",
      icon: <FaBootstrap className="text-purple-500" />,
      description:
        "Building responsive layouts quickly using Bootstrap components.",
    },
    {
      title: "Tailwind CSS",
      icon: <SiTailwindcss className="text-cyan-400" />,
      description:
        "Designing modern UI using utility-first Tailwind CSS.",
    },
  ];

  return (
    <section
      id="services"
      className="
        -mt-[60px]
        px-8 py-20
        max-w-7xl mx-auto
      "
    >
      {/* SECTION TITLE */}
      <h2 className="text-4xl font-bold text-indigo-400 mb-4 text-center">
        Services & Skills
      </h2>

      {/* SECTION DESCRIPTION */}
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
        Full-Stack Developer skilled in React, Node.js, PHP, C#, MySQL,
        PostgreSQL, MongoDB, Bootstrap, and Tailwind CSS.
      </p>

      {/* SERVICES GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="
              bg-gray-800 p-6 rounded-2xl
              border border-gray-700
              hover:border-indigo-400
              hover:scale-105
              transition-all duration-300
              shadow-lg
            "
          >
            {/* ICON */}
            <div className="text-4xl mb-4">
              {service.icon}
            </div>

            {/* TITLE */}
            <h3 className="text-lg font-semibold text-white mb-2">
              {service.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-400 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
