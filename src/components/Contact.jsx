import { useState } from 'react'
import { members, EMAIL, WHATSAPP } from '../data.js'
import './contact.css'

export default function Contact() {
  const [muted, setMuted] = useState(true) // click the video to flip this

  return (
    <section className="contact" id="contact">
      <div className="contact-hero">
        <video className="contact-hero-bg" src="/dynamic.mp4" autoPlay loop playsInline
          muted={muted} onClick={() => setMuted(!muted)} />

        <div className="contact-hero-content">
          <span className="contact-label">HAVE A PROJECT?</span>
          <h2>Let's build something<br />worth remembering.</h2>
          <p>Tell us what you're working on and let's figure out how Creed can help your business grow.</p>
          <a href={WHATSAPP} className="contact-button" target="_blank" rel="noopener noreferrer">
            Start a Conversation <span>↗</span>
          </a>
        </div>
      </div>

      <div className="contact-bottom">
        <div className="team">
          <span className="contact-small-title">THE TEAM</span>
          <div className="team-grid">
            {members.map((member) => (
              <div className="member" key={member.name}>
                <img src={member.image} alt={member.name} />
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-details">
          <span className="contact-small-title">GET IN TOUCH</span>
          <div className="contact-links">
            <a href={`mailto:${EMAIL}`}><span>Email</span>{EMAIL}</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>+977 9821859944</a>
          </div>
        </div>
      </div>
    </section>
  )
}
