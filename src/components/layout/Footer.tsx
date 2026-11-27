import { navLinks } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import {
  AppleIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from '../ui/Icons';

const socials = [
  { label: 'X', icon: TwitterIcon },
  { label: 'LinkedIn', icon: LinkedinIcon },
  { label: 'Instagram', icon: InstagramIcon },
  { label: 'Facebook', icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="site-footer" id="download">
      <div className="footer-cta-wrap">
        <Reveal className="footer-cta">
          <h2 className="footer-cta__title">Crypto belongs in real life.</h2>
          <a className="pill-button pill-button--dark" href="#top">
            <span className="pill-button__label">Get App Now</span>
          </a>
        </Reveal>
      </div>

      <div className="container footer-grid">
        <Reveal className="footer-main">
          <a className="brand footer-brand" href="#top">
            PISA
          </a>
          <ul className="social-list">
            {socials.map(({ label, icon: Icon }) => (
              <li key={label}>
                <a href="#top" aria-label={label}>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="footer-links" delay={80}>
          <p className="footer-links__title">Download app</p>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="footer-app" delay={120}>
          <a className="app-store" href="#top" aria-label="Download on the Apple Store">
            <AppleIcon className="app-store__icon" />
            <span className="app-store__text">
              <span className="app-store__small">Download on the</span>
              <span className="app-store__large">Apple Store</span>
            </span>
          </a>
        </Reveal>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 PISA. Fintech platform, not a bank. Services provided through licensed partners.</p>
        <a href="#top">Powered by magengrim</a>
      </div>
    </footer>
  );
}
