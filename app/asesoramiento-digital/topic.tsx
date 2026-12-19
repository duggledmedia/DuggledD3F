'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contact } from '@/lib/content';
import styles from './page.module.css';

const topics = [
  { label: 'Redes sociales', question: 'Publico seguido, ¿por qué no me consultan?', copy: 'Miramos tu perfil y tus publicaciones. Revisamos si queda claro qué ofrecés, a quién le sirve y cómo hacerte un pedido.', subject: 'mis redes sociales' },
  { label: 'Sitios web', question: 'Entran a mi web, ¿por qué se van sin comprar?', copy: 'Recorremos tu sitio como lo haría un cliente. Buscamos dudas sin responder, pasos de más y oportunidades para simplificar la compra o el contacto.', subject: 'mi sitio web' },
  { label: 'Emprendimientos digitales', question: 'Tengo una idea, ¿cómo sé si alguien pagaría por ella?', copy: 'Definimos a quién le resuelve un problema tu propuesta y pensamos una prueba concreta para medir el interés antes de invertir en una web o en publicidad.', subject: 'mi emprendimiento digital' },
];

export default function Topic() {
  const [active,setActive] = useState(0);
  const selected = topics[active];
  const whatsapp = new URL(contact);
  whatsapp.searchParams.set('text', 'Hola Duggled, quiero coordinar una consulta de asesoramiento sobre ' + selected.subject + '. ¿Qué horarios tienen disponibles?');
  return (
    <section id="temas" className={styles.topics}>
      <p className={styles.kicker}>Tu consulta</p>
      <h2>¿Qué querés resolver?</h2>
      <div className={styles.choice}>
        <div role="group" aria-label="Tema de la consulta">
          {topics.map((topic,i) => <button type="button" key={topic.label} aria-pressed={active===i} onClick={() => setActive(i)}>
            <span>0{i+1}</span>{topic.label}<ArrowUpRight size={21} aria-hidden="true" />
          </button>)}
        </div>
        <div className={styles.answer}>
          <div aria-live="polite" aria-atomic="true"><h3>{selected.question}</h3><p>{selected.copy}</p></div>
          <a href={whatsapp.href} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <ArrowUpRight size={19} /></a>
        </div>
      </div>
    </section>
  );
}
