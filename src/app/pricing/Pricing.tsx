import ArrowIcon from '../components/arrow-icon/ArrowIcon';
import { draftNotice, recurringCosts, webOffers } from './pricing-content';
import styles from './pricing.module.scss';

export default function Pricing() {
  return (
    <section id="prezzi" className="site-section section-line" aria-labelledby="pricing-title">
      <div className="site-width">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Prezzi di partenza</p>
            <h2 id="pricing-title">
              Un riferimento chiaro.
              <br />
              <span>Prima di parlarne.</span>
            </h2>
          </div>
          <div>
            <p className="section-intro">
              Scegli il tipo di progetto e orientati sul budget. Il prezzo finale dipende dalle
              funzioni, dai contenuti e dal lavoro concordato.
            </p>
            <p className={styles.draft}>{draftNotice}</p>
          </div>
        </div>
        <div className={styles.grid}>
          {webOffers.map((offer, index) => (
            <article className={styles.offer} key={offer.title}>
              <p className={styles.label}>{offer.label}</p>
              <h3>{offer.title}</h3>
              <p className={styles.price}>
                <small>da</small> {offer.price}
              </p>
              <p className={styles.description}>{offer.description}</p>
              <ul>
                {offer.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.scope}>{offer.scope}</p>
              <a className="pill" href="#contact">
                Parliamone <ArrowIcon />
              </a>
              <span className={styles.number} aria-hidden="true">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
        <div className={styles.costs}>
          <p className="eyebrow">Realizzazione e gestione, separate</p>
          <h3>Cosa si paga dopo la consegna?</h3>
          <p className={styles.description}>
            I prezzi di realizzazione qui sopra non comprendono i costi seguenti. Anche questi
            importi sono esempi da confermare.
          </p>
          <dl className={styles.costGrid}>
            {recurringCosts.map((cost) => (
              <div key={cost.title}>
                <dt>{cost.title}</dt>
                <dd className={styles.costPrice}>da {cost.price}</dd>
                <dd>{cost.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.terms}>
          <div>
            <h3>Come dividere il pagamento</h3>
            <p>
              Proposta in bozza: 40% all’avvio e 60% alla consegna per siti e landing. Per
              gestionali e software, pagamenti per fasi concordate.
            </p>
          </div>
          <div>
            <h3>Niente costi impliciti</h3>
            <p>
              Contenuti, licenze, servizi esterni, spedizioni e integrazioni non indicate si
              valutano a parte. IVA e trattamento fiscale da chiarire nel listino definitivo.
            </p>
          </div>
        </div>
        <a className={styles.nfcLink} href="#nfc-examples">
          Cerchi una tessera NFC? Vai ai prezzi delle card <ArrowIcon direction="down" />
        </a>
      </div>
    </section>
  );
}
