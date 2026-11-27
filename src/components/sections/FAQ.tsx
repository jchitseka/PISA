import { useState } from 'react';
import { faqs } from '../../data/site';
import { Reveal } from '../ui/Reveal';

export function FAQ() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="faq-section" id="faq">
      <div className="container faq-grid">
        <Reveal className="faq-intro">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">FAQ.</h2>
          <p className="section-subtitle">
            Quick answers about getting your card, where it works, and how you pay.
          </p>
        </Reveal>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = active === index;
            return (
              <Reveal key={faq.question} delay={index * 60}>
                <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setActive(isOpen ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-item__toggle" aria-hidden="true" />
                  </button>
                  <div className="faq-item__answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
