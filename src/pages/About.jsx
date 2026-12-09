import { Cta } from '../components.jsx'
import { founders } from '../content.js'

export default function About() {
  return (
    <>
      <section className="wrap section intro">
        <h1>Two founders, hands on</h1>
        <p className="lead">Horn & Hooves is a software and digital product studio founded in Texas and run by Elena and Carlos. We work with clients and build ventures of our own.</p>
      </section>
      <section className="band">
        <div className="wrap two">
          <div><h2>Horn</h2><p className="lead">Vision, ambition and forward movement. Knowing where you want your business to go.</p></div>
          <div><h2>Hooves</h2><p className="lead">Execution. Covering the ground step by step until there is something real to stand on.</p></div>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Texas roots</h2>
        <p className="lead">The studio started in Texas, where a big idea gets a warm welcome and then a fair question: who is going to do the work? Our name is our answer.</p>
      </section>
      <section className="wrap section">
        <h2>The founders</h2>
        <div className="two">
          {founders.map((f) => (
            <div key={f.name}>
              <h3>{f.name}</h3>
              {f.bio ? <p>{f.bio}</p> : <p className="todo">{f.todo}</p>}
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  )
}
