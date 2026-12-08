# Learning playground — design intent

## Audience and purpose
A self-paced public learning resource about Agentic AI. Remove the personal three-day schedule, exam framing, timed mock sets and marks language. Preserve the original exam website separately. Existing local notes and chapter completion remain compatible.

## Emotional target
Curiosity: “I can play with this, and it makes sense.” Rich violet, sky blue, mango, lime and pink form topic-coded surfaces with dark ink and clear text. Long lessons retain quiet white reading panels. Brightness belongs to navigation, activities and feedback.

## Components to implement
1. A colourful capability playground, with raised selectable pills and changing illustrations.
2. An agent-loop ordering activity using click/keyboard selection, Undo and Reset; explanatory feedback after an attempt.
3. A tactile recall deck with explicit reveal and next/back controls, not hover-only flipping.
4. A persistent Pomodoro widget: 25-minute focus, 5-minute short break, 15-minute long break after four completed focus sessions; pause, reset, selectable mode and no automatic recording/audio/notifications. Persist deadline and remaining time across navigation/reload; next phase waits for Start.
5. Searchable glossary with aliases, topic filters, definitions, examples, shareable term routes and in-context definition dialogs. Definition text is educational, linked to course chapters.
6. A browsable topic shelf with colourful chapter surfaces and completion shown as chapters explored, not exam preparation.

## Guardrails
No fabricated activity, leaderboard, streak, account or sync. Motion communicates state; respect reduced motion. Interactions work by keyboard and touch. Use real focus states and text feedback. Archive former design outside the served directory. Record the real limits of visual verification and user research.

## Optional dictation
A small “Speak instead” disclosure beside saved writing fields. It shows language selection and browser-service disclosure before Start. Recognition appends final text to the existing answer, dispatches the same save event as typing, and stops when the field is removed or the page is hidden. Unsupported browsers retain typing. No audio is stored by this app; browser recognition may use a remote service.

## Recursive improvement workflow

Apply improvement to both the product and the process that evaluates it. This is a development workflow, not a claim that a model changes its own trained weights or that the static website autonomously rewrites itself.

1. Define a concrete learner outcome and a current weakness. Preserve full source access, existing writing, local-only scope and uncluttered reading.
2. Propose one bounded change with a reason it should help. State what would count as evidence against it.
3. Implement reversibly; compare with the archived version or component preview.
4. Check behaviour, content fidelity, accessibility and cognitive load. A passing DOM test does not establish good rendered composition or better learning.
5. Retain, revise or revert based on observed evidence. Record both evidence and unresolved limitations.
6. Review the evaluation method itself: what did it miss, which assumption failed, and what small change makes the next review more informative?

Stop a pass when its stated checks are satisfied or a meaningful external test is unavailable. Further changes need a concrete finding, new user feedback or a new requirement. Do not generate endless cosmetic revisions or add features to simulate progress.

Current evidence: functional checks cover 153 assertions. Browser-level visual and microphone verification is unavailable. The next external input is user feedback on the three component previews and first-time learner task completion. Novelty, animation and time spent on the site are not substitutes for clarity or demonstrated understanding.

## Navigation motion and copy reduction — 8 December 2026

User feedback: page/topic changes feel abrupt; small instructional text is cluttering the interface.

Use a 300ms overlapping fade with a restrained vertical rise between destinations. Sequential chapter changes and lesson stages use a 28px horizontal handoff; backwards movement reverses direction. Animate only the content region; masthead and focus timer stay steady. No loading curtain, forced delay, blur, scroll interception or decorative bounce. Native View Transitions enhance supported browsers, with an immediate DOM update plus a short entrance animation elsewhere. Reduced-motion preference produces immediate navigation. New navigation cancels older motion and only the latest requested view may commit.

Remove decorative eyebrow labels and repeated helper instructions from templates. Keep substantive learning explanations, exercise prompts, source attribution, field labels, live errors and essential microphone/storage information. Secondary retained text should be readable, generally at least 14px, and explanatory material belongs inside an optional disclosure when it is not needed for the current task.

## Question-led research and email digest

