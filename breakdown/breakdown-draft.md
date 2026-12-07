<!-- DEVELOPER REVIEW REQUIRED. This is an Agent-prepared draft, not the approved PDF. Replace bracketed notes, confirm every claim and caption, then inspect every exported page. Aim for 4–8 pages with images. -->

<img src="../src/assets/branding/moneywise-logo.png" alt="Moneywise compass-and-sprout logo" width="130" />

# Moneywise

**[DEVELOPER: your name]**  
AET 330T AI Explorations, Fall 2026  
December 7, 2026

Try it: **[DEVELOPER: insert the verified public URL or approved in-person location]**  
Repository: **[DEVELOPER: confirm the GitHub repository URL and final branch]**

![Moneywise personality characters gathered outdoors](../src/assets/landing/moneywise-personality-community.png)

*The Developer-supplied group illustration introduces Moneywise's range of personality characters. [DEVELOPER: confirm artwork provenance and final caption.]*

## Overview

Moneywise is an interactive financial education app for young adults ages 18–25, especially people beginning to make independent money decisions. A 20-question self-reflection assessment describes response patterns across four money preference dimensions and leads to one of 16 named profiles. Users can then explore suggested lessons or browse the full six-lesson Academy. The experience is educational: its types are not diagnoses or predictions, and its examples are not personalized financial advice.

## Goals

The experience goal was to make everyday money topics approachable without assuming that someone already has a job, income, savings, or workplace benefits. A result should start a useful conversation about choices, then lead naturally to practical learning. The technical goal was a small, explainable static app: deterministic scoring, transparent recommendations, testable calculators, and browser-local progress, with no account or server holding financial data.

The approved pitch began with a 16-question assessment and a smaller Academy. The project later grew to 20 questions and six available lessons. Those expansions followed separate Developer decisions and did not change the original boundary that every lesson stays open to everyone. **[DEVELOPER: revise these goals in your own voice and note which mattered most to you.]**

## Starting point and tech stack

This was a new Project 5 application built from the course repository template. The app uses React and TypeScript for screen components and state, Vite for the static build, React Router's hash routing for navigable screens on static hosting, and CSS for the responsive visual system. Assessment questions, profiles, lessons, and source links live in structured content files. Scoring, lesson recommendations, and fictional financial calculations live in pure TypeScript modules so they can be tested without a browser. Vitest and Testing Library cover the core journey and interactions.

The app does not generate financial advice with AI at runtime. The Developer's account of the AI-assisted process follows.

### AI Tools and Creative Process

**ChatGPT — Ideation, Content Development, and Visual Design**

I used ChatGPT to brainstorm ideas, develop project requirements, refine educational content, and write detailed prompts for development. I also used ChatGPT's image generation capabilities to create the Moneywise logo, personality characters, and Academy illustrations. I reviewed and refined the generated visuals to maintain a consistent style throughout the application.

**OpenAI Codex — Application Development and Testing**

I used Codex to implement Moneywise using React, TypeScript, and Vite. I directed Codex through specific requirements, reviewed the resulting application, and provided feedback for improvements. Codex also helped with debugging, testing, organizing the code, and implementing new interactions.

Throughout the process, I made the creative and design decisions, while using AI tools to help turn those ideas into a functioning interactive application.

## Design

The final visual direction uses a Buttercream background, Deep Forest green controls, sage and soft-gold accents, Red Hat Display headings, and Inter supporting text. Rounded cards, restrained motion, and generous but controlled spacing keep the assessment and lessons readable. The current compass-and-sprout logo appears in navigation and Academy; a wide group illustration introduces the landing page. Each profile has its own Developer-supplied character PNG, and each lesson has a matching illustration.

