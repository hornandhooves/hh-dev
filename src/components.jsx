import { company, projects, services, steps } from './content.js'

export const nav = [['Work', '/work/'], ['Services', '/services/'], ['About', '/about/'], ['Contact', '/contact/']]

// The studio's signature trail, ending in a clay dot.
export const Trail = () => (
  <svg className="trail" viewBox="0 0 1200 90" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
    <path d="M0 70 C 170 70, 210 18, 380 24 S 610 82, 790 66 S 1010 20, 1150 34" />
    <circle cx="1178" cy="36" r="13" />
  </svg>
)

export function Layout({ path, children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a className="brand" href="/">
          <img src="/logo.svg" alt="" width="44" height="44" />
          <img className="wordmark" src="/wordmark.png" alt={company.name} width="122" height="44" />
        </a>
        <a className="button start" href="/contact/">Start a project <span aria-hidden="true">→</span></a>
        <nav aria-label="Main">
          {nav.map(([label, href]) => (
            <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wrap">
          <p><strong>{company.tagline}</strong><br />{company.name}, a founder-led software and product studio.</p>
          <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
        </div>
      </footer>
    </>
  )
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Let’s work together</h2>
        <p className="lead">Tell us where you are. A rough idea is plenty. We have started with less.</p>
        <div className="actions">
          <a className="button" href="/contact/">Start a project</a>
          <a href={`mailto:${company.email}?subject=A%20quick%20question`}>Not ready yet? Email us a question</a>
        </div>
      </div>
    </section>
  )
}

export function CaseStudy({ project, full, heading: H = 'h3' }) {
  return (
    <article className="case" id={project.id}>
      <div className={project.logo ? 'shot logo' : 'shot'}>
        <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
      </div>
      <div className="case-text">
        <H>{project.name}</H>
        <p className="status">{project.kind}. {project.status}.</p>
        <p>{project.summary}</p>
        {full && (
          <>
            <p>{project.detail}</p>
            <ul className="scope" aria-label="What we did">{project.scope.map((s) => <li key={s}>{s}</li>)}</ul>
          </>
        )}
        {full && project.link && <p><a href={project.link[1]}>{project.link[0]}</a></p>}
        {!full && <p><a href={`/work/#${project.id}`}>About {project.name}</a></p>}
      </div>
    </article>
  )
}

export const Work = ({ full, heading }) => projects.map((p) => <CaseStudy key={p.id} project={p} full={full} heading={heading} />)

export const ServiceOverview = () => (
  <div className="three">
    {services.map((s) => (
      <div key={s.id}>
        <h3><a href={`/services/#${s.id}`}>{s.name}</a></h3>
        <p>{s.summary}</p>
      </div>
    ))}
  </div>
)

export const Process = () => (
  <ol className="steps">
    {steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
  </ol>
)
