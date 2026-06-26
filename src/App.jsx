import profile from "./assets/profile.png";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Navbar */}
      <nav className="sticky top-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <h1 className="text-3xl font-bold text-blue-700">
            Pooja G
          </h1>

          <div className="space-x-8 font-medium">
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#skills" className="hover:text-blue-700">Skills</a>
            <a href="#projects" className="hover:text-blue-700">Projects</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <div className="grid md:grid-cols-2 items-center gap-12">

          <div>
            <h2 className="text-blue-700 font-semibold text-lg">
              HELLO 👋
            </h2>

            <h1 className="text-6xl font-bold mt-4 leading-tight">
              I'm <span className="text-blue-700">Pooja G</span>
            </h1>

            <p className="text-2xl text-gray-700 mt-6">
              Final Year Computer Science & Business Systems Student
            </p>

            <p className="text-gray-600 mt-6 leading-8">
              Passionate Full Stack Developer with strong knowledge in
              Java, Python, React, Flask and FastAPI.
              I enjoy building AI-powered applications and solving
              real-world problems through software.
            </p>

            <div className="mt-10 flex gap-4">

              <a
                href="/Resume.pdf"
                download
                className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
              >
                Download Resume
              </a>

              <a
                href="https://github.com/pooj25"
                target="_blank"
                rel="noreferrer"
                className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-700 hover:text-white"
              >
                GitHub
              </a>

            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={profile}
              alt="Profile"
              className="w-80 h-80 rounded-full object-cover border-8 border-blue-700 shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-blue-700">
            About Me
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-700">
            I am a Final Year Computer Science and Business Systems student
            with a strong interest in Full Stack Development and Artificial
            Intelligence. I enjoy designing scalable applications and building
            innovative software solutions.
          </p>

        </div>
      </section>

      {/* Skills */}
<section id="skills" className="py-20">
  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-blue-700 mb-12">
      Technical Skills
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

      {[
        "Java",
        "Python",
        "React",
        "HTML",
        "CSS",
        "JavaScript",
        "GitHub",
        "Problem Solving",
      ].map((skill) => (
        <div
          key={skill}
          className="bg-white border rounded-xl shadow-md p-5 text-center font-semibold hover:bg-blue-700 hover:text-white transition"
        >
          {skill}
        </div>
      ))}

    </div>

  </div>
</section>

      {/* Projects */}
      <section id="projects" className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-blue-700 mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white rounded-2xl shadow-lg border p-8 hover:-translate-y-2 hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold text-blue-700">
                AI Resume Screening System
              </h3>
              <p className="mt-5 text-gray-600 leading-8">
                AI-powered HR Resume Screening System that analyzes resumes
                and matches them with job descriptions using NLP.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border p-8 hover:-translate-y-2 hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold text-blue-700">
                Intelligent Rubrics Evaluation System
              </h3>
              <p className="mt-5 text-gray-600 leading-8">
                AI platform that evaluates student submissions and gives
                instant feedback with performance analytics.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border p-8 hover:-translate-y-2 hover:shadow-2xl transition md:col-span-2">
              <h3 className="text-2xl font-bold text-blue-700">
                Wildlife Intrusion Detection System
              </h3>
              <p className="mt-5 text-gray-600 leading-8">
                IoT-based system using ESP32-CAM and sensors to detect
                wildlife movement and send alerts in real time.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-blue-700 mb-10">
            Contact
          </h2>

          <div className="bg-white rounded-2xl shadow-lg border p-8 space-y-4">

            <p><strong>Email :</strong> 23cb038@drngpit.ac.in</p>

            <p>
              <strong>GitHub :</strong>
              <a
                href="https://github.com/pooj25"
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 ml-2 hover:underline"
              >
                github.com/pooj25
              </a>
            </p>

            <p>
              <strong>LinkedIn :</strong>
<a
  href="https://www.linkedin.com/in/pooja-govindharaj-951427349/"
  target="_blank"
  rel="noreferrer"
  className="text-blue-700 ml-2 font-medium hover:underline"
>
  View LinkedIn Profile
</a>
            </p>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white text-center py-8">

        <h2 className="text-2xl font-bold">
          Pooja G
        </h2>

        <p className="mt-2">
          Full Stack Developer | Java | Python |
        </p>

        <p className="mt-4 text-sm">
          © 2026 Pooja G. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;