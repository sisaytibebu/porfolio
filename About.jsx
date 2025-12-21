export default function About() {
  return (
    <section
      id="about"
      className="
        -mt-[60px]
        px-8 py-20
        max-w-6xl mx-auto
      "
    >
      {/* SECTION TITLE */}
      <h2 className="text-4xl font-bold text-indigo-400 mb-6 text-center">
        About Me
      </h2>

      {/* DESCRIPTION */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg">
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          Hi, I’m <span className="text-indigo-400 font-semibold">Sisay Tibebu</span>,
          a passionate <span className="font-semibold">Full-Stack Developer</span>{" "}
          with experience in building modern, scalable, and user-friendly web
          applications. I enjoy turning complex problems into simple,
          efficient solutions.
        </p>

        <p className="text-gray-400 leading-relaxed mb-6">
          I work across both frontend and backend technologies, including
          React, Node.js, PHP, C#, MySQL, PostgreSQL, MongoDB, Bootstrap,
          and Tailwind CSS. My focus is on writing clean, maintainable code
          and delivering seamless digital experiences.
        </p>

        <p className="text-gray-400 leading-relaxed mb-8">
          I’m constantly learning new technologies and improving my skills
          to stay up-to-date with industry standards. I value collaboration,
          performance, and building solutions that make a real impact.
        </p>

        {/* HIGHLIGHTS */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
            <h3 className="text-indigo-400 font-semibold mb-2">
              What I Do
            </h3>
            <ul className="text-gray-400 space-y-2">
              <li>• Full-Stack Web Development</li>
              <li>• REST API Development</li>
              <li>• Database Design & Optimization</li>
              <li>• Responsive UI Development</li>
            </ul>
          </div>

          <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
            <h3 className="text-indigo-400 font-semibold mb-2">
              My Approach
            </h3>
            <ul className="text-gray-400 space-y-2">
              <li>• Clean & Maintainable Code</li>
              <li>• Performance-Focused Solutions</li>
              <li>• User-Centered Design</li>
              <li>• Scalable Architecture</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
