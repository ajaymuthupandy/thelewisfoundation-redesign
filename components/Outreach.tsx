import Image from 'next/image';
import SplitTitle from './SplitTitle';

export default function Outreach() {
  return (
    <section id="outreach" className="sec outreach">
      <div className="outreach__text">
        <SplitTitle text="Ballet for every child" accent="every" className="h-xl" />
        <p className="lead">
          Through workshops and Dance in Education programmes, we bring ballet to hundreds of children and youth, whatever their financial background.
        </p>
        <a href="#contact" className="btn btn--pink" data-reveal>Support our outreach</a>
      </div>
      <div className="collage">
        <figure className="collage__a curtain" data-reveal data-parallax>
          <Image src="/media/gal1.jpg" alt="Outreach students on stage with their teachers" fill sizes="(min-width: 1024px) 40vw, 100vw" />
        </figure>
        <figure className="collage__b curtain" data-reveal data-parallax style={{ ['--d' as string]: 2 }}>
          <Image src="/media/outreach.jpg" alt="Teacher leading a children's ballet class" fill sizes="(min-width: 1024px) 26vw, 100vw" />
        </figure>
        <figure className="collage__c curtain" data-reveal data-parallax style={{ ['--d' as string]: 4 }}>
          <Image src="/media/outreach2.jpg" alt="Teacher with three outreach students in school uniform" fill sizes="(min-width: 1024px) 22vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}
