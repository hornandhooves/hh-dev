import { Cta, Process, Work } from '../components.jsx'
import Stage from '../Stage.jsx'
import { KinloPhone, Laptop, MarisPhone } from '../Mockups.jsx'
import { company, focus, services } from '../content.js'

const Tile = ({ id, tone, label, children }) => (
  <a className={`tile ${tone}`} href={`/work/#${id}`}>
    {children}
    <span>{label}</span>
  </a>
)

export default function Home() {
  return (
    <>
      <div className="collage">
        <Tile id="maris" tone="t-site" label="Mari’s: brand and website"><Laptop /></Tile>
        <Stage />
        <Tile id="maris" tone="t-photo" label="Mari’s on mobile"><MarisPhone /></Tile>
        <Tile id="kinlo" tone="t-kinlo" label="Kinlo: in development"><KinloPhone /></Tile>
      </div>

      <section className="statement wrap">
        <h1>
          {company.name} builds brand, product{' '}
          <a className="dot" href="/contact/" aria-label="Start a project">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </a>{' '}
          and software for growing businesses.
        </h1>
        <div className="split">
          <p className="tagline">{company.tagline}</p>
          <div>
            <p className="lead">A small studio for websites, apps and interactive experiences. You work directly with the people building yours.</p>
            <ul className="focus">{focus.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="wrap section"><h2>Selected work</h2><div className="work-grid"><Work /></div></section>

      <section className="band">
        <div className="wrap">
          <h2>What we do</h2>
          {services.map((s) => (
            <a className="row" key={s.id} href={`/services/#${s.id}`}>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap section"><h2>How we work</h2><Process /></section>

      <section className="wrap section split">
        <h2>Run by Elena and Carlos</h2>
        <div>
          <p className="lead">Horn is the vision and the push forward. Hooves are the work of getting there on solid ground. We like to bring both.</p>
          <p><a href="/about/">Meet the founders</a></p>
        </div>
      </section>
      <Cta />
    </>
  )
}
