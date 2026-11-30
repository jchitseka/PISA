import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { CardSection } from './components/sections/CardSection';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/layout/Footer';

export default function App() {
  return (
    <>
      <div className="hero-frame">
        <div className="hero-stage">
          <Header />
          <Hero />
        </div>
      </div>
      <main>
        <CardSection />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
