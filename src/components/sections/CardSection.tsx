import { PillButton } from '../ui/PillButton';
import { Reveal } from '../ui/Reveal';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function CardSection() {
  return (
    <section className="card-section" id="card">
      <div className="container card-grid">
        <div className="card-left">
          <Reveal className="card-eyebrow">
            <span className="eyebrow">Card</span>
          </Reveal>

          <Reveal className="card-copy">
            <h2 className="section-title">VIRTUAL CARDS THAT SPEND YOUR CRYPTO.</h2>

            <p className="section-subtitle">
              No complicated steps. Use your virtual cards to pay anywhere where cards are accepted.
            </p>

            <PillButton href="#download" variant="dark" showIcon={false}>
              Get App Now
            </PillButton>
          </Reveal>
        </div>

        <Reveal className="card-visual" delay={100}>
          <div className="card-panel card-panel--peach">
            <div className="card-panel__window">
              <img
                src={asset('images/OG%20CARDS.png')}
                width={1254}
                height={1254}
                alt="Two PISA virtual cards"
                loading="lazy"
              />
            </div>
            <div className="card-panel__stamp" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
