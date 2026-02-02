import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-5 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">John Doe</h1>
        <ul className="hidden md:flex gap-6 text-gray-600 font-medium">
          <li>Home</li>
          <li className="text-blue-600">About</li>
          <li>Projects</li>
          <li>Skills</li>
          <li>Experience</li>
        </ul>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          Get in Touch
        </button>
      </nav>

      {/* ABOUT HERO */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-gray-600 mb-6">
            Welcome to my portfolio! I’m <b>John Doe</b>, an aspiring full stack
            developer dedicated to building robust and user-friendly web
            applications.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Download Resume
          </button>
        </motion.div>

        <motion.img
          src="https://illustrations.popsy.co/blue/programming.svg"
          alt="About"
          className="w-full"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        />
      </section>

      {/* INFO STRIP */}
      <section className="grid md:grid-cols-3 gap-6 px-10">
        {[
          { title: "Age", value: "25" },
          { title: "Location", value: "San Francisco, CA" },
          { title: "Education", value: "B.Sc. Computer Science" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <h4 className="font-semibold">{item.title}</h4>
            <p className="text-gray-500">{item.value}</p>
          </div>
        ))}
      </section>

      {/* THREE CARDS */}
      <section className="grid md:grid-cols-3 gap-8 px-10 py-16">
        {[
          {
            title: "My Background",
            desc:
              "Bachelor’s degree in Computer Science with hands-on experience in Java, Spring Boot, React and Angular.",
            btn: "See My Resume",
          },
          {
            title: "What I Do",
            desc:
              "Design and develop full stack applications with secure REST APIs and modern UI frameworks.",
            btn: "View My Skills",
          },
          {
            title: "Why Work With Me",
            desc:
              "Strong problem-solving skills, collaborative mindset and focus on building scalable applications.",
            btn: "Contact Me",
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
            <p className="text-gray-600 mb-5">{card.desc}</p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
              {card.btn}
            </button>
          </motion.div>
        ))}
      </section>

      {/* CORE TECHNOLOGIES */}
      <section className="px-10 pb-16 text-center">
        <h2 className="text-2xl font-bold mb-6">Core Technologies</h2>

        <div className="flex flex-wrap justify-center gap-6">
          {[
            "Java",
            "Spring Boot",
            "React",
            "Angular",
            "PostgreSQL",
            "Firebase",
          ].map((tech, i) => (
            <div
              key={i}
              className="bg-white px-6 py-4 rounded-xl shadow text-gray-700 font-medium"
            >
              {tech}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg">
            Get in Touch
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500">
        © 2025 John Doe. All rights reserved.
      </footer>
    </div>
  );
}