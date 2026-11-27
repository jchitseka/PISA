import { PillButton } from '../ui/PillButton';
import { Reveal } from '../ui/Reveal';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <span className="eyebrow eyebrow--lime">Airtel Money & Mpamba Accepted</span>

          <h1 className="hero-title">SPEND CRYPTO LIKE FIAT.</h1>

          <p className="hero-subtitle">
            Spend your crypto anywhere with our stablecoin backed virtual cards.
          </p>

          <PillButton href="#download" variant="dark" showIcon={false}>
            Get the App
          </PillButton>
        </Reveal>

        <Reveal className="hero-visual" delay={100}>
          <div className="hero-visual__panel">
            <div className="hero-visual__window">
              <img
                src={asset('images/hero_image.png')}
                width={3494}
                height={1800}
                alt="Two PISA virtual cards"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
