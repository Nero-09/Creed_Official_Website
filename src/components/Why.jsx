import { reasons } from '../data.js'
import './why.css'

export default function Why() {
  return (
    <section className="why-box">
      <div className="why-title-box">
        <span className="why-label">WHY CREED</span>
        <h2 className="why-title">The Creed Difference</h2>
        <p className="why-description">
          We're not an outsourced freelancer network or a copy-paste template shop. Creed is a
          Hetauda-based team that builds your branding, website, and social media presence together,
          with honest pricing, real accountability, and a genuine understanding of the local market
          you're trying to reach.
        </p>
      </div>

      <div className="why-grid">
        {reasons.map((reason) => (
          <article className="why-item" key={reason.number}>
            <video src={`/${reason.video}`} autoPlay muted loop playsInline />
            <div className="why-item-content">
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
