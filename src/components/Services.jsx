import { useState } from "react";
import { services } from "../content.js";
import { Button, Heading, Label } from "./ui.jsx";

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="section-wrap services-section">
      <div className="section-top">
        <div>
          <Label>What we do</Label>
          <Heading
            className="mt-5"
            top="Expertise that opens doors."
            bottom="Opportunities that move business forward."
          />
        </div>
        <p>
          We bring the right people, insight and opportunities together to help
          organizations pursue meaningful commercial relationships.
        </p>
      </div>
      <div className="services-layout">
        <div
          className="service-list"
          role="tablist"
          aria-label="Consulting services"
        >
          {services.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={active === i ? "service-tab active" : "service-tab"}
            >
              <span>*</span>
              <strong>{s.title}</strong>
              <span className="tab-arrow">↗</span>
            </button>
          ))}
        </div>
        <article className="service-detail" role="tabpanel">
          <div className="service-photo">
            <img
              src={services[active].image.src}
              alt="Business professionals in discussion"
            />
          </div>
          <div className="service-detail-copy">
            <span className="detail-index">SERVICE / 0{active + 1}</span>
            <h3>{services[active].title}</h3>
            <p>{services[active].text}</p>
            <ul>
              {services[active].points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Button href="#contact" variant="ghost">
              Discuss an opportunity
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
