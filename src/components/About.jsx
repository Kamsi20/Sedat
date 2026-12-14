import { sectors } from '../content.js'
import { Label, Mark } from './ui.jsx'

export default function About() {
  return <section id="about" className="section-wrap about-section">
    <div className="about-kicker"><Label>Who we are</Label><span>01 / ABOUT SEDAT</span></div>
    <div className="about-main">
      <div><h2 className="section-heading">Driving business growth <span>through global connections.</span></h2></div>
      <div className="about-copy"><Mark className="about-mark" /><p>At Sedat Consulting, we believe meaningful partnerships are the foundation of successful businesses. We connect companies, investors, entrepreneurs and organizations with opportunities across industries and international markets.</p><p>Through strategic consultancy, business networking, investment facilitation and partnership development, we help clients explore new markets, establish valuable relationships and pursue opportunities with confidence.</p><p>Our approach is grounded in professionalism, transparency, collaboration and a commitment to long-term business relationships.</p></div>
    </div>
    <div className="sector-strip"><span>AREAS OF FOCUS</span><div>{sectors.map((s) => <span key={s}>{s}</span>)}</div></div>
  </section>
}
