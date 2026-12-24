import { services } from '../data.js'
import './service.css'

export default function Service() {
  return (
    <section className="service-box" id="services">
      <div className="services">
        <div className="services-heading">
          <span>WHAT WE DO</span>
          <h2>Your business. Our creativity.</h2>
          <p>Everything your brand needs to stand out, connect, and grow, built for businesses in Nepal and beyond.</p>
        </div>

        <div className="services-grid">
          {/* .map() makes one card for every item in the list */}
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="service-footer">
                <span className="service-price">{service.price}</span>
                <a href="#contact" className="service-link">Discuss your project <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
