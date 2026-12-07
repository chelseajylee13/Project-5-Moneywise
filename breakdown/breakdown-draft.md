<!-- Final writing draft for review. Replace bracketed notes, confirm every claim and caption, then inspect every exported page. Aim for 6–8 pages with images. -->

<img src="../src/assets/branding/moneywise-logo.png" alt="Moneywise compass-and-sprout logo" width="130" />

# Moneywise

**Chelsea Lee**  
AET 330T AI Explorations, Fall 2026  
December 7, 2026

Try it: **https://chelseajylee13.github.io/Project-5-Moneywise/**  
Repository: **https://github.com/chelseajylee13/Project-5-Moneywise** (`main`)

![Moneywise personality characters gathered outdoors](../src/assets/landing/moneywise-personality-community.png)

*The group illustration introduces the range of Moneywise personalities. [Confirm how this image was created and approve the caption.]*

## Overview

I created Moneywise for young adults ages 18–25 who are starting to make more of their own money decisions. I wanted the first step to feel inviting, so the app begins with a 20-question assessment that leads to one of 16 financial personality profiles. From there, users can explore suggested lessons or browse all six Academy lessons. The profiles are prompts for reflection, not diagnoses or predictions, and the lessons offer general education rather than personal financial advice.

## Goals

My goal was to help people notice how they approach money and then give them a practical place to keep learning. I did not want the experience to assume that everyone has a job, savings, or workplace benefits. I wanted the results to feel personal while being honest about what the assessment can and cannot say. Every Academy lesson is open to everyone, regardless of their result.

The first approved version proposed 16 questions and a smaller Academy. As I developed the app, I expanded the assessment to 20 questions and the Academy to six lessons so the journey could go further than a personality label. I kept the underlying approach explainable: the same answers produce the same result, recommendations follow documented rules, and lesson activities use fictional examples.

## Starting point and tech stack

I built Moneywise as a new application from the course repository template. React and TypeScript organize its screens and interactions, Vite packages it as a static website, and hash-based routes let people open individual lessons on static hosting. I kept the questions, profiles, and lesson copy separate from the rules that score answers or calculate fictional examples. That separation made the behavior easier to explain and test. CSS shapes the responsive layout, while Vitest and Testing Library check the main flows.

AI helped me create the project, but the finished app does not generate financial advice with AI at runtime.

### AI Tools and Creative Process

**ChatGPT — Ideation, Content Development, and Visual Design**

I used ChatGPT to brainstorm ideas, develop project requirements, refine educational content, and write detailed prompts for development. I also used ChatGPT's image generation capabilities to create the Moneywise logo, personality characters, and Academy illustrations. I reviewed and refined the generated visuals to maintain a consistent style throughout the application.

**OpenAI Codex — Application Development and Testing**

I used Codex to implement Moneywise using React, TypeScript, and Vite. I directed Codex through specific requirements, reviewed the resulting application, and provided feedback for improvements. Codex also helped with debugging, testing, organizing the code, and implementing new interactions.

Throughout the process, I made the creative and design decisions, while using AI tools to help turn those ideas into a functioning interactive application.

## Design

I chose Buttercream and Deep Forest green to make the app feel calm, grounded, and welcoming. Sage and soft-gold accents add warmth without turning the lessons into a game. Red Hat Display gives the headings a clear voice, while Inter keeps longer explanations comfortable to read. Rounded cards and subtle motion support the content; they are not meant to compete with it.

I gave each of the 16 personalities a distinct 3D character so a result could feel memorable, while keeping the written explanation grounded in the user's answers. The six lesson illustrations make each topic easier to recognize before reading. The compass-and-sprout logo connects the navigation and Academy, and the wide group artwork welcomes people on the landing page. Users can move from **landing → assessment → Results → learning path → Academy**, or open the Academy directly. [Add and caption a Results screenshot and an Academy lesson screenshot after final browser review.]

## How the system works

Behind the visual experience, a small set of rules connects answers to learning. The app checks the 20 responses, calculates four dimension totals, and uses those totals to choose a profile and suggest lessons. The diagram shows that flow and where the two kinds of saved progress live.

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

Each dimension has five questions. A negative total selects its first tendency, a positive total selects its second, and an exact tie uses a designated question to choose the code letter; the Results screen still describes that score as balanced. The browser saves validated answers and lesson completion separately, then recalculates the result from the answers when needed. Calculator inputs are temporary. The share feature creates a 1080 × 1350 image in the browser using the profile and character, without adding answers or scores.

## Process and key decisions

1. **Connect discovery to learning.** I considered building only an assessment or only a set of lessons. Combining them gave people a personal starting point and something useful to do after seeing a result. I kept the first working milestone small, with one complete lesson.
2. **Expand the assessment carefully.** The assessment grew from 16 to 20 questions so each of the four dimensions had five. I kept scoring rules and tie-breaking explicit, allowing the Results screen to explain a code without suggesting that a balanced score is a strong preference.
3. **Give the profiles identities.** I developed 16 named personalities and paired each code with its own 3D character. The characters make the profiles easier to remember, while the strengths, blind spots, and growth ideas keep the result useful rather than decorative.
4. **Explain Results more clearly.** Feedback showed that the four letters and dimensions needed more explanation. I refined the assessment wording and Results presentation, while keeping the scoring rules separate from the visual design.
5. **Make lessons active.** I expanded the Academy to six lessons under one Understand → See an Example → Interact → Reflect structure. Flashcards, guided slides, and fictional calculators give users ways to test an idea as they learn. Saved completion stays separate from assessment answers, and every lesson remains available without taking the assessment.

