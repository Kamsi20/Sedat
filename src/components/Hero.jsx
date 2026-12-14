import { images } from "../images.js";
import { Button, Label } from "./ui.jsx";
import Header from "./Header.jsx";

export default function Hero() {
  return (
    <section id="top" className="hero-shell">
      <div
        className="hero-image"
        style={{ backgroundImage: `url(${images.bg.src})` }}
      />
      <div className="hero-shade" />
      <Header />
      <div className="hero-content">
        <Label>Global consultancy · Energy · Investment</Label>
        <h1>
          Connecting global opportunities.
          <br />
          <em>Building lasting partnerships.</em>
        </h1>
        <p className="hero-copy">
          Sedat Consulting connects businesses, investors and industry
          professionals to explore strategic partnerships, oil and gas
          opportunities, and sustainable investment initiatives around the
          world.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#services">Explore our services</Button>
          <Button href="#partnerships" variant="ghost">
            Become a partner
          </Button>
        </div>
        <div className="hero-note">
          <span className="note-line" /> LET'S BUILD GLOBAL PARTNERSHIPS
          TOGETHER
        </div>
      </div>
      <div className="hero-bottomline">
        <span>SEDAT CONSULTING</span>
        <span>INTERNATIONAL BUSINESS & STRATEGIC ADVISORY</span>
        <span>01 — 04</span>
      </div>
      <div className="hero-features">
        {[
          [".", "Oil & Gas", "Industry connections and energy opportunities"],
          [".", "Investment", "Exploring commercially viable projects"],
          [".", "Global Network", "Partnerships across international markets"],
          ["", "Trusted Process", "Professionalism, transparency and care"],
        ].map(([n, title, desc]) => (
          <div key={n} className="feature-item">
            <span>{n}</span>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
