import { Instagram, Sparkles } from 'lucide-react';
import Container from '../ui/Container';
import InstagramButton from '../ui/InstagramButton';
import WhatsAppButton from '../ui/WhatsAppButton';
import Reveal from '../ui/Reveal';
import { siteConfig } from '../../config/siteConfig';
import { photos } from '../../data/photos';
import PortfolioImage from '../photos/PortfolioImage';

export default function ContactSections() {
  return <>
    <section id="instagram" className="bg-lavender py-16 sm:py-20" aria-labelledby="instagram-title">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="mb-5 flex items-center gap-2 text-primary"><Instagram size={20} aria-hidden="true" /><p className="eyebrow !mb-0">A LITTLE MAGIC IN YOUR FEED</p></div>
          <h2 id="instagram-title" className="section-title">The next idea?<br /><em className="font-normal text-primary">It’s on Instagram.</em></h2>
          <p className="mb-3 mt-5 max-w-md text-base leading-7 text-muted">Follow along for new creations, fresh inspiration and a peek into our creative world.</p>
          <p className="mb-7 text-sm font-medium text-violet">@{siteConfig.instagramUsername}</p>
          <InstagramButton />
        </Reveal>
        <Reveal className="relative">
          <div className="grid grid-cols-3 items-center gap-3 sm:gap-4">
            {photos.filter((photo) => photo.featured).slice(0, 3).map((item, index) => <a key={item.id} href={siteConfig.instagramProfileUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit @${siteConfig.instagramUsername} on Instagram`} className={`overflow-hidden rounded-xl border-[5px] border-white shadow-soft transition-transform duration-300 hover:-translate-y-2 ${index === 1 ? '-rotate-3' : index === 0 ? '-translate-y-3 rotate-[-6deg]' : 'translate-y-3 rotate-[6deg]'}`}><PortfolioImage src={item.image} alt={item.alt || item.title} sizes="(min-width: 1024px) 170px, 33vw" className="aspect-[3/4] w-full bg-lavender object-contain" /></a>)}
          </div>
          <p className="mt-7 text-center text-xs text-muted">Selected portfolio designs · Discover more on Instagram</p>
        </Reveal>
      </Container>
    </section>
    <section id="contact" className="section-space" aria-labelledby="contact-title">
      <Container>
        <Reveal className="contact-panel relative overflow-hidden rounded-[2rem] border border-primary/10 px-6 py-14 text-center sm:px-12 sm:py-20">
          <span className="mx-auto mb-6 grid size-12 place-items-center rounded-2xl border border-primary/10 bg-white/70 text-primary"><Sparkles size={23} strokeWidth={1.3} aria-hidden="true" /></span>
          <p className="eyebrow">YOUR IDEA. OUR NEXT CREATION.</p>
          <h2 id="contact-title" className="section-title mx-auto max-w-2xl">Let’s make something<br /><em className="font-normal text-primary">worth remembering.</em></h2>
          <p className="mx-auto mb-8 mt-5 max-w-lg text-base leading-7 text-muted">A celebration coming up? An idea you can’t stop thinking about? Tell us your story. We’ll bring the magic.</p>
          <div className="flex flex-wrap justify-center gap-3"><WhatsAppButton>Let’s chat on WhatsApp</WhatsAppButton><InstagramButton variant="secondary" /></div>
          <p className="mt-5 text-sm text-muted">Just a message away from something magical.</p>
          {siteConfig.isWhatsAppPlaceholder && <p className="mt-3 text-xs leading-6 text-muted">WhatsApp is in demo mode with a temporary number. For current inquiries, message us on Instagram.</p>}
        </Reveal>
      </Container>
    </section>
  </>;
}
