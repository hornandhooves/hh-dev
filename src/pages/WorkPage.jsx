import { Cta, Work } from '../components.jsx'

export default function WorkPage() {
  return (
    <>
      <section className="wrap section intro">
        <h1>Work</h1>
        <p className="lead">Client projects we have finished, and ventures we are building for ourselves.</p>
      </section>
      <section className="wrap"><Work full heading="h2" /></section>
      <Cta />
    </>
  )
}
