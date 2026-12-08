import Reveal from './Reveal'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  lead?: string
  dark?: boolean
}

export default function SectionHeading({ id, eyebrow, title, lead, dark }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 md:mb-14 max-w-2xl">
      <p className={`eyebrow mb-3 ${dark ? '!text-accent-bright' : ''}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`text-3xl md:text-4xl font-bold leading-tight ${dark ? '!text-white' : ''}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-slate-300' : 'text-body'}`}>
          {lead}
        </p>
      )}
    </Reveal>
  )
}
