import {
  FaTelegramPlane,
  FaLinkedin,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaGithub,
} from "react-icons/fa";

export default function Home({ setPage }) {
  return (
    <section
      id="home"
      className="
        min-h-screen flex items-center
        -mt-[60px]
        bg-gradient-to-br from-[#1b1f3b] via-[#0b0e1a] to-[#3b1a5a]
        text-white px-6 md:px-16 pt-28
      "
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold">
            Hi, I’m{" "}
            <span className="text-indigo-400">Sisay Tibebu</span>
          </h1>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl">
            Full-Stack Developer skilled in React, Node.js, PHP, C#, MySQL,
            PostgreSQL, MongoDB, Bootstrap, and Tailwind CSS. I specialize in
            building fast, scalable, and user-friendly applications, focusing on
            clean, maintainable code and seamless digital experiences.
          </p>

          {/* BUTTONS */}
          {/* BUTTONS */}
<div className="flex gap-5 flex-wrap">

{/* VIEW PROJECTS */}
<button
  onClick={() => setPage("projects")}
  className="
    relative px-7 py-3 rounded-xl
    bg-gradient-to-r from-indigo-500 to-purple-600
    text-white font-semibold
    shadow-lg shadow-indigo-500/40
    transition-all duration-300
    hover:scale-105 hover:shadow-indigo-500/70
    active:scale-95
    focus:outline-none focus:ring-2 focus:ring-indigo-400
  "
>
See Projects
</button>

{/* CONTACT ME */}
<button
  onClick={() => setPage("contact")}
  className="
    relative px-7 py-3 rounded-xl
    border border-indigo-400
    text-indigo-300 font-semibold
    backdrop-blur-md
    transition-all duration-300
    hover:bg-indigo-500 hover:text-white
    hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/40
    active:scale-95
    focus:outline-none focus:ring-2 focus:ring-indigo-400
  "
>
  Contact Me
</button>

</div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col items-center gap-8">

          {/* PROFILE IMAGE */}
          <div
            className="
              w-64 h-64 sm:w-72 sm:h-72 rounded-full
              border-4 border-indigo-400
              overflow-hidden shadow-2xl
            "
          >
            <img
              src="/sis.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex flex-wrap justify-center gap-4">
             <SocialLink href="https://t.me/time_know" icon={<FaTelegramPlane />} />
                        <SocialLink href="#" icon={<FaLinkedin />} />
                        <SocialLink href="https://wa.me/251973799779" icon={<FaWhatsapp />} />
                        <SocialLink href="#" icon={<FaFacebook />} />
                        <SocialLink href="#" icon={<FaTwitter />} />
                        <SocialLink href="#" icon={<FaInstagram />} />
                        <SocialLink href="mailto:Sisay@braveseedeth.com" icon={<FaEnvelope />} />
                        <SocialLink href="https://github.com/sisaytibebu/" icon={<FaGithub />} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* SOCIAL ICON COMPONENT */
function SocialLink({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="
        w-11 h-11 flex items-center justify-center
        rounded-full bg-white/10
        hover:bg-indigo-500
        transition-all hover:scale-110
      "
    >
      <span className="text-lg text-white">{icon}</span>
    </a>
  );
}