### Peer Feedback and Final Iterations

One of the most valuable parts of this project was receiving feedback from others who experienced Moneywise for the first time. Since I had been working on the app for several weeks, it helped me recognize areas that might not be immediately clear to new users.

One suggestion was to make the personality result more memorable by giving users a character card they could keep or share. I developed this idea into a personalized result card with a sharing feature, allowing users to download an image of their financial personality.

I also received feedback that some assessment questions needed clearer wording and that the Results screen didn't fully explain what each letter in the personality code represented. In response, I refined the questions and redesigned parts of the Results screen to better explain the four financial dimensions and how they connect to each user's personality.

Another important suggestion was to make the Academy lessons more interactive. Instead of relying mainly on written explanations, I introduced flashcards, guided learning slides, and interactive activities to encourage users to engage with the material.

These changes helped me realize that creating an interactive experience isn't just about adding more features. It's also about making sure users can easily understand what they're doing, why it matters, and what they can learn from it.

## Testing and results

On December 6, the full local suite passed **280 tests across 27 files**. TypeScript validation and the production build also passed. These checks cover the 20-question assessment, all 16 profiles, scoring ties, saved progress, recommendations, lesson activities, and share-image fallbacks. The build includes the logo, landing artwork, 16 character images, and six lesson illustrations.

The feedback and changes I described above are part of my design process; I have not measured whether they improved learning outcomes. The latest downloaded share image, mobile layouts, and screen-reader experience still need final hands-on checks. On December 7, I published Moneywise through GitHub Pages and confirmed the public page and its linked JavaScript and CSS assets returned successfully. [Add actual final browser and device results here after checking them.]

Moneywise now offers a public path from self-reflection to practical lessons without requiring an account. I still need to confirm the finished experience in a browser before presenting it as a final result.

## Reflection

One of the biggest things I learned from this project is that AI can help me build something much more complex than I originally expected, but it still requires clear direction and critical thinking. When I started Moneywise, my main goal was to create a simple financial personality assessment. As I continued developing the project, I realized that discovering a personality type would be more meaningful if users could also learn how to make better financial decisions.

Throughout the five weeks, I spent a lot of time refining the user experience, especially how information was presented and how users interacted with it. I wanted Moneywise to feel approachable rather than overwhelming, which influenced everything from the character designs and visual branding to the interactive lessons and personalized results.

Working with AI agents also taught me the importance of being specific about what I wanted. Sometimes the initial output worked technically but didn't fully match my creative vision. I had to review the results, identify what felt off, and communicate adjustments more clearly. I learned that using AI effectively isn't just about generating something quickly, but knowing how to evaluate and improve what it produces.

If I were to approach this project again, I would establish the visual design system and component structure earlier to reduce repeated revisions. Moving forward, I would like to test Moneywise with more users and learn whether its interactive approach actually makes financial concepts easier to understand.

## Credits and sources

- **Creative direction and decisions:** I chose the concept, audience, scope, writing direction, visual identity, and final design changes. The approved pitch and project decisions are recorded in `pitch.md`, `research.md`, `spec.md`, `plan.md`, and Agent transcripts.
- **AI support:** I used ChatGPT for ideation, writing support, prompts, and image generation. I directed Codex's application development, debugging, and testing, and reviewed the results.
- **Artwork:** I used ChatGPT image generation for the compass-and-sprout logo, 16 personality characters, and six Academy lesson illustrations, then refined them for a consistent style. [Confirm how the landing group illustration was made, its source terms, and any required AI-art disclosure.] The geometric SVG logo in the repository records an earlier Phase 1 direction.
- **Fonts:** Inter by the Inter Project Authors and Red Hat Display by the Red Hat Project Authors, distributed through `@fontsource-variable/*`; installed license files identify SIL Open Font License 1.1.
- **Code tools:** React, React DOM, React Router DOM, Vite, Vitest, jsdom, and Testing Library are recorded as MIT in installed package metadata; TypeScript is recorded as Apache-2.0 in the project research. [Confirm final package versions against `package-lock.json` before publication.]
- **Financial education references:** the linked IRS, CFPB, FDIC, SEC Investor.gov, OECD/INFE, and financial-behavior research entries in `research.md` informed the educational framing. Moneywise paraphrases concepts and uses fictional examples and its own calculators. [Recheck time-sensitive sources and final citations before publication.]

---

### PDF preparation notes — remove from the final document

Capture and place these screenshots in `breakdown/` with descriptive filenames and captions: (1) landing at desktop width; (2) an assessment question with progress and choices; (3) Results showing a character and insight cards; (4) Academy catalog with progress and first lesson row; (5) one lesson showing illustration plus a live calculator or guided activity; (6) the **downloaded** share PNG opened separately. Use the real final build and record viewport/browser. Replace every bracketed note, confirm that the public URL works, export `breakdown/breakdown.pdf` using your preferred Markdown/PDF tool or a document editor, then inspect every rendered page for clipping, legibility, captions, source credits, and an approximately 4–8 page length. No PDF converter was found locally during this preparation pass.