The central interaction moves from **landing → assessment → Results → suggested learning path → Academy**, while Academy is also available directly. Results show one personalized profile, strengths, blind spots, ways to stretch, and four dimension explanations. The share card uses the same profile and character in a portrait PNG. Responsive CSS adapts the main layouts for small screens, and controls include visible keyboard focus and reduced-motion rules. **[DEVELOPER: add a screenshot of Results and one Academy lesson; confirm the final design judgment after direct browser review.]**

## How the system works

```text
20 typed question records ──► validated answers ──► pure scoring function
                                                        │
                       four dimension totals + anchor tie rules
                                                        │
                                      four-letter code + 1 of 16 profiles
                                                        │
                                     Results ──► recommendation rules
                                                        │
                                     six open Academy lesson routes
                                                        │
                             fictional inputs ──► pure lesson calculators

browser localStorage: versioned answers + separate completed lesson IDs
```

Each of the four dimensions has five questions. Negative totals select the first pole, positive totals the second, and an exact zero uses a designated anchor response to produce the code letter. The Results display still calls a zero balanced. Assessment answers are validated before use and saved in this browser; the result is recomputed from them rather than stored separately. Academy completion saves only lesson IDs in a separate record. Calculator inputs stay on screen and are not saved. Sharing renders a 1080 × 1350 image locally from the current profile; it excludes answers and scores. This structure avoids a backend and keeps educational rules out of screen components.

## Process and key decisions

1. **Choose a combined experience.** The initial ideation compared an assessment alone, an Academy alone, and a personality-guided Academy. The Developer chose the combined approach for a distinctive entry point connected to practical learning, while limiting the first milestone to one functional lesson.
2. **Make the result explainable.** Four score dimensions and explicit anchor tie rules replaced an earlier nearest-prototype idea. Structured question data and a pure scorer made the 16 outcomes reproducible and allowed Results to show how the answer pattern produced a code.
3. **Expand without a second lesson system.** Later milestones added Retirement Accounts and Compound Growth, then Saving Money, Money Goals, and Credit Cards. All six retain one Understand → See an Example → Interact → Reflect frame, while their activities and calculations remain lesson-specific.
4. **Keep saved state small.** Versioned local answer storage made returning results possible. A separate Academy record tracks explicit lesson completion; calculator inputs and share images are not stored by Moneywise. This preserved a clear privacy boundary and avoided an account system.
5. **Respond to Developer corrections.** In Phase 5, the Developer directed that SAPC and SAFO names match their character PNGs: The Architect and The Optimizer. The profile codes, descriptions, scoring, and character mappings stayed the same. **[DEVELOPER: confirm this is the Agent redirection you want to feature, or replace it with another documented correction.]**

### Peer Feedback and Final Iterations

One of the most valuable parts of this project was receiving feedback from others who experienced Moneywise for the first time. Since I had been working on the app for several weeks, it helped me recognize areas that might not be immediately clear to new users.

One suggestion was to make the personality result more memorable by giving users a character card they could keep or share. I developed this idea into a personalized result card with a sharing feature, allowing users to download an image of their financial personality.

I also received feedback that some assessment questions needed clearer wording and that the Results screen didn't fully explain what each letter in the personality code represented. In response, I refined the questions and redesigned parts of the Results screen to better explain the four financial dimensions and how they connect to each user's personality.

Another important suggestion was to make the Academy lessons more interactive. Instead of relying mainly on written explanations, I introduced flashcards, guided learning slides, and interactive activities to encourage users to engage with the material.

These changes helped me realize that creating an interactive experience isn't just about adding more features. It's also about making sure users can easily understand what they're doing, why it matters, and what they can learn from it.

## Testing and results

On December 6, the full local suite passed **280 tests across 27 files**. TypeScript validation and the production Vite build also passed. Tests exercise the assessment's 20-question contract and all 16 codes, scoring and tie cases, route and saved-state behavior, recommendations, Academy activities and completion, and share-image mappings and fallbacks. The build emits the logo, landing art, 16 characters, and six lesson illustrations.

