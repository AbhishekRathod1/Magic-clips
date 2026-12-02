import WhatsAppButton from './WhatsAppButton';

export default function OrderDesignButton({ title, category, className = '' }) {
  return (
    <WhatsAppButton
      title={title}
      category={category}
      aria-label={`Contact on WhatsApp about ${title}`}
      className={className}
    >
      Contact (WhatsApp)
    </WhatsAppButton>
  );
}
