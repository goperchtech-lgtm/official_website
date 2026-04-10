import { lazy, Suspense } from "react";
import { MorphingTitle } from "./components/MorphingTitle";

const CircuitBackground = lazy(() =>
  import("./components/CircuitBackground").then((m) => ({
    default: m.CircuitBackground,
  }))
);

const TAGLINE = "Elevate intelligence";

export default function App() {
  return (
    <div className="app">
      <Suspense fallback={null}>
        <CircuitBackground />
      </Suspense>

      <header className="top-bar">
        <img
          src="/goperch-logo.png"
          alt="Goperch"
          className="top-bar__logo"
          width={52}
          height={52}
        />
        <span className="top-bar__name">Goperch</span>
      </header>

      <main className="main">
        <div className="hero">
          <MorphingTitle />
          <p className="tagline tagline--hero">{TAGLINE}</p>
        </div>

        <section className="about panel">
          <h2>Semiconductor fabrication</h2>
          <p>
            We partner with innovators who need reliable, advanced process
            capability—from prototype runs to scaled production—delivered with
            the rigor you expect from a dedicated fab partner.
          </p>
        </section>

        <section className="leadership panel">
          <h2>Leadership</h2>
          <ul className="leadership__list">
            <li>
              <span className="leadership__name">Kyle Windemuller</span>
              <span className="leadership__role">President &amp; CEO</span>
            </li>
            <li>
              <span className="leadership__name">Ryan Bantu</span>
              <span className="leadership__role">Chief Technology Officer</span>
            </li>
          </ul>
        </section>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Goperch</span>
        </footer>
      </main>
    </div>
  );
}
