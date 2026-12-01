import { Link } from 'react-router-dom'
import { products } from '../data.js'

export default function Products() {
  return (
    <>
      <div className="page-head">
        <h1>Our products</h1>
        <p>Three parts of one digital platform, built for small merchants and regional users.</p>
      </div>
      <section>
        <div className="wrap">
          {products.map((p) => (
            <div className="row" key={p.name}>
              <h2>{p.name}</h2>
              <div>
                <p>{p.lead}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          ))}
          <Link className="link" to="/contact">Ask about plans</Link>
        </div>
      </section>
    </>
  )
}
