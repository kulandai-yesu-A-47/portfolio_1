import React from "react";

/**
 * Updated App.jsx
 * - Replaced amber/yellow accents with mint-aqua: #7FEAD3
 * - Name color changed to mint-aqua
 * - Kept layout and sections same as you provided
 *
 * Uploaded image (if you want to use later):
 * const UPLOADED_IMAGE = "/mnt/data/interior-design-in-singapore-1024x640.webp";
 */

const ACCENT = "#7FEAD3";

function App() {
  return (
    <div className="bg-white">
      <div className="min-h-screen rounded bg-gradient-to-r from-slate-800 via-neutral-700 to-slate-800 text-slate-50">
        {/* NAVBAR */}
        <header className="sticky top-0 z-40 rounded border-b border-slate-900 bg-slate-900 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between rounded px-4 py-3">
            <div className="text-lg font-semibold tracking-wide">
              Kulandaiyesu
            </div>
            <ul className="flex gap-4 text-sm md:text-base">
              {["home", "about", "skills", "projects", "contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item}`}
                      className="rounded-3xl bg-transparent px-2.5 py-1 shadow-sm shadow-slate-700 transition hover:bg-white hover:text-black"
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </header>

        <main className="mx-auto max-w-5xl px-4">
          {/* HOME */}
          <section
            id="home"
            className="flex min-h-[80vh] flex-col items-center gap-10 py-12 md:flex-row md:py-16"
          >
            <div className="flex-1">
              <p
                className="rounded-full bg-transparent py-2 pl-6 text-sm font-bold uppercase tracking-[0.25em] text-green-700 shadow shadow-slate-600"
                style={{ marginBottom: "0.75rem" }}
              >
                Frontend & Django Developer <span className="">(Fresher)</span>
              </p>
              <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
                Hi, I&apos;m <span className="text-teal-500">Kulandaiyesu</span>
              </h1>
              <p className="mb-5 text-lg leading-relaxed text-slate-200">
                I build clean, responsive web applications using{" "}
                <strong>React</strong> and <strong>Tailwind CSS</strong> on the
                frontend, and <strong>Python Django / DRF</strong> on the
                backend. I enjoy turning simple ideas into working products.
              </p>

              <div className="mb-6 flex flex-wrap gap-2 text-xs">
                {[
                  "React",
                  "JavaScript",
                  "HTML5",
                  "CSS3",
                  "Tailwind CSS",
                  "Python",
                  "Django",
                  "DRF",
                  "PostgreSQL",
                  "VS Code",
                  "Git",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-sky-700 bg-blue-900 px-3 py-1 text-slate-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="rounded-md bg-emerald-800 px-5 py-2.5 font-semibold shadow transition hover:bg-emerald-900 hover:opacity-95"
                  // style={{ backgroundColor: ACCENT, color: "#08323f" }}
                >
                  View Projects
                </a>
                {/* <a
                  href="/Kulandaiyesu_Resume.pdf"
                  className="rounded-md border border-slate-300/70 px-5 py-2.5 text-slate-100 transition hover:bg-blue-950"
                >
                  Download Résumé
                </a> */}
              </div>
            </div>

            <div className="w-full flex-1">
              <div className="rounded-xl border border-slate-200 bg-slate-50/95 p-5 text-slate-800 shadow-xl">
                <h2 className="mb-2 text-lg font-semibold">
                  Currently looking for
                </h2>
                <p className="mb-3 text-sm text-slate-700">
                  Frontend / React Developer or Python Django Developer roles.
                  Open to internships and entry-level full-time positions.
                </p>
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                  <li>
                    Comfortable with React components, props, hooks, routing
                  </li>
                  <li>Can build REST APIs using Django REST Framework</li>
                  <li>Used PostgreSQL in fullstack projects</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section
            id="about"
            className="flex min-h-[70vh] flex-col gap-6 py-12 md:py-16"
          >
            <h2 className="mb-2 text-2xl font-semibold text-purple-500 md:text-3xl">
              About <span>Me</span>
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-800">
                <h3 className="mb-2 text-lg font-semibold">Education</h3>
                <p className="text-sm leading-relaxed">
                  I completed my{" "}
                  <strong>Bachelor of Computer Applications (BCA)</strong>.
                  During college I got interested in web development and started
                  building small projects using HTML, CSS and JavaScript.
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  After graduation I took a{" "}
                  <strong>3-month Full Stack Developer course</strong> focused
                  on React, Python, Django, and REST APIs to strengthen my
                  fundamentals and work on real projects.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-800">
                <h3 className="mb-2 text-lg font-semibold">
                  What I&apos;m focusing on
                </h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  <li>Writing clean, reusable React components</li>
                  <li>Connecting frontend with Django/DRF APIs</li>
                  <li>Improving UI design using Tailwind CSS</li>
                  <li>Learning best practices for Git & GitHub</li>
                </ul>
                <p className="mt-3 text-sm">
                  I like simple, readable code and layouts that feel calm and
                  easy to use—just like this portfolio.
                </p>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section
            id="skills"
            className="flex min-h-[70vh] flex-col gap-6 py-12 md:py-16"
          >
            <h2 className="mb-4 text-2xl font-semibold text-purple-500 md:text-3xl">
              Skills <span>&amp; Tools</span>
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <SkillCard
                title="Frontend"
                items={[
                  "React.js",
                  "JavaScript (ES6+)",
                  "HTML5",
                  "CSS3",
                  "Tailwind CSS",
                ]}
              />
              <SkillCard
                title="Backend"
                items={["Python", "Django", "Django REST Framework"]}
              />
              <SkillCard
                title="Database"
                items={["PostgreSQL (basic schema design, queries)"]}
              />
              <SkillCard
                title="Tools & Workflow"
                items={["VS Code", "Git", "GitHub", "Chrome DevTools"]}
              />
            </div>
          </section>

          {/* PROJECTS */}
          <section
            id="projects"
            className="flex min-h-[80vh] flex-col gap-6 py-12 md:py-16"
          >
            <h2 className="mb-4 text-2xl font-semibold text-purple-500 md:text-3xl">
              Projects <span className="text-teal-600">(Selected)</span>
            </h2>

            <ProjectCard
              name="Smart Document Search Tool"
              stack="React, Django, Django REST Framework, PostgreSQL"
              description="Internal web app to search across PDFs, Word documents, and text files from one place."
              points={[
                "Backend indexes uploaded documents and stores text in the database.",
                "React frontend provides a search bar with instant results and snippet preview.",
                "Filters by file type / upload date to quickly narrow down results.",
              ]}
            />

            <ProjectCard
              name="Simple E-commerce – Men’s Clothing"
              stack="React, Tailwind CSS, Django (API), PostgreSQL"
              description="Single-category e-commerce site focused on men’s clothing with basic shopping flow."
              points={[
                "Product listing page with search bar and filters (size, price, type).",
                "Add to cart with quantity update; cart summary shows total items and amount.",
                "User profile page with editing fields and profile image upload (file or camera).",
              ]}
            />

            <ProjectCard
              name="Portfolio Website (This Site)"
              stack="React, Tailwind CSS"
              description="Personal portfolio website to showcase skills, projects, and contact information."
              points={[
                "Single-page layout with sections for Home, About, Skills, Projects, and Contact.",
                "Responsive design using Tailwind; works well on mobile and desktop.",
                "Clean, calm color palette inspired by interior design (blue + white + mint-aqua).",
              ]}
            />
          </section>

          {/* CONTACT */}
          <section
            id="contact"
            className="flex min-h-[60vh] flex-col gap-6 py-12 md:py-16"
          >
            <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
              Contact <span>Me</span>
            </h2>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-800">
              <p className="mb-2 text-sm">
                I&apos;m open to internships and junior developer roles in
                frontend or full stack development.
              </p>
              <p className="mb-4 text-sm">
                If you think I could be a good fit for your team, feel free to
                reach out. I&apos;ll reply as soon as possible.
              </p>
              <div className="space-y-1 text-sm">
                <div>
                  <span className="font-semibold">Email: </span>
                  <a
                    href="mailto:kulandaiyesumainchar@gmail.com"
                    className="text-sky-700"
                  >
                    kulandaiyesumainchar@gmail.com
                  </a>
                </div>
                <div>
                  <span className="font-semibold">Location: </span>
                  Tiruvannamalai, Tamil Nadu, India (willing to relocate)
                </div>
                <div>
                  <span className="font-semibold">GitHub: </span>
                  http://github.com/kulandai-yesu-A-47
                </div>
                <div>
                  <span className="font-semibold">LinkedIn: </span>
                  http://linkedin.com/in/kulandaiyesu
                </div>
              </div>
            </div>

            <footer className="py-6 text-center text-xs text-slate-300/80">
              © {new Date().getFullYear()} Kulandaiyesu · Built with React &
              Tailwind CSS
            </footer>
          </section>
        </main>
      </div>
    </div>
  );
}

/* small reusable components */

function SkillCard({ title, items }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-800">
      <h3 className="mb-2 font-semibold">{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ name, stack, description, points }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-800">
      <h3 className="mb-1 text-lg font-semibold">{name}</h3>
      <p className="mb-2 text-xs uppercase tracking-wide text-sky-700">
        {stack}
      </p>
      <p className="mb-3 text-sm text-slate-700">{description}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  );
}

export default App;
