import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Project } from '../data'

/** Screenshot, or a neutral grey "Screenshot coming" box at the same 10:7 aspect ratio. */
export function Screenshot({ project, className = '' }: { project: Project; className?: string }) {
  if (project.screenshot)
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} screenshot`}
        className={`aspect-[10/7] w-full object-cover ${className}`}
      />
    )
  return (
    <div
      className={`flex aspect-[10/7] w-full items-center justify-center bg-neutral-800 font-mono text-xs text-neutral-400 ${className}`}
    >
      Screenshot coming
    </div>
  )
}

/** Props that make any element open Project details on click, Enter or Space. */
export function openProps(open: () => void) {
  return {
    role: 'button',
    tabIndex: 0,
    onClick: open,
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        open()
      }
    },
  }
}

export function useProjectDetails() {
  const [project, setProject] = useState<Project | null>(null)
  const close = useCallback(() => setProject(null), [])
  return { project, open: setProject, close }
}

/** Project details modal popup. Esc, ✕ or backdrop click closes it. */
export function ProjectDetails({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const returnFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.dataset.detailsOpen = 'true'
    closeRef.current?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      delete document.body.dataset.detailsOpen
      returnFocus?.focus({ preventScroll: true })
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-neutral-700 bg-black p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-2 right-3 text-2xl text-neutral-400 hover:text-white"
        >
          ✕
        </button>
        <h3 id="project-details-title" className="mb-4 pr-8 text-2xl font-bold">
          {project.title}
        </h3>
        <Screenshot project={project} className="border border-neutral-800" />
        <p className="mt-4 leading-relaxed text-neutral-300">{project.long}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="border border-neutral-700 px-2 py-0.5 font-mono text-xs text-neutral-300">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-white px-4 py-2 font-semibold text-black hover:bg-neutral-300"
          >
            View on GitHub
          </a>
          {project.extraLinks?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-white px-4 py-2 font-semibold text-white hover:bg-white hover:text-black"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
