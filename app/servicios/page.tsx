import { Pesos, RateNote } from '@/components/duggled/pesos';
import type { Metadata } from 'next';
import Link from 'next/link';
import { contact } from '@/lib/content';
import { advisory, formatServicePrice, serviceCatalog } from '@/lib/service-catalog';
import { siteOrigin } from '@/lib/site-url';
import styles from '../automatizaciones/page.module.css';

const title = 'Diseño web, video, publicidad y ventas digitales | Duggled';
const description = 'Compará los servicios de Duggled en Argentina: asesoramiento digital, diseño web, video, campañas, ventas y automatización. Precios y plazos.';
const url = `${siteOrigin}/servicios`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: {
    title, description, url, type: 'website', locale: 'es_AR', siteName: 'Duggled',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
};

const groups = [
  { title: 'Contenido y dirección creativa', ids: ['produccion-de-contenido','direccion-creativa','clips-mercado-libre'], intro: 'Elegí entre filmar en tu local, probar ideas en campañas de Meta o demostrar cómo se usa un producto en Mercado Libre.' },
  { title: 'Ventas y seguimiento', ids: ['ventas-whatsapp','cotizadores-interactivos','reputacion-comercial'], intro: 'Ayudá a tus clientes a calcular un presupuesto, resolver dudas y retomar la conversación con tu equipo.' },
  { title: 'Marketing y gestión comercial', ids: ['rentabilidad-publicitaria','catalogos-inteligentes','marketing-industrial'], intro: 'Revisá qué deja cada campaña, mantené los precios al día o sumá un equipo externo para llegar a otras empresas.' },
  { title: 'Diseño web y reservas', ids: ['landing-qr', 'menu-qr', 'web-agenda', 'web-corporativa'], intro: 'Una página para recibir consultas, una carta editable o una web con turnos. Elegí según lo que necesitás que tus clientes puedan hacer.' },
  { title: 'Tiendas online y Mercado Libre', ids: ['tienda-online', 'mercado-libre'], intro: 'Si vendés productos, podés abrir un canal propio o mejorar cómo se presentan tus publicaciones actuales.' },
  { title: 'Publicidad y posicionamiento orgánico', ids: ['google-ads', 'meta-ads', 'seo-buscadores-ia'], intro: 'Google Ads aparece cuando alguien ya está buscando lo que ofrecés. Con Meta Ads podés mostrar tu propuesta en Instagram y Facebook. El SEO trabaja sobre tu visibilidad orgánica. La inversión publicitaria va aparte.' },
];

export default function ServiciosPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>duggled<span>.</span></Link>
        <Link href="/">← Volver al inicio</Link>
      </header>
      <article className={styles.wrap}>
        <span className={styles.kicker}>SERVICIOS DUGGLED · ARGENTINA</span>
        <h1>Diseño web y marketing digital para pymes</h1>
        <p className={styles.lead}>Desde Buenos Aires trabajamos con negocios de todo el país. Compará qué incluye cada servicio, cuánto cuesta y en qué plazo puede estar listo.</p>
        <RateNote />
        <section>
          <h2><Link href={`/servicios/${advisory.id}`}>{advisory.label}</Link></h2>
          <p>Asesoramiento para redes sociales, sitios web y emprendimientos digitales.</p>
          <p>{advisory.description}</p>
          <p><strong>USD {formatServicePrice(advisory.price)}</strong> {advisory.unit}<Pesos usd={advisory.price} /></p>
          <Link className={styles.cta} href="/asesoramiento-digital">Explorar el asesoramiento ↗</Link>
        </section>
        {groups.map(group => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <p>{group.intro}</p>
            <div className={styles.grid}>
              {group.ids.map(id => {
                const service = serviceCatalog.find(item => item.id === id)!;
                return (
                  <div key={id} style={{minWidth: 0, overflowWrap: "anywhere"}}>
                    <h3><Link href={`/servicios/${id}`}>{service.label}</Link></h3>
                    <p>{service.description}</p>
                    <p><strong>Desde USD {formatServicePrice(service.price)}</strong> {service.unit}<Pesos usd={service.price} /></p>
                    <p>{service.unit === 'por mes' ? 'Inicio · ' : 'Entrega · '}{service.deadline}.</p>
                    {service.setup && <p>Configuración inicial{service.setupFrom ? " desde" : ""} USD {service.setup} por única vez.<Pesos usd={Number(service.setup)} /></p>}
                    <Link href={`/servicios/${id}`}>Ver alcance y consultar ↗</Link>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
        <section>
          <h2>Automatizaciones para empresas</h2>
          <p>Si el problema es el seguimiento de las consultas, podemos conectar tu formulario, CRM y WhatsApp según las herramientas que uses.</p>
          <p><Link href="/automatizaciones">Ver automatizaciones e integraciones para empresas</Link></p>
        </section>
        <section>
          <h2>¿Por dónde conviene empezar?</h2>
          <p>Si todavía no tenés un lugar claro para recibir pedidos, empezá por la web. Si ya tenés una página que explica bien tu oferta, presentá esa oferta a más personas con una campaña y medí qué consultas llegan.</p>
          <p>Salvo el asesoramiento digital, los precios son de referencia. Los plazos se cuentan desde la aprobación del alcance y la entrega de contenidos y accesos.</p>
          <a className={styles.cta} href={contact} target="_blank" rel="noopener noreferrer">Contanos qué necesitás ↗</a>
        </section>
      </article>
    </main>
  );
}
