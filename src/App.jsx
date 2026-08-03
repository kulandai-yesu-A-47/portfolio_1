import React from "react";

/**
 * Kulandaiyesu A — Frontend Developer Portfolio
 * Design concept: a code-editor visual identity (window chrome, file tabs,
 * syntax-toned accents) built for a React.js developer. Mobile-first,
 * fully responsive with Tailwind CSS.
 */

const NAV_ITEMS = [
  { id: "home", label: "home.jsx" },
  { id: "about", label: "about.jsx" },
  { id: "skills", label: "skills.json" },
  { id: "projects", label: "projects/" },
  { id: "contact", label: "contact.js" },
];

function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-ivory selection:bg-gold/30 selection:text-ivory">
      {/* NAVBAR — editor tab strip */}
      <header className="sticky top-0 z-40 border-b border-edge bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-3 py-2.5 sm:px-6">
          <TrafficLights className="hidden sm:flex" />
          <nav className="flex flex-1 gap-1 overflow-x-auto scrollbar-none sm:justify-center">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex shrink-0 items-center gap-2 rounded-t-md border-x border-t border-transparent px-3 py-1.5 font-mono text-xs text-muted transition hover:border-edge hover:bg-panel hover:text-ivory sm:text-sm"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    ["bg-gold", "bg-violet", "bg-mint", "bg-gold", "bg-violet"][i]
                  } opacity-60 group-hover:opacity-100`}
                />
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* HOME */}
        <section
          id="home"
          className="flex min-h-[calc(100vh-49px)] flex-col items-center gap-10 py-10 sm:py-14 md:flex-row md:gap-12 md:py-20"
        >
          <div className="w-full flex-1">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-edge bg-panel px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-mint sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-mint motion-safe:animate-pulse" />
              Frontend Developer · React.js
            </p>

            <h1 className="mb-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-gold">Kulandaiyesu</span>
              <span className="text-violet motion-safe:animate-blink">_</span>
            </h1>

            <p className="mb-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m a Frontend Developer with strong skills in{" "}
              <span className="text-ivory">React.js</span>,{" "}
              <span className="text-ivory">JavaScript (ES6+)</span>, HTML, CSS,
              and Tailwind CSS. I&apos;ve shipped 3+ frontend projects and I&apos;m
              eager to grow with a collaborative development team.
            </p>

            <div className="mb-8 flex flex-wrap gap-2">
              {[
                "React.js",
                "JavaScript (ES6+)",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Context API",
                "Git",
                "Postman",
                "Netlify",
                "Render",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-edge bg-panel px-2.5 py-1 font-mono text-[11px] text-muted sm:text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-ink shadow-lg shadow-gold/10 transition hover:brightness-110 sm:text-base"
              >
                View Projects <span aria-hidden>→</span>
              </a>
              <a
                href="mailto:kulandaiyesumainchar@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-edge px-5 py-3 text-sm font-semibold text-ivory transition hover:border-violet hover:text-violet sm:text-base"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Signature element: syntax-toned "profile" code card */}
          <div className="w-full flex-1">
            <div className="overflow-hidden rounded-xl border border-edge bg-panel shadow-2xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-edge bg-panelAlt px-4 py-2.5">
                <TrafficLights />
                <span className="ml-2 font-mono text-[11px] text-muted sm:text-xs">
                  profile.js
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed sm:p-5 sm:text-[13px]">
                <code>
                  <Line n={1}>
                    <T c="muted">{"// open to React.js roles"}</T>
                  </Line>
                  <Line n={2}>
                    <T c="violet">const</T> <T c="ivory">developer</T>{" "}
                    <T c="muted">=</T> <T c="muted">{"{"}</T>
                  </Line>
                  <Line n={3}>
                    {"  "}
                    <T c="ivory">name</T>
                    <T c="muted">:</T> <T c="gold">'Kulandaiyesu A'</T>
                    <T c="muted">,</T>
                  </Line>
                  <Line n={4}>
                    {"  "}
                    <T c="ivory">role</T>
                    <T c="muted">:</T> <T c="gold">'Frontend Developer'</T>
                    <T c="muted">,</T>
                  </Line>
                  <Line n={5}>
                    {"  "}
                    <T c="ivory">stack</T>
                    <T c="muted">:</T> <T c="muted">[</T>
                    <T c="gold">'React'</T>
                    <T c="muted">,</T> <T c="gold">'Tailwind'</T>
                    <T c="muted">,</T> <T c="gold">'JS'</T>
                    <T c="muted">],</T>
                  </Line>
                  <Line n={6}>
                    {"  "}
                    <T c="ivory">location</T>
                    <T c="muted">:</T> <T c="gold">'Tamil Nadu, IN'</T>
                    <T c="muted">,</T>
                  </Line>
                  <Line n={7}>
                    {"  "}
                    <T c="ivory">status</T>
                    <T c="muted">:</T> <T c="mint">'available_for_hire'</T>
                  </Line>
                  <Line n={8}>
                    <T c="muted">{"};"}</T>
                  </Line>
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <WindowSection id="about" filename="about.jsx" title="About" accent="violet">
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            <Card>
              <h3 className="mb-2 font-display text-base font-semibold text-ivory sm:text-lg">
                Education
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                I completed my{" "}
                <span className="text-ivory">
                  Bachelor of Computer Applications (BCA)
                </span>{" "}
                at <span className="text-ivory">Thiruvalluvar University</span>{" "}
                (2021–2024). During college I got interested in web
                development and started building small projects using HTML,
                CSS and JavaScript.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                In 2024 I completed a{" "}
                <span className="text-ivory">
                  Full Stack Web Development certification
                </span>{" "}
                (Python, Django, React, JS, HTML, CSS) from{" "}
                <span className="text-ivory">Bosco Soft Tech</span> to
                strengthen my fundamentals and work on real projects.
              </p>
            </Card>

            <Card>
              <h3 className="mb-2 font-display text-base font-semibold text-ivory sm:text-lg">
                What I&apos;m focusing on
              </h3>
              <ul className="space-y-2 text-sm text-muted">
                {[
                  "Writing clean, reusable React components",
                  "Integrating REST APIs with Axios & Context API",
                  "Improving UI design using Tailwind CSS",
                  "Following best practices with Git & GitHub",
                ].map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-1 text-violet">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">
                I&apos;m a quick learner with strong problem-solving skills,
                and I like simple, readable code and layouts that feel calm
                and easy to use—just like this portfolio.
              </p>
            </Card>
          </div>
        </WindowSection>

        {/* SKILLS */}
        <WindowSection id="skills" filename="skills.json" title="Skills & Tools" accent="mint">
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            <SkillCard
              title="Frontend"
              accent="gold"
              items={[
                "React.js",
                "JavaScript (ES6+)",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Context API",
                "Responsive Design",
              ]}
            />
            <SkillCard
              title="Tools & Workflow"
              accent="violet"
              items={["Git", "GitHub", "VS Code", "Postman", "Netlify", "Render"]}
            />
            <SkillCard
              title="Familiar With (Backend)"
              accent="mint"
              items={["Python", "Django", "Django REST Framework", "PostgreSQL"]}
            />
            <SkillCard
              title="Certification"
              accent="gold"
              items={[
                "Full Stack Web Dev – Python, Django, React, JS, HTML, CSS (Bosco Soft Tech, 2024)",
              ]}
            />
          </div>
        </WindowSection>

        {/* PROJECTS */}
        <WindowSection id="projects" filename="projects/index.jsx" title="Projects" accent="gold">
          <div className="flex flex-col gap-5 sm:gap-6">
            <ProjectCard
              name="Smart Internal Document Search System"
              stack="React.js, Axios, Tailwind CSS (Django REST Framework + PostgreSQL backend)"
              description="A document management and search application — I built the entire frontend, including upload, download, and full-text search UI."
              points={[
                "Built the entire frontend for a document management and search application, including upload, download, and full-text search UI.",
                "Designed reusable, responsive React components with Tailwind CSS for a consistent UI across devices.",
                "Integrated the frontend with backend REST APIs using Axios, handling async state, loading, and error states.",
              ]}
              github="https://github.com/kulandai-yesu-A-47/smart-search-tool.git"
              demo="https://smart-search-frontend-bzfj.onrender.com"
              accent="gold"
            />

            <ProjectCard
              name="Simple E-Commerce Application"
              stack="React.js, Context API, Tailwind CSS"
              description="An e-commerce UI built with reusable React components, including product listings, filters, and cart."
              points={[
                "Built an e-commerce UI using reusable React components, including product listings, filters, and cart.",
                "Managed global application state (cart, quantities, totals) using React Context API without external state libraries.",
                "Implemented dynamic quantity updates, item removal, and real-time total price calculation on the client side.",
              ]}
              github="https://github.com/kulandai-yesu-A-47/ecommerce-app.git"
              demo="https://boisterous-llama-2f8baf.netlify.app/"
              accent="violet"
            />

            <ProjectCard
              name="Portfolio Website (This Site)"
              stack="React.js, Tailwind CSS, Netlify"
              description="Personal portfolio website to showcase skills, projects, and contact information."
              points={[
                "Designed and built a personal portfolio site with fully responsive layouts for mobile, tablet, and desktop.",
                "Structured the site with reusable React components for sections like projects, skills, and contact.",
                "Deployed and maintained the application on Netlify with continuous updates.",
              ]}
              github="https://github.com/kulandai-yesu-A-47/portfolio_1.git"
              demo="https://kulandaiyesu-portfolio.netlify.app/"
              accent="mint"
            />
          </div>
        </WindowSection>

        {/* CONTACT */}
        <WindowSection id="contact" filename="contact.js" title="Contact" accent="violet" last>
          <Card>
            <p className="mb-2 text-sm text-muted">
              I&apos;m open to internships and junior developer roles in
              frontend or full stack development.
            </p>
            <p className="mb-5 text-sm text-muted">
              If you think I could be a good fit for your team, feel free to
              reach out. I&apos;ll reply as soon as possible.
            </p>
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <ContactRow label="Email">
                <a
                  href="mailto:kulandaiyesumainchar@gmail.com"
                  className="text-gold hover:underline break-all"
                >
                  kulandaiyesumainchar@gmail.com
                </a>
              </ContactRow>
              <ContactRow label="Phone">
                <a href="tel:+918248938513" className="text-gold hover:underline">
                  +91 8248938513
                </a>
              </ContactRow>
              <ContactRow label="Location">
                <span className="text-ivory">
                  Tiruvannamalai, Tamil Nadu, India
                </span>
              </ContactRow>
              <ContactRow label="GitHub">
                <a
                  href="https://github.com/kulandai-yesu-A-47"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:underline break-all"
                >
                  github.com/kulandai-yesu-A-47
                </a>
              </ContactRow>
              <ContactRow label="LinkedIn">
                <a
                  href="https://linkedin.com/in/kulandaiyesu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:underline break-all"
                >
                  linkedin.com/in/kulandaiyesu
                </a>
              </ContactRow>
            </div>
          </Card>

          <footer className="py-8 text-center font-mono text-[11px] text-muted/70 sm:text-xs">
            {"// © "}
            {new Date().getFullYear()} Kulandaiyesu · built with React &amp;
            Tailwind CSS
          </footer>
        </WindowSection>
      </main>
    </div>
  );
}

/* ---------- reusable pieces ---------- */

function TrafficLights({ className = "" }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
    </div>
  );
}

function Line({ n, children }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <span className="w-4 shrink-0 select-none text-right text-edge sm:w-5">
        {n}
      </span>
      <span className="whitespace-pre-wrap break-words">{children}</span>
    </div>
  );
}

function T({ c, children }) {
  const colorMap = {
    gold: "text-gold",
    violet: "text-violet",
    mint: "text-mint",
    ivory: "text-ivory",
    muted: "text-muted",
  };
  return <span className={colorMap[c] || "text-ivory"}>{children}</span>;
}

const ACCENT_TEXT = {
  gold: "text-gold",
  violet: "text-violet",
  mint: "text-mint",
};

const ACCENT_DOT = {
  gold: "bg-gold",
  violet: "bg-violet",
  mint: "bg-mint",
};

function WindowSection({ id, filename, title, accent = "gold", children, last = false }) {
  return (
    <section id={id} className={`py-10 sm:py-14 ${last ? "" : ""}`}>
      <div className="mb-6 flex items-center gap-3 sm:mb-8">
        <span className={`h-2 w-2 rounded-full ${ACCENT_DOT[accent]}`} />
        <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
          {title}
        </h2>
        <span className="ml-auto hidden font-mono text-xs text-muted sm:inline">
          {filename}
        </span>
      </div>
      {children}
    </section>
  );
}

function Card({ children }) {
  return (
    <div className="rounded-xl border border-edge bg-panel p-5 sm:p-6">
      {children}
    </div>
  );
}

function SkillCard({ title, items, accent = "gold" }) {
  return (
    <div className="rounded-xl border border-edge bg-panel p-5 sm:p-6">
      <h3 className={`mb-3 font-display text-sm font-semibold sm:text-base ${ACCENT_TEXT[accent]}`}>
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => (
          <span
            key={i}
            className="rounded-md border border-edge bg-panelAlt px-2.5 py-1 text-xs text-ivory sm:text-sm"
          >
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ name, stack, description, points, github, demo, accent = "gold" }) {
  return (
    <article className="overflow-hidden rounded-xl border border-edge bg-panel">
      <div className="flex items-center gap-2 border-b border-edge bg-panelAlt px-4 py-2.5 sm:px-5">
        <span className={`h-1.5 w-1.5 rounded-full ${ACCENT_DOT[accent]}`} />
        <span className="truncate font-mono text-[11px] text-muted sm:text-xs">
          {stack}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="mb-2 font-display text-lg font-semibold text-ivory sm:text-xl">
          {name}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-muted">{description}</p>
        <ul className="mb-5 space-y-2 text-sm text-muted">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <span className={`mt-1 ${ACCENT_TEXT[accent]}`}>▸</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-edge px-4 py-2 font-mono text-xs text-ivory transition hover:border-ivory sm:text-sm"
            >
              GitHub ↗
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:brightness-110 sm:text-sm ${ACCENT_DOT[accent]}`}
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ContactRow({ label, children }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg border border-edge bg-panelAlt px-3.5 py-2.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
        {label}
      </span>
      <div className="text-sm">{children}</div>
    </div>
  );
}

export default App;
