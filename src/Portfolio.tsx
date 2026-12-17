// The portfolio page: a sticky top bar inside the centered column, the Intro,
// Projects as a numbered index of rows, Skills as a two-column table, then Contact.
// Chosen from the layout prototype (variant B, "Numbered list"); the other
// variants live on the prototype/portfolio-layouts branch.
import { links, owner, projects, skills } from './data'
import { openProps, ProjectDetails, Screenshot, useProjectDetails } from './components/ProjectDetails'

export function Portfolio() {
  const details = useProjectDetails()
  const rows = Math.max(skills.frontend.length, skills.backend.length)

  return (
    <div className="relative mx-auto min-h-screen max-w-[1024px] bg-black font-mono">
      <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-neutral-800 bg-black/95 px-5 py-3 text-sm backdrop-blur">
        <a href="#intro" className="neon font-bold">
          {owner.name}
        </a>
        <nav className="ml-auto flex gap-4 text-neutral-400">
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a href={owner.github} target="_blank" rel="noreferrer" className="border border-neutral-600 px-2 py-0.5 hover:bg-white hover:text-black">
          GitHub
        </a>
      </header>

      <section id="intro" className="scroll-mt-16 px-5 pt-14 pb-10">
        <p className="text-sm text-neutral-500">$ whoami</p>
        <h1 className="neon mt-2 text-4xl font-bold">{owner.name}</h1>
        <p className="neon mt-1 text-lg">{owner.role}</p>
        <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-neutral-400">
          {owner.bio.split(/\[([^\]]+)\]/).map((part, i) =>
            i % 2 === 1 ? (
              <strong key={i} className="font-semibold text-white">
                {part}
              </strong>
            ) : (
              part
            ),
          )}
          <span aria-hidden="true" className="cursor-blink ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-white" />
        </p>
        <a href={owner.github} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-neutral-400 underline hover:text-white">
          github.com/mhdmaol
        </a>
      </section>

      <section id="projects" className="scroll-mt-14 px-5 py-8">
        <h2 className="mb-4 text-xs tracking-[0.3em] text-neutral-500 uppercase">// Projects ({projects.length})</h2>
        <ol className="border-t border-neutral-800">
          {projects.map((p, i) => (
            <li
              key={p.id}
              {...openProps(() => details.open(p))}
              className="group flex cursor-pointer items-start gap-4 border-b border-neutral-800 px-4 py-5 sm:px-6 hover:bg-neutral-950 focus:bg-neutral-900 focus:outline-none"
            >
              <span className="w-8 shrink-0 pt-1 text-2xl text-neutral-600 group-hover:text-white">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="w-32 shrink-0 sm:w-44">
                <Screenshot project={p} className="border border-neutral-800" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-lg font-semibold group-hover:underline">{p.title}</h3>
                <p className="mt-1 font-sans text-sm text-neutral-400">{p.short}</p>
                <p className="mt-2 text-xs text-neutral-500">{p.tags.join(' / ')}</p>
              </div>
              <span className="hidden pt-1 pl-2 text-neutral-600 group-hover:text-white sm:block">→</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="scroll-mt-14 px-5 py-8">
        <h2 className="mb-4 text-xs tracking-[0.3em] text-neutral-500 uppercase">// Skills</h2>
        <table className="w-full border border-neutral-800 text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-800 text-neutral-500">
              <th className="w-1/2 border-r border-neutral-800 px-3 py-2 font-normal">Frontend</th>
              <th className="px-3 py-2 font-normal">Backend</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, i) => (
              <tr key={i} className="border-b border-neutral-900">
                <td className="border-r border-neutral-800 px-3 py-1.5">{skills.frontend[i] ?? ''}</td>
                <td className="px-3 py-1.5">{skills.backend[i] ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer id="contact" className="scroll-mt-14 border-t border-neutral-800 px-5 py-8 pb-12 text-sm">
        <h2 className="mb-3 text-xs tracking-[0.3em] text-neutral-500 uppercase">// Contact</h2>
        <p>
          <span className="text-neutral-500">linkedin:</span>{' '}
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-neutral-300">
            in/mhdmaulana
          </a>
        </p>
        <p className="mt-1">
          <span className="text-neutral-500">email:&nbsp;&nbsp;&nbsp;</span>{' '}
          <a href={links.email} className="underline hover:text-neutral-300">
            {links.emailLabel}
          </a>
        </p>
      </footer>

      <ProjectDetails project={details.project} onClose={details.close} />
    </div>
  )
}
