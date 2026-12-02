import { useState } from 'react'
import { projects } from '../data.js'
import { INDUSTRIES } from '../industries.js'

const filters = [['All', 'All'], ['App', 'Apps'], ['Website', 'Websites']]

const PREVIEW = 9
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const getImage = (name) => (name ? images[`../assets/${name}`] : undefined)
export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const [all, setAll] = useState(false)
  const list = projects.filter((p) => filter === 'All' || p.type === filter)
  const showIndustries = filter !== 'Website'
  const shown = all ? INDUSTRIES : INDUSTRIES.slice(0, PREVIEW)
  const goIndustries = () => document.getElementById('industries')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <div className="page-head">
        <h1>Our portfolio</h1>
        <p>Apps and websites we have designed and built.</p>
      </div>
      <section>
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(([value, label]) => (
              <button key={value} type="button" className={value === filter ? 'on' : ''} aria-pressed={value === filter} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
          <div className="works">
           {list.map((p) => {
             const src = getImage(p.image)
             return (
              <article className="work" key={p.id}>
                <div className={'cover c' + (projects.indexOf(p) % 3)}>
        {src
          ? <img src={src} alt={`${p.name} screenshot`} loading="lazy" />
          : <span aria-hidden="true">{p.name.slice(0, 1)}</span>}
      </div>
                <p className="kind">{p.type}{p.year ? `, ${p.year}` : ''}</p>
                <h3>{p.name}</h3>
                <p className="desc">{p.summary}</p>
                {p.tags.length > 0 && <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                {(p.links.length > 0 || p.showIndustries) && (
                  <div className="vlinks">
                    {p.links.map((l) => <a key={l.url} className="visit" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
                    {p.showIndustries && <button type="button" className="visit" onClick={goIndustries}>See the {INDUSTRIES.length} industries</button>}
                  </div>
                )}
              </article>
            )
})}
          </div>
        </div>
      </section>
      {showIndustries && (
        <section className="alt" id="industries">
          <div className="wrap">
            <h2>Gerbo AI Invoice covers {INDUSTRIES.length} industries.</h2>
            <p className="lead">Each industry gets its own dashboard, with quotes, invoices and job tracking set up for how that trade works.</p>
            <ul className="inds">
              {shown.map((i) => (
                <li key={i.id}>
                <a href={i.url} className="ind-link">
       {shown.map((i) => {
  const logo = getImage(i.logo)
  return (
    <li key={i.id}>
      <a href={i.url} className="ind-link">
        {logo ? (
          <img className="ind-logo" src={logo} alt={`Gerbo ${i.label} logo`} loading="lazy" />
        ) : (
          <span className="ico" aria-hidden="true">{i.icon}</span>
        )}
       <span><small>{i.desc}</small></span>
      </a>
    </li>
  )
})}
        <span><small>{i.desc}</small></span>
      </a>
                </li>
              ))}
            </ul>
            <button type="button" className="link" aria-expanded={all} onClick={() => setAll(!all)}>
              {all ? 'Show fewer' : `Show all ${INDUSTRIES.length} industries`}
            </button>
          </div>
        </section>
      )}
    </>
  )
}
