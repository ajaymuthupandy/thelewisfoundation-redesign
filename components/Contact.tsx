import SplitTitle from './SplitTitle';
import { contact } from './content';

export default function Contact() {
  return (
    <section id="contact" className="sec contact">
      <div className="contact__text">
        <SplitTitle text="Register for 2026" accent="2026" className="h-xl" />
        <p className="lead">Admissions for the August 2026 term, ages 4–18. Write to us to secure a place on the waiting list.</p>
        <div className="btns" data-reveal>
          <a href={`mailto:${contact.email}?subject=Registration%202026`} className="btn btn--pink">Email enquiries</a>
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="btn btn--line">Call {contact.phone}</a>
        </div>
        <dl className="contact__grid" data-reveal style={{ ['--d' as string]: 3 }}>
          <div>
            <dt>Studio</dt>
            <dd>{contact.address}</dd>
          </div>
          <div>
            <dt>Board line</dt>
            <dd>
              {contact.phone}
              <br />
              <span className="muted">{contact.hours}</span>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Current students, emergencies</dt>
            <dd>{contact.emergency}</dd>
          </div>
        </dl>
      </div>
      <div className="contact__map curtain" data-reveal>
        <iframe src={contact.map} title="Map to The Lewis Foundation of Classical Ballet" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}
