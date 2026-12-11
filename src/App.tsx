const projects = [
  {
    number: '01',
    type: 'Brand identity · Digital',
    name: 'Project one',
    tone: 'bg-[#d9e3cf]',
    mark: 'P1',
  },
  {
    number: '02',
    type: 'Product design · Strategy',
    name: 'Project two',
    tone: 'bg-[#e9d9ce]',
    mark: 'P2',
  },
]

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="group">
      <div className={`relative flex aspect-[1.38] items-center justify-center overflow-hidden rounded-3xl ${project.tone}`}>
        <div aria-hidden="true" className="absolute size-56 rounded-full border border-black/15 transition-transform duration-500 group-hover:scale-110 sm:size-72" />
        <div aria-hidden="true" className="absolute size-40 rotate-12 rounded-[2rem] bg-[#f5f3ed] shadow-xl transition-transform duration-500 group-hover:rotate-6 sm:size-52" />
        <span aria-hidden="true" className="relative font-serif text-7xl italic tracking-tight text-[#27352c] sm:text-8xl">
          {project.mark}
        </span>
        <span className="absolute left-5 top-5 rounded-full bg-white/65 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#27352c] sm:left-6 sm:top-6">
          Placeholder
        </span>
        <span className="absolute bottom-5 right-5 text-xs font-medium tracking-[0.14em] text-[#27352c]/70 sm:bottom-6 sm:right-6">
          {project.number} / 02
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.13em] text-[#686a61]">{project.type}</p>
          <h3 className="mt-2 text-2xl font-medium tracking-tight text-[#20251f]">{project.name}</h3>
        </div>
        <a
          aria-label={`View ${project.name}`}
          className="mt-1 inline-flex size-10 items-center justify-center rounded-full border border-[#c8c9bd] text-[#20251f] transition-colors hover:border-[#20251f] hover:bg-[#20251f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20251f]"
          href="#contact"
        >
          <ArrowUpRight />
        </a>
      </div>
    </article>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#f5f3ed] text-[#20251f]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8 sm:py-8">
        <a className="text-sm font-semibold tracking-[0.08em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20251f]" href="#top">
          YOUR NAME<span className="text-[#8c5b41]">.</span>
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-5 text-xs text-[#686a61] sm:gap-8 sm:text-sm">
          <a className="transition-colors hover:text-[#20251f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20251f]" href="#work">Work</a>
          <a className="transition-colors hover:text-[#20251f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20251f]" href="#about">About</a>
          <a className="transition-colors hover:text-[#20251f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20251f]" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        <section aria-labelledby="intro-title" className="grid items-center gap-12 pb-24 pt-10 sm:gap-16 sm:pb-32 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d8d6cd] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#55594f] sm:text-xs">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#788b63]" />
              Independent designer &amp; developer
            </p>
            <h1 id="intro-title" className="max-w-xl font-serif text-[3.25rem] leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">
              Thoughtful digital things, made <span className="italic text-[#8c5b41]">with feeling.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#686a61] sm:text-lg sm:leading-8">
              I bring clear thinking and a little curiosity to brands, products, and the moments in between.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#20251f] px-6 text-sm font-medium text-white transition-colors hover:bg-[#3b473a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20251f]" href="#work">
                Explore my work <ArrowUpRight />
              </a>
              <span className="text-xs text-[#686a61]">Based anywhere · Working everywhere</span>
            </div>
          </div>

          <div aria-label="Decorative monogram artwork" className="relative mx-auto w-full max-w-md" role="img">
            <div className="absolute -right-3 -top-3 size-20 rounded-full border border-[#8c5b41]/35 sm:-right-5 sm:-top-5 sm:size-28" />
            <div className="relative flex aspect-[0.88] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#dfe5d8] p-6 sm:rounded-[2.5rem] sm:p-9">
              <div aria-hidden="true" className="absolute -bottom-20 -left-16 size-64 rounded-full bg-[#b3c09f] sm:size-80" />
              <div aria-hidden="true" className="absolute -right-20 top-24 size-64 rounded-full border-[1.5rem] border-[#f5f3ed]/70 sm:size-80 sm:border-[2rem]" />
              <div className="relative flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#414a3d] sm:text-xs">
                <span>Creative practice</span>
                <span>Est. 2026</span>
              </div>
              <div className="relative self-center font-serif text-[11rem] leading-none tracking-[-0.12em] text-[#28352a] sm:text-[15rem]" aria-hidden="true">
                Y<span className="italic text-[#8c5b41]">N</span>
              </div>
              <div className="relative flex items-center justify-between border-t border-[#28352a]/20 pt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#414a3d] sm:text-xs">
                <span>Ideas into form</span>
                <span>01 — 26</span>
              </div>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-8 border-t border-[#d8d6cd] py-20 sm:py-28">
          <div className="mb-10 flex items-end justify-between gap-5 sm:mb-14">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#8c5b41]">A few starting points</p>
              <h2 id="work-title" className="font-serif text-4xl tracking-tight sm:text-5xl">Selected work</h2>
            </div>
            <span className="hidden pb-2 text-sm text-[#686a61] sm:block">Replace these placeholders with your projects</span>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:gap-9">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-8 grid gap-8 border-t border-[#d8d6cd] py-20 sm:gap-12 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#8c5b41]">A little about me</p>
            <h2 id="about-title" className="max-w-sm font-serif text-4xl tracking-tight sm:text-5xl">Good work starts with good questions.</h2>
          </div>
          <div className="max-w-2xl lg:pt-8">
            <p className="text-lg leading-8 text-[#55594f] sm:text-xl sm:leading-9">
              I’m a multidisciplinary creative who enjoys making complex ideas feel simple, useful, and distinctly human. From the first sketch to the final detail, I like the whole process.
            </p>
            <ul aria-label="Areas of focus" className="mt-8 flex flex-wrap gap-2.5">
              {['Art direction', 'Brand identity', 'Digital design', 'Creative development'].map((focus) => (
                <li key={focus} className="rounded-full border border-[#d8d6cd] px-4 py-2 text-xs text-[#55594f] sm:text-sm">{focus}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-8 mb-8 rounded-[2rem] bg-[#20251f] px-6 py-12 text-[#f5f3ed] sm:mb-10 sm:px-12 sm:py-16 lg:px-16">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#c7a18c]">Have a good one in mind?</p>
              <h2 id="contact-title" className="max-w-xl font-serif text-4xl tracking-tight sm:text-5xl">Let’s make something matter.</h2>
            </div>
            <a className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#f5f3ed] px-6 text-sm font-medium text-[#20251f] transition-colors hover:bg-[#dfe5d8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ed]" href="mailto:your.email@example.com">
              Say hello <ArrowUpRight />
            </a>
          </div>
          <div className="mt-12 flex flex-col gap-2 border-t border-white/20 pt-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
            <span>Replace the sample details with your own.</span>
            <span>© 2026 Your Name</span>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
