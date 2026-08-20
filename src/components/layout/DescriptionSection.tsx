import { DescriptionCard } from '@/components/ui';

const DESCRIPTION_ITEMS = [
  {
    number: '01',
    title: 'Daily & weekly habits',
    description: 'Set habits on a daily or weekly rhythm that fits your life.',
  },
  {
    number: '02',
    title: 'Streak tracking',
    description: 'See your consistency build over time with visual streak calendars.',
  },
  {
    number: '03',
    title: 'Simple, focused design',
    description: 'Stay on track without clutter — just the habits that matter.',
  },
] as const;

interface DescriptionSectionProps {
  className?: string;
}

export function DescriptionSection({ className = '' }: DescriptionSectionProps) {
  return (
    <section aria-label="Key features" className={`w-full ${className}`}>
      <ul className="flex min-w-0 flex-col items-center gap-md md:grid md:grid-cols-3 md:items-stretch md:gap-sm lg:gap-md">
        {DESCRIPTION_ITEMS.map(({ number, title, description }) => (
          <li key={number} className="flex h-full w-full min-w-0 max-w-[350px] md:max-w-none">
            <DescriptionCard
              number={number}
              title={title}
              description={description}
              className="h-full w-full"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
