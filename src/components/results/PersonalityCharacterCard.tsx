import moneywiseLogo from "../../assets/branding/moneywise-logo.png";
import type { PersonalityCode, PersonalityRecord } from "../../domain/assessment/types";
import { personalityImages } from "./personalityImages";

interface PersonalityCharacterCardProps {
  readonly code: PersonalityCode;
  readonly personality: PersonalityRecord;
  readonly reveal?: boolean;
}

export function PersonalityCharacterCard({ code, personality, reveal = false }: PersonalityCharacterCardProps) {
  return (
    <div className={`character-card-scene${reveal ? " character-card-reveal" : ""}`}>
      <div className="character-card-rotator">
        {reveal ? (
          <div className="character-card-back" aria-hidden="true">
            <img src={moneywiseLogo} alt="" />
          </div>
        ) : null}
        <figure className="result-character">
          <p className="personality-code" aria-label={`Personality code ${code}`}>{code}</p>
          <img
            src={personalityImages[code]}
            alt={`3D illustration of ${personality.name}, Moneywise personality ${code}.`}
            decoding="async"
            fetchPriority="high"
          />
          <figcaption>{personality.name}</figcaption>
        </figure>
      </div>
    </div>
  );
}
