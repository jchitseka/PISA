import { PillButton } from '../ui/PillButton';
import { Reveal } from '../ui/Reveal';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-grid">
        <Reveal className="hero-copy">
          <span className="eyebrow eyebrow--hero">FIAT DEPOSIT COMING SOON</span>

          <h1 className="hero-title">
            <span>SPEND CRYPTO</span>
            <span>LIKE FIAT.</span>
          </h1>

          <p className="hero-subtitle">
            Spend your crypto anywhere with our stablecoin backed virtual cards.
          </p>

          <div className="hero-actions">
            <PillButton href="#download" variant="glass">
              Get Started
            </PillButton>
            <PillButton href="#download" variant="glass">
              Get App Now
            </PillButton>
          </div>
        </Reveal>

        <Reveal className="hero-visual" delay={100}>
          <img
            className="hero-image"
            src={asset('images/hero_image.png')}
            width={3494}
            height={1800}
            alt="Two PISA virtual cards"
          />
        </Reveal>
      </div>
    </section>
  );
}
