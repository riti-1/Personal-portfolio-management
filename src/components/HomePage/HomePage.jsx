import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-5 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">Ritismita Bal</h1>
        <ul className="hidden md:flex gap-6 text-gray-600 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
          <li className="hover:text-blue-600 cursor-pointer">Projects</li>
          <li className="hover:text-blue-600 cursor-pointer">Skills</li>
          <li className="hover:text-blue-600 cursor-pointer">Experience</li>
        </ul>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          Get in Touch
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Hi, I’m <span className="text-blue-600">Ritismita Bal</span>
          </h2>
          <p className="text-gray-600 mb-6">
            Aspiring Full Stack Developer passionate about building modern web
            applications using Java Spring Boot, React, and Angular.
          </p>
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
              View My Work
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg">
              Contact Me
            </button>
          </div>
        </motion.div>

        <motion.img
          src="https://illustrations.popsy.co/blue/work-from-home.svg"
          alt="Developer"
          className="w-full"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        />
      </section>

      {/* INFO CARDS */}
      <section className="grid md:grid-cols-3 gap-6 px-10">
        {[
          { title: "Projects Showcase", desc: "Explore my portfolio of applications" },
          { title: "Skills Dashboard", desc: "Review my technical expertise" },
          { title: "Work Experience", desc: "Professional journey & achievements" },
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
            <p className="text-gray-500">{card.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* FEATURED PROJECTS */}
      <section className="px-10 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Portfolio Management Platform",
            "Client Collaboration App",
            "Finance Tracker",
          ].map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow p-5"
            >
              <div className="h-40 bg-blue-100 rounded mb-4"></div>
              <h3 className="font-semibold text-lg mb-2">{project}</h3>
              <p className="text-gray-500 mb-4">
                Full-stack application with modern UI and backend integration.
              </p>
              <button className="text-blue-600 font-medium">View Project</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS + CONTACT */}
      <section className="grid md:grid-cols-2 gap-10 px-10 pb-20">
        {/* SKILLS */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-xl shadow"
        >
          <h3 className="text-xl font-semibold mb-4">Skills Dashboard</h3>
          <div className="space-y-3">
            {["Java", "Spring Boot", "React", "Angular", "MySQL"].map(
              (skill, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span>{skill}</span>
                    <span>80%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded">
                    <div className="bg-blue-600 h-2 w-4/5 rounded"></div>
                  </div>
                </div>
              )
            )}
          </div>
        </motion.div>

        {/* CONTACT */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-xl shadow"
        >
          <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded"
            />
            <textarea
              placeholder="Your Message"
              className="w-full border p-3 rounded h-32"
            ></textarea>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full">
              Send Message
            </button>
          </form>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500">
        © 2025 John Doe. All rights reserved.
      </footer>
    </div>
  );
}