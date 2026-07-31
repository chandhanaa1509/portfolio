type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export default function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="font-body text-xs sm:text-sm uppercase tracking-[0.2em] text-violet-deep font-semibold mb-2">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-plum">{title}</h2>
    </div>
  );
}