Use curiosity grounded in the actual content: a memorable question opens a short demonstration, explanation and optional source link. Keep visible information compact; no fabricated click-rate or retention claims. The learning-method page becomes a small interactive lab with retrieval, spacing and transfer experiments; its detailed bibliography remains available on demand. The reading room adds three question-led entry points into its existing sources.

Use icons for familiar utility controls, with accessible names, native tooltips and at least 44px targets. Keep written labels where the action is domain-specific or ambiguous.

The user chose email-only newsletter signup. Provide a local Weekly Signal preview and a configurable Buttondown embedded form, compatible with later static hosting. Until a real newsletter username is supplied, show an explicit preview state and disable subscription; never store addresses locally or claim delivery. The provider handles confirmation, subscriber management and unsubscribe after configuration. Weekly issue production/scheduling still requires a connected editorial/email workflow.

## Recall card gesture — 8 December 2026

Double-click with a mouse or double-tap the recall card on touch to turn it over. Use a 420ms perspective rotation with front/back faces sharing one grid cell, so the answer's intrinsic height sets a stable card footprint. Reduced motion changes faces immediately. Keep a small flip icon and Enter/Space support; an undiscoverable gesture must not be the only route to the answer. No extra visible instruction caption.

Ignore gestures originating on controls, scrolling, long presses, cancelled pointers and multi-touch. Keep pinch zoom and panning available. Suppress the browser's synthetic double-click following a recognized touch pair. The hidden face is inert and removed from the accessibility tree. Moving to another card creates a new front-facing card; ratings keep their existing persistence.

## Homepage clarity

The user could not identify the platform's subject or educational purpose from the opening slogan. Replace it with “Learn Agentic AI.” in the main heading, explain visual lessons and interactive experiments in one readable sentence, and lead with Start learning / Continue learning. Keep a secondary chapter-index link. The illustrative agent mechanism remains below this clear proposition. No extra mini-caption is introduced.

## Learning roadmap — 8 December 2026

Adapt the interaction concept from roadmap.sh: a connected topic path, selectable nodes, resources and progress. Use original content and styling derived from this guide's eleven existing chapters. No third-party roadmap text, illustrations or code is copied.

Four milestones: understand agents (1–3), reason and collaborate (4–6), build with frameworks/protocols (7–10), operate responsibly (11). The guided path advances in course order. Chapter completion uses existing `state.done` keys; no duplicate progress store. The first incomplete chapter is available, later incomplete chapters are locked within the guided path, and completed chapters remain revisitable even if an earlier completion is undone. Existing work and imported backups carry over. This is a suggested learning sequence, not a technical dependency graph or evidence of certified skill.

Each node shows title, one concrete learning outcome and state. Click it for its concepts and next action in a keyboard-accessible dialog. Keep resource access through the chapter library available for independent reference reading. A lesson footer shows what follows and links back to the roadmap; completion updates the next step immediately. Homepage Start learning opens the roadmap; the main navigation includes Roadmap without adding a large dashboard.

Desktop uses alternating connected chapter nodes and milestone markers. Mobile uses a single vertical track and full-width readable nodes. Colour plus text/icon identifies completed/current/locked states. Motion uses the existing reduced-motion-aware navigation layer; no autonomous scrolling, confetti or fabricated achievement score.

## Landing page and journey separation

Keep the existing Learn Agentic AI landing page, interactive mechanism, experiments and chapter preview as the default homepage. The roadmap is a separate destination entered through “Start your journey here” (or “Continue your journey” for returning readers) and the Your journey navigation link. Restore the chapter introduction's chapter-index action. Preview handoffs should open `#home`, not deep-link visitors directly into the roadmap.

## Curiosity finale — footer

Subject: a learning platform about thinking agents. Emotional target: delighted curiosity. Preserve the homepage and journey separation; alter only the shared footer. The signature element is an original tactile lime creature, headphones on, reading a book on an impossible coral loop. This connects the playful imagery to learning.

Use the existing plum/lilac/lime palette, oversized tightly set Manrope headline and italic serif emphasis, with a generous illustrated stage above orderly navigation. The footer is an illustrated end-paper to the guide, not another dashboard. Desktop: asymmetrical headline/art pairing. Mobile: stacked headline/art, followed by readable grouped navigation. Avoid tiny captions, card grids and an extra newsletter form. Keep every previous destination and storage status.

