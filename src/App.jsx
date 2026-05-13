import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
} from 'lucide-react'

const projects = [
  {
    title: 'AR Book Review App',
    desc: 'Interactive AR-based book review platform with barcode scanning, Google Books API integration, ratings, reviews, and text-to-speech summaries.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
  },
  {
    title: 'Cotton Leaf Disease Detection',
    desc: 'Deep learning based crop disease detection system using CNN techniques for early identification of cotton leaf diseases.',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',
  },
  {
    title: 'Proximity Sensing System',
    desc: 'Arduino-powered hardware project with real-time proximity detection and threshold-based alert mechanism.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-xl bg-black/20 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

          <h1 className="text-3xl font-black tracking-wide bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Kavya
          </h1>

          <div className="flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-screen max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-8 pt-32">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1"
        >
          <p className="text-cyan-400 text-lg mb-4 font-semibold">
            HELLO THERE 👋
          </p>

          <h1 className="text-6xl md:text-7xl font-black leading-tight">
            I'm{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Dommaraju Kavya
            </span>
          </h1>

          <h2 className="mt-6 text-2xl md:text-3xl font-bold text-gray-300">
            AI Engineer • Full Stack Developer • Creative Technologist
          </h2>

          <p className="mt-8 text-lg text-gray-400 leading-9 max-w-2xl">
            Passionate about building intelligent applications,
            immersive digital experiences, and innovative software
            solutions using AI, Machine Learning, React, and
            modern web technologies.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="/resume.pdf"
              download
              className="bg-cyan-400 hover:bg-cyan-300 text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition"
            >
              <Download size={20} />
              Download Resume
            </a>

            <a
              href="#projects"
              className="border border-cyan-400 px-8 py-4 rounded-2xl font-bold hover:bg-cyan-400 hover:text-black transition"
            >
              View Projects
            </a>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-6 mt-10">
            <a
              href="https://github.com/KavyaDommaraju"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-4 rounded-2xl hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              <Github />
            </a>

            <a
              href="https://in.linkedin.com/in/dommaraju-kavya-bb3327275"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-4 rounded-2xl hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              <Linkedin />
            </a>

            <a
              href="mailto:kavya.dommaraju1@gmail.com"
              className="bg-white/10 p-4 rounded-2xl hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center mt-16 md:mt-0"
        >
          <div className="relative">

            <div className="absolute inset-0 bg-cyan-400 blur-[80px] opacity-40 rounded-full"></div>

            <img
              src="/profile.jpeg"
              alt="Kavya"
              className="relative w-[350px] h-[350px] object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_50px_rgba(34,211,238,0.5)]"
            />
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-6xl mx-auto py-28 px-8"
      >
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-12"
        >
          <h2 className="text-5xl font-black mb-8">
            About Me
          </h2>

          <p className="text-gray-300 text-lg leading-10">
            I am a Motivated engineering student with strong problem-solving skills and hands-on experience in software development
and academic projects. Skilled in programming, logical thinking, and learning new technologies quickly. Seeking an
entry-level opportunity to apply technical knowledge, contribute to team success, and grow as a professional.
          </p>

          {/* SKILLS */}
          <div className="flex flex-wrap gap-4 mt-10">
            {[
              'React',
              'Python',
              'Machine Learning',
              'Java',
              'MongoDB',
              'SQL',
              'Blockchain',
              'JavaScript',
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-cyan-400/10 border border-cyan-400/20 px-5 py-3 rounded-xl text-cyan-300 font-semibold"
              >
                {skill}
              </div>
            ))}
          </div>

        </motion.div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="max-w-7xl mx-auto py-28 px-8"
      >
        <h2 className="text-5xl font-black mb-16 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -12 }}
              className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden backdrop-blur-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-8">
                <h3 className="text-3xl font-bold text-cyan-400 mb-5">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-8">
                  {project.desc}
                </p>

              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="max-w-5xl mx-auto py-28 px-8"
      >
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-12 text-center">
          <h2 className="text-5xl font-black mb-8">
            Let's Connect
          </h2>

          <p className="text-gray-400 text-lg mb-10">
            Open to internships, collaborations, and exciting
            opportunities in software development and AI.
          </p>

          <div className="space-y-6 text-lg mt-10">
            <a
              href="mailto:kavya.dommaraju1@gmail.com"
              className="block hover:text-cyan-400 transition"
            >
              📧 kavya.dommaraju1@gmail.com
            </a>

            <a
              href="https://github.com/KavyaDommaraju"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-cyan-400 transition"
            >
              💻 github.com/KavyaDommaraju
            </a>

            <a
              href="https://in.linkedin.com/in/dommaraju-kavya-bb3327275"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-cyan-400 transition"
            >
              🔗 linkedin.com/in/dommaraju-kavya-bb3327275
            </a>

            <p>📍 Andhra Pradesh, India</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        © 2026 Dommaraju Kavya. All Rights Reserved.
      </footer>
    </div>
  )
}