import myPic from "../assets/mypic.JPG";
import {
  intro,
  education,
  experience,
  projects,
  skillGroups,
  languages,
} from "../data/aboutData";

// Scroll animations use AOS, which Home.jsx already initializes
// (AOS.init runs once there, so no extra setup is needed here).

const ACCENT = "text-[#B26E6E]";
const CARD =
  "rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5";

/* ---------- small reusable pieces ---------- */

function Section({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 py-10"
    >
      <h2
        id={`${id}-title`}
        data-aos="fade-up"
        className="text-2xl font-semibold mb-8"
      >
        {title}
      </h2>
      <div data-aos="fade-up">{children}</div>
    </section>
  );
}

function Chip({ children, learning = false }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-white/20 px-3 py-1 text-sm">
      {children}
      {learning && <span className={`text-xs ${ACCENT}`}>learning</span>}
    </li>
  );
}

function TimelineItem({ children, last = false }) {
  return (
    <li className="relative pl-8 pb-10 last:pb-0">
      {!last && (
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-4 bottom-0 w-px bg-gray-300 dark:bg-white/20"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-[#B26E6E] bg-white dark:bg-[#212529]"
      />
      {children}
    </li>
  );
}

/* ---------- sections ---------- */

function Intro() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 pt-16 pb-10"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
        <div data-aos="fade-right" data-aos-duration="1200">
          <img
            src={myPic}
            alt={`Portrait of ${intro.name}`}
            className="w-45 rounded-4xl md:w-2xs"
          />
        </div>

        <div data-aos="fade-left" className="w-full max-w-xl">
          <h1
            id="about-title"
            className="font-poppins font-bold text-2xl md:text-4xl mb-2"
          >
            About <span className={`${ACCENT} font-extrabold`}>{intro.nickname}</span>
          </h1>
          <p className="mb-6 md:text-xl">{intro.roles.join(" / ")}</p>

          <div className="space-y-4 leading-relaxed">
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {intro.facts.map((f) => (
              <div key={f.label} className={`${CARD} p-4`}>
                <dt className="text-sm opacity-70">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <h3 className="text-sm opacity-70 mb-3">Outside of coding</h3>
            <ul className="flex flex-wrap gap-2">
              {intro.interests.map((i) => (
                <Chip key={i}>{i}</Chip>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education">
      <ol>
        {education.map((e, i) => (
          <TimelineItem key={e.school} last={i === education.length - 1}>
            <h3 className="text-lg font-medium">{e.school}</h3>
            <p>{e.degree}</p>
            <p className="text-sm opacity-70 mb-4">{e.period}</p>
            <p className="text-sm opacity-70 mb-2">Relevant courses</p>
            <ul className="flex flex-wrap gap-2">
              {e.courses.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </ul>
          </TimelineItem>
        ))}
      </ol>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((job, i) => (
          <TimelineItem key={job.role} last={i === experience.length - 1}>
            <h3 className="text-lg font-medium">{job.role}</h3>
            <p>{job.company}</p>
            <p className="text-sm opacity-70 mb-4">{job.period}</p>
            <ul className="list-disc pl-5 space-y-1 max-w-prose mb-4">
              {job.duties.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="text-sm opacity-70 mb-2">What I gained</p>
            <ul className="flex flex-wrap gap-2">
              {job.skills.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </ul>
          </TimelineItem>
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="about-projects" title="Practical experience">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.name} className={`${CARD} p-6 flex flex-col`}>
            <h3 className="text-lg font-medium mb-2">{p.name}</h3>
            <p className="mb-4 flex-1">{p.description}</p>
            <ul className="flex flex-wrap gap-2 mb-4">
              {p.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ul>
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
            >
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className={`${CARD} p-5`}>
            <h3 className="font-medium mb-3">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <Chip key={s.name} learning={s.learning}>
                  {s.name}
                </Chip>
              ))}
            </ul>
          </div>
        ))}

        <div className={`${CARD} p-5`}>
          <h3 className="font-medium mb-3">Languages</h3>
          <ul className="space-y-1">
            {languages.map((l) => (
              <li key={l.name} className="flex justify-between gap-4">
                <span>{l.name}</span>
                <span className="opacity-70">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ---------- page ---------- */

export default function About() {
  return (
    <main className="max-w-5xl mx-auto px-6 pb-20">
      <Intro />
      <Education />
      <Experience />
      <Projects />
      <Skills />
    </main>
  );
}
