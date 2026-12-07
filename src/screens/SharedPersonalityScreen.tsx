import { Link, useParams } from "react-router-dom";

import { routePaths } from "../app/routePaths";
import { PersonalityCharacterCard } from "../components/results/PersonalityCharacterCard";
import { isPersonalityCode, personalityRecords } from "../content/assessment/personalities";

export function SharedPersonalityScreen() {
  const { personalityCode } = useParams();

  if (!personalityCode || !isPersonalityCode(personalityCode)) {
    return (
      <section className="shared-profile shared-profile-invalid">
        <p className="eyebrow">Shared Moneywise profile</p>
        <h1>That personality link is not available.</h1>
        <p>Check the link or explore Moneywise to discover your own money personality.</p>
        <Link className="button-link" to={routePaths.home}>Return to Moneywise</Link>
      </section>
    );
  }

  const personality = personalityRecords[personalityCode];
  return (
    <section className="shared-profile" aria-labelledby="shared-profile-title">
      <div className="shared-profile-copy">
        <p className="eyebrow">Shared Moneywise personality · {personality.family.name}</p>
        <h1 id="shared-profile-title">{personality.name}</h1>
        <p className="lede">{personality.description}</p>
        <p className="shared-profile-boundary">
          Someone shared this personality profile with you. It is not your own assessment result.
        </p>
        <Link className="button-link" to={routePaths.home}>Discover Your Money Personality</Link>
      </div>
      <PersonalityCharacterCard code={personalityCode} personality={personality} />
    </section>
  );
}
