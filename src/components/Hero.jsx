import './hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
   

      <svg className="hero-word" viewBox="0 0 1000 250">
        <title>Creed</title>
        <text x="0" y="235" textLength="1000" lengthAdjust="spacingAndGlyphs">Creed</text>
        {/* the red slash from the logo: pointed at both ends, thick in the middle */}
        <polygon className="hero-slash" points="-30,262 470,112 1030,-22 530,138" />
      </svg>
    </section>
  )
}