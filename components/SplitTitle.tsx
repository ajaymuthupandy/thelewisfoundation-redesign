import { Fragment, type ElementType } from 'react';

type Props = { text: string; as?: ElementType; className?: string; accent?: string };

// Letters rise from inside their own word box once the heading enters the screen (see Reveal).
// `accent` marks one word in brand pink.
export default function SplitTitle({ text, as: Tag = 'h2', className = '', accent }: Props) {
  let i = 0;
  return (
    <Tag className={`split ${className}`} aria-label={text} data-reveal>
      {text.split(' ').map((word, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className={`split__wd ${word === accent ? 'is-accent' : ''}`} aria-hidden="true">
            {[...word].map((ch, c) => (
              <span key={c} className="split__ch" style={{ ['--i' as string]: i++ }}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
