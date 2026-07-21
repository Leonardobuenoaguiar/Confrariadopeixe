import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
};

export default function SectionHeading({ eyebrow, title, description, center }: Props) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-xs font-bold tracking-[0.32em] uppercase text-ember mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-cream text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sand leading-relaxed">{description}</p>
      )}
      <div className={`mt-6 h-px w-16 bg-ember ${center ? "mx-auto" : ""}`} />
    </Reveal>
  );
}
