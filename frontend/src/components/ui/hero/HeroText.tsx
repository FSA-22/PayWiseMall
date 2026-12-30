type TitleSegment = {
  text: string;
  className?: string; // controls color/style
};
type BodySegment = {
  text: string;
  className?: string; // controls color/style
};

interface HeroTextProps {
  title: TitleSegment[]; // allows multiple colored segments
  body: BodySegment[]; // supports multiple paragraphs
  align?: 'left' | 'center';
  headingLevel?: 'h1' | 'h2';
  headingId?: string;
}

export const HeroText = ({
  title,
  body,
  align = 'left',
  headingLevel = 'h1',
  headingId,
}: HeroTextProps) => {
  const Heading = headingLevel;

  return (
    <div
      className={`space-y-4 w-full max-w-md mx-auto ${
        align === 'center' ? 'text-center xl:text-left' : 'text-left'
      }`}
    >
      <Heading
        id={headingId}
        className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-display-sm"
      >
        {title.map((segment, index) => (
          <span key={index} className={segment.className}>
            {segment.text}{' '}
          </span>
        ))}
      </Heading>

      <div className="space-y-3 text-xs font-normal sm:text-base lg:text-display-xs">
        {body.map((paragraph, index) => (
          <p key={index} className={paragraph.className}>
            {paragraph.text}
          </p>
        ))}
      </div>
    </div>
  );
};
