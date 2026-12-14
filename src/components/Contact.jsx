import { company, nav, contactInfo } from "../content.js";
import { Button, Label, Logo } from "./ui.jsx";

const field = "contact-field";

export function Contact() {
  const whatsappNumber = String(contactInfo?.WhatsApp || "").replace(/\D/g, "");

  const message =
    "Hello Sedat Consulting, I am interested in discussing potential business partnerships and investment opportunities.";

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : "#";

  function send(e) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const subject = encodeURIComponent(
      `Partnership enquiry from ${data.get("name")}`,
    );

    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nArea of interest: ${data.get("interest")}\n\n${data.get("message")}`,
    );

    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="contact-section section-wrap">
      <div className="contact-copy">
        <Label>Let's do business together</Label>

        <h2 className="section-heading">
          Your next opportunity
          <br />
          <span>could begin with one conversation.</span>
        </h2>

        <p>
          Are you looking for a strategic business partner? Have an investment
          proposal, an ongoing project or an opportunity to explore? We would be
          pleased to hear from you.
        </p>

        <div className="contact-details">
          <div className="bg-gray-200 w-80 rounded-2xl px-5 py-2  text-black hover:bg-gray-700">
            <span className="font-bold colour-black">EMAIL</span>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>

          <div className="bg-gray-200 w-80 rounded-2xl px-5 py-2  text-black hover:bg-gray-700">
            <span className="font-bold colour-black">WHATSAPP</span>

            {whatsappNumber ? (
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                +{whatsappNumber}
              </a>
            ) : (
              <p>WhatsApp number not configured</p>
            )}
          </div>

          <div  className="bg-gray-200 w-80 rounded-2xl px-5 py-2  text-black">
            <span>OFFICE</span>
            <p>{contactInfo?.address || company.address}</p>
          </div>
        </div>
      </div>

      <form onSubmit={send} className="contact-form">
        <h3>Start a conversation</h3>
        <p>Tell us a little about the opportunity you would like to discuss.</p>

        <label>
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>

        <label>
          Email address
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
          />
        </label>

        <label>
          Area of interest
          <select name="interest" className={field} defaultValue="">
            <option value="" disabled>
              Select an area
            </option>
            <option>Oil & Gas</option>
            <option>Investment Opportunities</option>
            <option>International Partnership</option>
            <option>Joint Venture</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          How can we work together?
          <textarea name="message" required rows={4} className={field} />
        </label>

        <button type="submit" className="button w-full">
          Send enquiry <span>↗</span>
        </button>

        <small>
          This form opens your default email application with your enquiry
          prepared.
        </small>
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Logo />

        <p>
          Connecting global opportunities through strategic partnerships, oil &
          gas consultancy and investment facilitation.
        </p>

        <Button href="#top" variant="ghost">
          Back to top
        </Button>
      </div>

      <div className="footer-bottom">
        <nav aria-label="Footer navigation">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}

          <a href="#contact">Contact</a>
        </nav>

        <p>
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