The Developer's account of peer feedback and resulting changes appears above. This evidence does not replace a final interactive browser pass. The latest share PNG has not been visually inspected, public hosting is not verified, and this preparation record contains no completed screen-reader test. **[DEVELOPER: add the final browser/device check results and any issue still open. Do not describe unperformed tests as passed.]**

The app meets the core technical goal locally: a complete assessment-to-learning journey without a backend. Public availability, final visual review, and the submission artifact are the remaining delivery gates at this draft stage.

## Reflection

One of the biggest things I learned from this project is that AI can help me build something much more complex than I originally expected, but it still requires clear direction and critical thinking. When I started Moneywise, my main goal was to create a simple financial personality assessment. As I continued developing the project, I realized that discovering a personality type would be more meaningful if users could also learn how to make better financial decisions.

Throughout the five weeks, I spent a lot of time refining the user experience, especially how information was presented and how users interacted with it. I wanted Moneywise to feel approachable rather than overwhelming, which influenced everything from the character designs and visual branding to the interactive lessons and personalized results.

Working with AI agents also taught me the importance of being specific about what I wanted. Sometimes the initial output worked technically but didn't fully match my creative vision. I had to review the results, identify what felt off, and communicate adjustments more clearly. I learned that using AI effectively isn't just about generating something quickly, but knowing how to evaluate and improve what it produces.

If I were to approach this project again, I would establish the visual design system and component structure earlier to reduce repeated revisions. Moving forward, I would like to test Moneywise with more users and learn whether its interactive approach actually makes financial concepts easier to understand.

## Credits and sources

- **Original project direction and decisions:** the Developer. The approved Phase 1 pitch and later decisions are recorded in `pitch.md`, `research.md`, `spec.md`, `plan.md`, and Agent transcripts.
- **AI-assisted implementation and writing:** ChatGPT supported ideation, requirements, educational copy refinement, and development prompts. OpenAI Codex supported React/TypeScript/Vite implementation, debugging, testing, and code organization. The Developer directed and reviewed both tools' output.
- **Current creative assets:** The Developer used ChatGPT image generation to create the compass-and-sprout logo, 16 personality characters, and six Academy lesson illustrations, then reviewed and refined their style. The landing group illustration is Developer-supplied; **[DEVELOPER: confirm its creation method and any source/credit terms.]** The earlier geometric SVG logo is a historical Phase 1 asset. **[DEVELOPER: confirm final usage permissions and any required AI-art disclosure.]**
- **Fonts:** Inter by the Inter Project Authors and Red Hat Display by the Red Hat Project Authors, distributed through `@fontsource-variable/*`; installed license files identify SIL Open Font License 1.1.
- **Code tools:** React, React DOM, React Router DOM, Vite, Vitest, jsdom, and Testing Library are recorded as MIT in installed package metadata; TypeScript is recorded as Apache-2.0 in the project research. Verify final package versions against `package-lock.json` before publication.
- **Financial education references:** the linked IRS, CFPB, FDIC, SEC Investor.gov, OECD/INFE, and financial-behavior research entries in `research.md` support the educational framing. Moneywise paraphrases concepts and uses its own fictional examples and calculators. **[DEVELOPER: recheck time-sensitive sources and final citations before publication.]**

---

### PDF preparation notes — remove from the final document

Capture and place these screenshots in `breakdown/` with descriptive filenames and captions: (1) landing at desktop width; (2) an assessment question with progress and choices; (3) Results showing a character and insight cards; (4) Academy catalog with progress and first lesson row; (5) one lesson showing illustration plus a live calculator or guided activity; (6) the **downloaded** share PNG opened separately. Use the real final build and record viewport/browser. Replace every bracketed note, confirm that the public URL works, export `breakdown/breakdown.pdf` using your preferred Markdown/PDF tool or a document editor, then inspect every rendered page for clipping, legibility, captions, source credits, and an approximately 4–8 page length. No PDF converter was found locally during this preparation pass.
