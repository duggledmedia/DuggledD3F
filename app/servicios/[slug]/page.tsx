import { Pesos, RateNote } from '@/components/duggled/pesos';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { notFound } from 'next/navigation';
import ShareService from '@/components/duggled/share-service';
import { contact } from '@/lib/content';
import { advisoryOffer, formatServicePrice, projectServices, serviceCatalog, type ServiceProduct } from '@/lib/service-catalog';
import { serviceSeo } from '@/lib/service-seo';
import { siteOrigin } from '@/lib/site-url';
import styles from './service-page.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return serviceCatalog.map(service => ({ slug: service.id })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceCatalog.find(item => item.id === slug);
  if (!service) return {};
  const url = `${siteOrigin}/servicios/${service.id}`;
  const image = `${siteOrigin}/services-og/${service.id}.jpg${service.consultation ? '?v=a6d64a2f' : ''}`;
  const seo = serviceSeo[service.id];
  const title = `${seo.keyword} | Duggled`;
  return {
    title,
    description: service.consultation ? seo.intro : `${seo.intro} Conocé el servicio de Duggled y pedí presupuesto.`,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'es_AR', siteName: 'Duggled', url, title, description: `${seo.intro} Consultá con Duggled.`, images: [{ url: image, width: service.consultation || service.photo ? 800 : 394, height: service.consultation || service.photo ? 1000 : 700, type: 'image/jpeg', alt: `${service.label} — Duggled` }] },
    twitter: { card: 'summary_large_image', title, description: `${seo.intro} Consultá con Duggled.`, images: [image] },
  };
}

