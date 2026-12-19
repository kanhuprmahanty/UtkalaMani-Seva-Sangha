export default function SectionHeading({ eyebrow, title, text, center = true, light = false, as: Tag = 'h2' }) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className={`eyebrow ${light ? '!text-saffron' : ''}`}>{eyebrow}</span>}
      <Tag className={`text-2xl font-bold sm:text-3xl lg:text-4xl ${light ? '!text-white' : ''}`}>{title}</Tag>
      <span className={`mt-4 block h-1 w-16 rounded-full ${center ? 'mx-auto' : ''} ${light ? 'bg-saffron' : 'bg-forest'}`} />
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/85' : 'text-muted'}`}>{text}</p>}
    </div>
  )
}
