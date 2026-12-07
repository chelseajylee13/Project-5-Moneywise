import type {
  PersonalityCode,
  PersonalityFamily,
  PersonalityFamilyCode,
  PersonalityRecord,
} from "../../domain/assessment/types";
import { personalityInsights } from "./personalityInsights";

export const personalityFamilies: Readonly<Record<PersonalityFamilyCode, PersonalityFamily>> = {
  SA: {
    code: "SA",
    name: "Measured Builders",
    description:
      "Security-focused and analytical. This family tends to protect stability through evidence, comparison, and deliberate trade-offs.",
  },
  SI: {
    code: "SI",
    name: "Steady Guides",
    description:
      "Security-focused and intuitive. This family tends to protect stability through values, lived experience, and awareness of what feels sustainable.",
  },
  EA: {
    code: "EA",
    name: "Intentional Explorers",
    description:
      "Experience-focused and analytical. This family tends to pursue meaningful possibilities through research, design, and explicit trade-offs.",
  },
  EI: {
    code: "EI",
    name: "Responsive Pioneers",
    description:
      "Experience-focused and intuitive. This family tends to value possibility, personal meaning, and responsiveness to the moment.",
  },
};

export const personalityRecords: Readonly<Record<PersonalityCode, PersonalityRecord>> = {
  SAPC: {
    code: "SAPC",
    name: "The Architect",
    family: personalityFamilies.SA,
    description: "Builds orderly financial foundations and prefers well-tested plans.",
    ...personalityInsights.SAPC,
  },
  SAPO: {
    code: "SAPO",
    name: "The Strategist",
    family: personalityFamilies.SA,
    description:
      "Uses structure and research to pursue promising new options without losing sight of security.",
    ...personalityInsights.SAPO,
  },
  SAFC: {
    code: "SAFC",
    name: "The Calibrator",
    family: personalityFamilies.SA,
    description: "Protects stability while adjusting plans as new facts appear.",
    ...personalityInsights.SAFC,
  },
  SAFO: {
    code: "SAFO",
    name: "The Optimizer",
    family: personalityFamilies.SA,
    description: "Looks for flexible, evidence-based ways to improve financial outcomes.",
    ...personalityInsights.SAFO,
  },
  SIPC: {
    code: "SIPC",
    name: "The Steward",
    family: personalityFamilies.SI,
    description: "Follows a steady plan and treats money as something to protect with care.",
    ...personalityInsights.SIPC,
  },
  SIPO: {
    code: "SIPO",
    name: "The Wayfinder",
    family: personalityFamilies.SI,
    description: "Uses a clear plan and personal judgment to explore opportunities selectively.",
    ...personalityInsights.SIPO,
  },
  SIFC: {
    code: "SIFC",
    name: "The Anchor",
    family: personalityFamilies.SI,
    description: "Maintains a sense of security while adapting gently to changing circumstances.",
    ...personalityInsights.SIFC,
  },
  SIFO: {
    code: "SIFO",
    name: "The Scout",
    family: personalityFamilies.SI,
    description: "Protects a secure base while using instinct to investigate new possibilities.",
    ...personalityInsights.SIFO,
  },
  EAPC: {
    code: "EAPC",
    name: "The Curator",
    family: personalityFamilies.EA,
    description: "Plans valued experiences carefully and selects opportunities with evidence.",
    ...personalityInsights.EAPC,
  },
  EAPO: {
    code: "EAPO",
    name: "The Producer",
    family: personalityFamilies.EA,
    description: "Turns ambitious possibilities into researched plans and concrete next steps.",
    ...personalityInsights.EAPO,
  },
  EAFC: {
    code: "EAFC",
    name: "The Editor",
    family: personalityFamilies.EA,
    description:
      "Revises choices as circumstances change while keeping attention on what matters most.",
    ...personalityInsights.EAFC,
  },
  EAFO: {
    code: "EAFO",
    name: "The Experimenter",
    family: personalityFamilies.EA,
    description: "Learns by testing new options, observing results, and adjusting quickly.",
    ...personalityInsights.EAFO,
  },
  EIPC: {
    code: "EIPC",
    name: "The Grounded Dreamer",
    family: personalityFamilies.EI,
    description:
      "Makes plans for meaningful experiences while keeping exploration within chosen limits.",
    ...personalityInsights.EIPC,
  },
  EIPO: {
    code: "EIPO",
    name: "The Trailblazer",
    family: personalityFamilies.EI,
    description:
      "Commits to an exciting direction and is willing to explore beyond familiar choices.",
    ...personalityInsights.EIPO,
  },
  EIFC: {
    code: "EIFC",
    name: "The Navigator",
    family: personalityFamilies.EI,
    description: "Adapts by feel, values present experience, and avoids unnecessary uncertainty.",
    ...personalityInsights.EIFC,
  },
  EIFO: {
    code: "EIFO",
    name: "The Catalyst",
    family: personalityFamilies.EI,
    description: "Responds quickly to possibilities and brings energy to trying new approaches.",
    ...personalityInsights.EIFO,
  },
};

export const personalityCodes = [
  "SAPC",
  "SAPO",
  "SAFC",
  "SAFO",
  "SIPC",
  "SIPO",
  "SIFC",
  "SIFO",
  "EAPC",
  "EAPO",
  "EAFC",
  "EAFO",
  "EIPC",
  "EIPO",
  "EIFC",
  "EIFO",
] as const satisfies readonly PersonalityCode[];

export function isPersonalityCode(value: string): value is PersonalityCode {
  return Object.hasOwn(personalityRecords, value);
}

export function getPersonalityRecord(code: PersonalityCode): PersonalityRecord {
  return personalityRecords[code];
}
