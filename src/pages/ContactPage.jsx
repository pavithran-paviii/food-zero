import { useState } from 'react';
import { Filled, Field } from '../components/Arrow';
import { Social } from '../components/Arrow';
import { PageHeader } from './MenuPage';

export default function ContactPage({ onOpen, onNav }) {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <PageHeader title="Get in Touch" crumb="Contact" img="food-spices" onOpen={onOpen} onNav={onNav} />
      <section className="fz-contact fz-section">
        <div className="fz-contact__info">
          <h2>Visit the restaurant</h2>
          <div className="fz-contact__block">
            <span className="fz-widget-title">Address</span>
            <p>1959 Sepulveda Blvd.<br />Culver City, CA, 90230</p>
          </div>
          <div className="fz-contact__block">
            <span className="fz-widget-title">Contact</span>
            <p>+86 852 346 000<br />info@foodzero.com</p>
          </div>
          <div className="fz-contact__block">
            <span className="fz-widget-title">Hours</span>
            <p>Mon–Fri · 11am – 11pm<br />Sat–Sun · 9am – 11pm</p>
          </div>
          <Social />
        </div>
        <div className="fz-contact__form">
          <Field placeholder="First Name" />
          <Field placeholder="Email Address" type="email" />
          <textarea className="fz-field fz-textarea" placeholder="Your message" />
          <Filled onClick={() => setSent(true)}>{sent ? 'Sent ✓' : 'Send Message'}</Filled>
        </div>
      </section>
    </div>
  );
}
