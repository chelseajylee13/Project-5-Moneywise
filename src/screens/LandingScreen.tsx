import { Link } from "react-router-dom";

import { useAssessment } from "../app/AssessmentContext";
import { routePaths } from "../app/routePaths";
import personalityCommunity from "../assets/landing/moneywise-personality-community.png";

export function LandingScreen() {
  const { result } = useAssessment();
  return (
    <section className="hero" aria-labelledby="landing-title">
      <div className="hero-copy">
        <p className="eyebrow">GET TO KNOW YOUR MONEY SELF</p>
        <h1 id="landing-title">What’s your money personality?</h1>
        <p className="lede">
          <span className="hero-description-line">Take 20 everyday money scenarios, discover your financial personality,</span>{" "}
          <span className="hero-description-line">and learn how to make money decisions that work for you.</span>
        </p>
        <Link className="button-link" to={result ? routePaths.results : routePaths.assessment}>Discover My Type</Link>
      </div>
      <div className="hero-image-window">
        <img
          className="hero-image"
          src={personalityCommunity}
          alt="Moneywise personality characters learning and exploring money together outdoors."
        />
      </div>
      <div className="hero-footer">
        <Link className="text-link" to={routePaths.academy}>Browse the Academy</Link>
        <p className="fine-print">
          Moneywise is an original educational self-reflection tool—not a scientific personality
          test or personalized financial advice. No job or financial experience is required.
        </p>
      </div>
    </section>
  );
}