The artwork rises into view once as the footer enters the viewport. A small bounded scroll displacement/rotation of the artwork and separate star/orbit accents gives depth while scrolling. No automatic loops, scroll interception or content hidden by motion. Only decorative layers move; navigation remains stable. Reduced motion removes all decorative movement. Without animation APIs the whole footer remains visible. Back-to-top is a labelled native button with keyboard focus returned to main.

Original image created with the built-in image-generation tool; Pinterest's published collage direction and playful editorial illustrations informed the mood. No third-party artwork was copied or embedded. Asset and prompt documented in research/FOOTER.md.

## Approved site-wide art direction

User preference: the footer's funky original sculptural illustration defines the creative style across this entire public site. Future artwork should belong to this same family; it does not need to depict a character. This direction takes precedence over the earlier flat decorative symbols.

Visual grammar: softly rounded clay/vinyl forms, subtle tactile grain, studio-lit dimensional shading, asymmetric arrangements, playful impossible loops, floating books and stepping shapes. Existing lime, lilac, coral, sky and pink remain the palette with plum for text. Use transparent local images. Keep the footer creature as the signature; use abstract companion artwork elsewhere instead of repeating the mascot everywhere.

Apply a coherent illustration family at homepage discovery moments, journey/library headers, glossary, research, exercises, progress and other destination headings. Preserve the approved landing-page arrangement, its clear Learn Agentic AI heading and separate journey. Reading content, charts and controls remain precise and legible. Art is decorative, not a substitute for technical diagrams or textual status. One heading composition per destination; reserve generous quiet reading areas. No additional explanatory captions.

Use a shared asset registry and one heading-art helper so future content follows this system without duplicating page-specific code. Existing chapter glyphs and familiar utility icons remain functional identifiers. Reduced motion suppresses decorative entrance/hover movement.

## Wordmark revision

User prefers the clear name “Agentic AI Guide” and dislikes the previous asterisk icon plus small AI FIELD GUIDE caption. Retain that exact product name. Use a typographic signature: a tightly set Agentic name, a rounded dimensional AI tile integrated into the text, and a readable italic Guide tucked underneath. The lilac/lime tile uses the tactile language of the approved artwork. No separate stock-like symbol or tiny uppercase subtitle. Apply the same wordmark to masthead and footer; remove the redundant Field Guide suffix from browser titles.

Keep the home link's accessible name, visible keyboard focus, a comfortable target and compact mobile proportions. A restrained tilt settles on hover/focus and is suppressed for reduced motion. Name alternatives are brainstorming suggestions, not availability checks or product renames.

## Wordmark alternative: one-line signature

The user rejected the stacked name, tilted AI tile and italic Guide treatment. Replace them with one continuous bold horizontal name and an irregular lime/coral highlighter flourish. No separate icon, tile or second-line word. Keep the new treatment identical in header/footer, with responsive type sizes, visible home-link focus and reduced-motion support. Confirmed name: Agentic AI Guide. The user explicitly chose to keep this name; Agentic Lab is not selected.

## Wordmark explorations: soft label

The user also rejected the continuous Manrope wordmark with a highlighter underline. Change the typographic anatomy, silhouette and contrast: locally hosted Fredoka rounded lettering in a plum rubber-label shape, cream lettering, an inset contour and lilac offset edge. Keep Agentic AI Guide as the confirmed name, with no isolated AI tile, italic word or underline. This connects to the soft sculptural art through form rather than adding another illustration.

Apply the soft label in header/footer. Provide a separate local brand-explorations page with three clearly different candidates: soft label, large split-line rounded lettering, and a sharply framed editorial bookplate. The comparison is a design-review artifact, not a new public navigation destination. No claim that any of these is user-approved yet.

Fredoka comes from the official Google Fonts distribution and is self-hosted with its OFL license. Keep comfortable small-screen header proportions, accessible home links and reduced-motion support.

## Selected wordmark — restored previous version

The user rejected all three new explorations and chose to keep the previous version: the single-line Manrope “Agentic AI Guide” with the lime-and-coral underline. Restored this treatment in both masthead and footer. This selection supersedes the soft-label direction above. The comparison page is retained only as an archive of unselected options with its own stylesheet; it does not control the active brand. Removed the unused Fredoka preload from the main site.
