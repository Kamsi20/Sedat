import { partnerships,  } from "../content.js";
import { Button, Heading, Label } from "./ui.jsx";

export function Partnerships() {
  return (
    <section id="partnerships" className="section-wrap partnership-section">
      <div className="section-top">
        <div>
          <Label>Global partnership opportunities</Label>
          <Heading
            className="mt-5"
            top="Let's connect"
            bottom="beyond borders."
          />
        </div>
        <p>
          We welcome credible conversations with investors, oil and gas
          companies, project developers, business owners and international
          organizations seeking aligned partners.
        </p>
      </div>
      <div className="partnership-grid">
        {partnerships.map((p, ) => (
          <article key={p.title} className="partnership-card">
            <span>* / COLLABORATE</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul>
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a href="#contact">
              Explore partnership <span>↗</span>
            </a>
          </article>
        ))}
      </div>
      <div className="world-callout">
        <div>
          <Label>Our global outlook</Label>
          <h3>
            Good partnerships
            <br />
            <em>know no borders.</em>
          </h3>
        </div>
        <div>
          <p>
            We are open to credible partnerships across Africa, Europe, Asia,
            the Middle East, North America and other international markets. We
            believe the right partnership can transform an opportunity into a
            successful enterprise.
          </p>
          <Button href="#contact">Start a conversation</Button>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="section-wrap testimonials-section">
      <div className="section-top">
        <div>
          <Label>Partner perspectives</Label>
          <Heading
            className="mt-5"
            top="Built on trust."
            bottom="Strengthened by collaboration."
          />
        </div>
        <p>
          We value the relationships we build and the confidence our partners
          place in us.
        </p>
      </div>
    
      
    </section>
  );
}
