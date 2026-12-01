import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import { products } from '../data.js'
import Aboutus from './Aboutus.jsx'
export default function Home() {
  return (
    <>
      <Hero />
      <section>
        <div className="wrap grid">
          <div>
            <h2>One ecosystem for buyers, sellers and subscribers.</h2>
            <p className="lead">Gerbo Atlas builds and operates software that is completely digital, from sign-up and billing to payments between businesses and customers.</p>
            <Link className="link" to="/products">See our products</Link>
          </div>
          <div>
            {products.map((p) => (
              <div className="item" key={p.name}><h3>{p.name}</h3><p>{p.lead}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="alt">
        <div className="wrap">
          <h2>Apps and websites we have built.</h2>
          <p className="lead">Browse recent work, from business apps to marketplaces and company sites.</p>
          <Link className="link" to="/portfolio">View our portfolio</Link>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>A registered Zimbabwean technology company.</h2>
          <p className="lead">Founded in 2026 and incorporated under the Companies and Other Business Entities Act.</p>
          <Link className="link" to="/about">About Gerbo Atlas</Link>
        </div>
      </section>
      <Aboutus />
    </>
  )
}
