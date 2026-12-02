import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ServiceCard from '../services/ServiceCard';
import { services } from '../../data/services';
import { siteConfig } from '../../config/siteConfig';

export default function Services() {
  return <section id="services" className="section-space bg-lavender" aria-labelledby="services-title">
    <Container>
      <Reveal><SectionHeading id="services-title" centered eyebrow="WHAT WE CREATE" title="For every kind of moment." accent="A little magic." description="From the invitation to the keepsake, discover a creation that feels like you." /></Reveal>
      <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => <Reveal key={service.id} delay={(index % 4) * 0.04} className="h-full"><ServiceCard service={service} /></Reveal>)}
      </div>
      <p className="mt-7 text-center text-xs leading-6 text-muted">Illustrative design samples shown.{siteConfig.isWhatsAppPlaceholder && ' WhatsApp orders currently use a temporary demo number.'}</p>
    </Container>
  </section>;
}
