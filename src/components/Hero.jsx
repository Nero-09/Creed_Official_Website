import "./hero.css";

const services = ["Content", "Social media", "Paid ads", "Web Development"];

export default function Hero() {
  return (
    <section className="hero">
      <header className="hero-nav"></header>

      <div className="hero-body">
        <h1>
          Make people
          <br />
          stop scrolling
        </h1>
        <p>
          Creed is a social media marketing agency helping small brands
          get seen and remembered.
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