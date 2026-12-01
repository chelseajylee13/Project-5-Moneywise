import type { PersonalityCode } from "../../domain/assessment/types";

import sapc from "../../personalities/1. SAPC — The Architect.png";
import sapo from "../../personalities/2. SAPO — The Strategist.png";
import safc from "../../personalities/3. SAFC — The Calibrator.png";
import safo from "../../personalities/4. SAFO — The Optimizer.png";
import sipc from "../../personalities/5. SIPC — The Steward.png";
import sipo from "../../personalities/6. SIPO — The Wayfinder.png";
import sifc from "../../personalities/7. SIFC — The Anchor.png";
import sifo from "../../personalities/8. SIFO — The Scout.png";
import eapc from "../../personalities/9. EAPC — The Curator.png";
import eapo from "../../personalities/10. EAPO — The Producer.png";
import eafc from "../../personalities/11. EAFC — The Editor.png";
import eafo from "../../personalities/12. EAFO — The Experimenter.png";
import eipc from "../../personalities/13. EIPC — The Grounded Dreamer.png";
import eipo from "../../personalities/14. EIPO — The Trailblazer.png";
import eifc from "../../personalities/15. EIFC — The Navigator.png";
import eifo from "../../personalities/16. EIFO — The Catalyst.png";

export const personalityImages = {
  SAPC: sapc,
  SAPO: sapo,
  SAFC: safc,
  SAFO: safo,
  SIPC: sipc,
  SIPO: sipo,
  SIFC: sifc,
  SIFO: sifo,
  EAPC: eapc,
  EAPO: eapo,
  EAFC: eafc,
  EAFO: eafo,
  EIPC: eipc,
  EIPO: eipo,
  EIFC: eifc,
  EIFO: eifo,
} as const satisfies Readonly<Record<PersonalityCode, string>>;
