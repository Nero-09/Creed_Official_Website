import './hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <h1 className="hero-line">Marketing for brands<br />that want to grow</h1>

      <div>
        <p className="hero-badge">Based in<br />Hetauda</p>
        <div className="hero-word">
         
          <svg viewBox="0 0 1000 250">
            <text x="0" y="235" textLength="1000" lengthAdjust="spacingAndGlyphs">Creed</text>
          </svg>
        </div>
      </div>
    </section>
  )
}