function inquiry(service: ServiceProduct) {
  const url = new URL(contact);
  url.searchParams.set('text', service.consultation
    ? `Hola Duggled, quiero coordinar una consulta de asesoramiento digital de USD ${formatServicePrice(service.price)}. ¿Qué horarios tienen disponibles?`
    : `Hola Duggled, me interesa ${service.label}. Quiero contarles sobre mi negocio y pedir un presupuesto.`);
  return url.toString();
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceCatalog.find(item => item.id === slug);
  if (!service) notFound();
  const seo = serviceSeo[service.id];
  return <main className={styles.page}>
    <header className={styles.header}><Link href="/" className={styles.brand} aria-label="Duggled, volver al inicio"><span className={styles.mark} aria-hidden="true" /><span>duggled<span>.</span></span></Link><Link href="/servicios" className={styles.back}><ArrowLeft size={17} aria-hidden="true" /> Todos los servicios</Link></header>
    <section className={styles.hero}>
      <div className={styles.visual} data-consultation={service.consultation} data-photo={service.photo}><div className={styles.visualMeta}><span>{service.category}</span>{!service.consultation && <span>{String(projectServices.indexOf(service) + 1).padStart(2, '0')} / {String(projectServices.length).padStart(2, '0')}</span>}</div><Image src={service.image} width={service.consultation ? 940 : service.photo ? 502 : 941} height={service.consultation ? 1175 : service.photo ? 502 : 1672} sizes="(max-width: 760px) calc(100vw - 36px), 38vw" priority alt={service.imageAlt} /></div>
      <div className={styles.content}>
        <span className={styles.eyebrow}>{service.label}</span>
        <h1>{service.title[0]}<br/><em>{service.title[1]}</em></h1>
        <p className={styles.description}>{service.description}</p>
        <div className={styles.commercial}><div><span>{service.consultation ? 'VALOR' : 'DESDE'}</span><strong><small>USD</small> {formatServicePrice(service.price)}</strong><Pesos usd={service.price} /><p>{service.unit}</p></div><div><span>{service.consultation ? 'FECHA Y HORA' : service.unit === 'por mes' ? 'INICIO ESTIMADO' : 'ENTREGA ESTIMADA'}</span><strong className={styles.deadline}>{service.deadline}</strong><p>{service.consultation ? 'por WhatsApp' : service.unit === 'por mes' ? 'servicio mensual' : 'por única vez'}</p></div></div>
        {service.setup && <p className={styles.setup}>Configuración inicial{service.setupFrom ? ' desde' : ''} <strong>USD {service.setup}</strong><Pesos usd={Number(service.setup)} inline /> por única vez.</p>}
        <RateNote />
        {service.consultation && <p className={styles.description}>{advisoryOffer}</p>}
        <div className={styles.actions}><a href={inquiry(service)} target="_blank" rel="noopener noreferrer">{service.consultation ? 'Coordinar mi consulta' : 'Quiero esta solución'} <ArrowUpRight size={21} aria-hidden="true" /></a><ShareService className={styles.share} slug={service.id} label={service.label} /></div>
        {service.consultation && <Link className={styles.advisoryLink} href="/asesoramiento-digital">Elegí el tema de tu consulta ↗</Link>}
        <div className={styles.includes}><span>QUÉ INCLUYE</span><ul>{service.includes.map(item => <li key={item}><Check size={16} aria-hidden="true"/><span>{item}</span></li>)}</ul><p>{service.exclusions}</p></div>
      </div>
    </section>
    <article className={styles.seoContent} aria-label={seo.keyword}>
      <section className={styles.seoSection}>
        <span className={styles.seoKicker}>UNA SOLUCIÓN PARA TU NEGOCIO</span>
        <h2>{seo.keyword}</h2>
        <p className={styles.seoLead}>{seo.intro}</p><p>{seo.audience}</p>
      </section>
      <section className={styles.seoSection}>
        <span className={styles.seoKicker}>BENEFICIOS</span><h2>Qué aporta a tu negocio</h2>
        <div className={styles.seoGrid}>{seo.benefits.map((benefit,index)=><div key={benefit}><span>0{index+1}</span><h3>{benefit}</h3></div>)}</div>
      </section>
      <section className={styles.seoSection}>
        <span className={styles.seoKicker}>CÓMO TRABAJAMOS</span><h2>{service.consultation ? 'Cómo es la consulta' : 'De tu idea a una solución en marcha.'}</h2>
        <ol className={styles.seoSteps}>{seo.process.map((step,index)=><li key={step}><span>0{index+1}</span><p>{step}</p></li>)}</ol>
      </section>
      <section className={styles.seoSection}>
        <span className={styles.seoKicker}>PREGUNTAS FRECUENTES</span><h2>Preguntas sobre {service.label}</h2>
        <div className={styles.seoFaq}>{seo.faq.map(([question,answer],index)=><details key={question}><summary>{question}</summary><p>{service.consultation && index === 0 ? <>USD {formatServicePrice(service.price)}<Pesos usd={service.price} inline /> por consulta.</> : answer}</p></details>)}</div>
      </section>
      <section className={styles.seoClosing}><div><span className={styles.seoKicker}>HABLEMOS DE TU PROYECTO</span><h2>{service.consultation ? '¿Qué querés resolver?' : '¿Lo hacemos realidad?'}</h2><p>Contanos qué necesitás y te ayudamos a definir los próximos pasos.</p></div><a href={inquiry(service)} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <ArrowUpRight size={20} aria-hidden="true"/></a></section>
    </article>
    <nav aria-label="Otros servicios" className={styles.related}><p>Otras soluciones para hacer crecer tu negocio</p><Link href="/automatizaciones">Automatizaciones para empresas ↗</Link>{[...serviceCatalog.slice(serviceCatalog.indexOf(service)+1), ...serviceCatalog].slice(0,3).map(item=><Link key={item.id} href={`/servicios/${item.id}`}>{item.label} ↗</Link>)}</nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Service',name:service.label,description:service.description,provider:{'@type':'ProfessionalService',name:'Duggled',url:siteOrigin},areaServed:{'@type':'Country',name:'Argentina'},offers:{'@type':'Offer',price:service.price,priceCurrency:'USD',url:`${siteOrigin}/servicios/${service.id}`}}, {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Inicio',item:siteOrigin},{'@type':'ListItem',position:2,name:service.label,item:`${siteOrigin}/servicios/${service.id}` }]}]})}} />
  </main>;
}
