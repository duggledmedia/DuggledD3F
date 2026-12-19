import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { advisory, advisoryOffer, formatServicePrice } from '@/lib/service-catalog';
import { serviceSeo } from '@/lib/service-seo';
import { siteOrigin } from '@/lib/site-url';
import { contact } from '@/lib/content';
import { Pesos, RateNote } from '@/components/duggled/pesos';
import Topic from './topic';
import styles from './page.module.css';

const title = 'Asesoramiento digital para tu negocio | Duggled';
const description = '¿Qué conviene hacer primero? Revisamos tus redes, tu sitio web o tu idea de negocio y definimos los próximos pasos en una consulta personalizada.';
const url = siteOrigin + '/asesoramiento-digital';
const image = siteOrigin + '/services-og/' + advisory.id + '.jpg?v=a6d64a2f';
const seo = serviceSeo[advisory.id];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'es_AR', siteName: 'Duggled',
    images: [{ url: image, width: 800, height: 1000, alt: advisory.imageAlt }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function AdvisoryLanding() {
  const whatsapp = new URL(contact);
  whatsapp.searchParams.set('text', 'Hola Duggled, quiero coordinar una consulta de asesoramiento digital. ¿Qué horarios tienen disponibles?');
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Duggled, inicio"><span />duggled.</Link>
        <Link href="/servicios">Todos los servicios ↗</Link>
      </header>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.kicker}>Asesoramiento digital</p>
          <h1>¿Qué hago<br /><em>primero?</em></h1>
          <p className={styles.lead}>¿Mejorar tu web, publicar más en redes o probar una idea de negocio? Revisamos tu caso y definimos qué conviene hacer ahora y qué puede esperar.</p>
          <a className={styles.topicLink} href="#temas">Elegí el tema de tu consulta ↓</a>
        </div>
        <div className={styles.offer}>
          <div className={styles.art} aria-hidden="true" style={{ backgroundImage: `url(${advisory.image})` }} />
          <div className={styles.cost}>
            <div><strong>USD {formatServicePrice(advisory.price)}</strong> {advisory.unit}<Pesos usd={advisory.price} /></div>
            <p className={styles.small} style={{ flexBasis: '100%', marginTop: 0 }}>{advisoryOffer}</p>
            <a className={styles.cta} href={whatsapp.href} target="_blank" rel="noopener noreferrer">Coordinar por WhatsApp <ArrowUpRight size={19} /></a>
          </div>
          <RateNote />
        </div>
      </section>
      <Topic />
      <section className={styles.steps}>
        <p className={styles.kicker}>Cómo trabajamos</p>
        <h2>De la duda a un plan.</h2>
        <ol>{seo.process.map((step,i) => <li key={step}><span>0{i+1}</span>{step}</li>)}</ol>
        <p className={styles.small}>{advisory.exclusions}</p>
      </section>
      <section className={styles.questions}>
        <h2>Preguntas frecuentes</h2>
        <div>{seo.faq.map(([question,answer],i) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{i === 0 ? <>USD {formatServicePrice(advisory.price)}<Pesos usd={advisory.price} inline /> por consulta. El equivalente en pesos se calcula con el dólar oficial vendedor de Ámbito.</> : answer}</p>
          </details>
        ))}</div>
      </section>
      <footer className={styles.footer}>
        <h2>¿Lo charlamos?</h2>
        <a className={styles.cta} href={whatsapp.href} target="_blank" rel="noopener noreferrer">Coordinar mi consulta <ArrowUpRight size={20} /></a>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', name: advisory.label, description, url,
        provider: { '@type': 'ProfessionalService', name: 'Duggled', url: siteOrigin },
        areaServed: 'Argentina', offers: { '@type': 'Offer', price: advisory.price, priceCurrency: 'USD', url },
      })}} />
    </main>
  );
}
