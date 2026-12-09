import { Cta, Process } from '../components.jsx'
import { engagements, services } from '../content.js'

export default function Services() {
  return (
    <>
      <section className="wrap section intro">
        <h1>Services</h1>
        <p className="lead">Three kinds of work that fit together. Start with the one you need.</p>
      </section>
      {services.map((s) => (
        <section className="wrap section split ruled" id={s.id} key={s.id}>
          <div>
            <h2>{s.name}</h2>
            <p>{s.text}</p>
          </div>
          <dl>
            {s.deliverables.map(([term, text]) => (
              <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>
      ))}
      <section className="band">
        <div className="wrap">
          <h2>Two ways to work with us</h2>
          <div className="two">
            {engagements.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="wrap section"><h2>How a project runs</h2><Process /></section>
      <Cta />
    </>
  )
}
