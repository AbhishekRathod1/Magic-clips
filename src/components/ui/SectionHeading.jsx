export default function SectionHeading({ eyebrow, title, accent, description, centered = false, id }) {
  return <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id} className="section-title">{title} {accent && <em className="font-normal text-primary">{accent}</em>}</h2>
    {description && <p className="mt-5 text-base leading-7 text-muted">{description}</p>}
  </div>;
}
