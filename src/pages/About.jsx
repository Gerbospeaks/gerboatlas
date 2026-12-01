import { Link } from 'react-router-dom'
import { facts } from '../data.js'

export default function About() {
  return (
    <>
      <div className="page-head">
        <h1>About Gerbo Atlas</h1>
        <p>A digital technology company building software that connects businesses, buyers and sellers.</p>
      </div>
      <section>
        <div className="wrap">
          <div className="row">
            <h2>Who we are</h2>
            <div>
              <p>Gerbo Atlas is a digital technology company specialising in software as a service and digital marketplace solutions. Founded in 2026, we build and operate software ecosystems that connect businesses, buyers and sellers, and we provide automated subscription software to small merchants and regional users.</p>
              <p>Gerbo Atlas is also set up as a holding company and investment vehicle for businesses working in software as a service, cloud computing and digital platforms.</p>
            </div>
          </div>
          <div className="row">
            <h2>How we operate</h2>
            <div>
              <p>Our operation is completely digital. Users pay a recurring monthly or annual fee to access our platform, and the marketplace supports secure business-to-business and business-to-consumer transactions.</p>
              <p>The platform runs on Cloudflare and Firebase Hosting, and uses modern API integrations to manage workflows, billing notifications and monitoring.</p>
            </div>
          </div>
          <div className="row">
            <h2>Company details</h2>
            <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <Link className="link" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  )
}
