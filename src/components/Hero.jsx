import "./hero.css";

const services = ["Content", "Social media","Videography/Photography", "Web Development"];

export default function Hero() {
  return (
    <section className="hero">
      <header className="hero-nav"></header>

      <div className="hero-body">
        <h1>
          Let's tell 
          <br />
          your story right.
        </h1>
        <p>
          <b>Creed:</b> Your business has a story. Let's tell it together.
        </p>
      </div>

      <div className="hero-band">
        <div className="hero-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}