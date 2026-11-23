import Image from 'next/image';
import { contact } from './content';

export default function Studio() {
  return (
    <section id="studio" className="sec studio">
      <article className="tile tile--centre curtain" data-reveal data-parallax>
        <Image src="/media/newstudio1.jpg" alt="The Centre of Dance studio with a sprung floor and mirrors" fill sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="tile__plate">
          <h2 className="tile__title">Centre of Dance</h2>
          <p>Near Commercial Street and Ulsoor Lake. Visiting international instructors and a fully sprung floor.</p>
        </div>
      </article>

      <article className="tile tile--mag" data-reveal style={{ ['--d' as string]: 1 }}>
        <div className="tile__cover">
          <Image src="/media/en-avant.jpg" alt="En Avant magazine, Winter 2024 cover" width={354} height={500} sizes="260px" />
        </div>
        <div>
          <h3 className="tile__title">En Avant</h3>
          <p>Our magazine: stories from the studio, the stage and our students.</p>
        </div>
      </article>

      <a href={`mailto:${contact.careers}`} className="tile tile--hire" data-reveal style={{ ['--d' as string]: 2 }} aria-label={`Hiring now. Email ${contact.careers}`}>
        <Image src="/media/insta-fb-post-instagram-post-square.jpg" alt="Hiring: Digital Marketing Assistants and Student Parent Coordinator" fill sizes="(min-width: 1024px) 25vw, 100vw" />
        <span className="tile__hover">Hiring now. Write to {contact.careers}</span>
      </a>

      <article className="tile tile--parent" data-reveal style={{ ['--d' as string]: 3 }}>
        <p className="tile__quote">“What ballet is teaching my daughter”</p>
        <div className="tile__by">
          <Image src="/media/keya-arab-fondu.jpg" alt="" width={400} height={400} sizes="64px" />
          <span>Melissa Arulappan, parent</span>
        </div>
      </article>
    </section>
  );
}
