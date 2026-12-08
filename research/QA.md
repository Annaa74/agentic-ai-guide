# Verification — 8 December 2026

## Functional evidence

`npm test`: 153 checks passed in jsdom.

- All eleven full-source chapters and the complete question bank retain text fidelity.
- Saved chapter completion, drafts, stage notes, confidence, bookmarks, personal material and error log persist. Older saved state without Pomodoro receives defaults without losing writing.
- One-question pagination, tab keyboard navigation, skip link, menu dismissal, concept map selection, scenario simulation and all eleven worked exercises.
- Glossary alias search, empty state, case-insensitive alphabet filtering, unique links, deep-linked definitions, inline definition dialog and focus return.
- Eleven curated reading links, eight paper entries, keyword/type/chapter filters, empty state and optional collapsed lesson references.
- Correct/incorrect loop ordering feedback, reset, recall reveal/advance, remembered ratings, three working component previews.
- Pomodoro deadline accounting, pause, navigation/reload recovery, completed sessions counted once, short/long break transitions and reset.
- Simulated speech API tests: unsupported fallback, language configuration, visible listening state, append without overwrite, duplicate-result protection, autosave, stop, permission denial, navigation cancellation and ignoring late results.
- Public application views contain no personal three-day deadline or exam-preparation framing. Original source text is preserved verbatim.

JavaScript syntax, HTTP asset responses, source-file hashes and content counts are checked separately in the terminal.

## Direct self-review

Optional features are disclosed where useful: glossary definitions inside concepts, related papers under a collapsed lesson section, dictation beside writing, and the timer behind a small persistent control. Top navigation has three primary destinations. Reading and lesson surfaces remain quiet; exploration and recall carry the strongest colour.

Text is escaped on user-generated output. External reading links use HTTPS and noopener/noreferrer. No real agent execution, payment, fabricated learning score or account is implied. Progress is local to this browser; multiple tabs do not provide coordinated synchronization.

Potential tradeoffs: the glossary has many collapsed entries; search and filters reduce scanning. Chapter stages add clicks; full-source reading remains available. The map is broad on small screens, so the chapter index remains an accessible text alternative. Browser recognition is optional and not guaranteed offline.

## Unverified

Computer-use inventory returned no browsers. No rendered screenshots, mobile layout review, squint/above-the-fold test, real microphone test, native-dialog focus-trap verification, or assistive-technology audit was possible. jsdom uses stubbed dialog methods and speech API; it verifies application logic only. No user interviews or participant tests were conducted.

The pinned named-agent launcher was checked read-only and did not expose the required direct spawn_agent tool. No named designer, impl-planner, impl, or independent review agent ran. The code was implemented and reviewed directly; do not label it independently agent-reviewed.

## Improvement log

- Product issue: a growing feature list could overload a lesson. Change: keep a three-link primary navigation and disclose references, definitions, dictation and focus controls on demand. Evidence: route structure and functional checks; perceived clarity still requires user feedback.
- Product issue: old progress included schedule tasks. Change: chapter progress now counts only the eleven chapter keys and preserves existing notes. Evidence: completion, persistence and older-state compatibility checks.
- Product issue: lowercase terminology could disappear from alphabet filters. Change: normalize initial letters; verify n8n under N. Evidence: dedicated glossary filter check.
- Product issue: dictation could overwrite typing, repeat final results or arrive after navigation. Change: append-only final transcripts, per-session result tracking, and cancellation when the field/page leaves. Evidence: simulated recognition lifecycle checks; live recognition remains unverified.
- Evaluation issue: DOM tests cannot judge visual quality or microphone availability. Change to the process: separate functional evidence from rendered and participant evidence, preserve A/B/C previews, and keep browser review explicitly pending. Do not claim design improvement solely from a higher test count.

## Motion, minimal copy and discovery revision

`npm test`: 199 checks pass after this revision (supersedes the earlier count).

New checks cover icon-only controls with accessible names, removed instruction captions, three learning-research activities, hidden/revealed feedback, schedule visualization, bibliography preservation, question-led paper filtering and keyboard focus. Newsletter checks verify the unconfigured disabled state, explicitly historical sample edition, native provider POST action, safe public configuration and prevention of fake local subscription.

Transition tests simulate the native API: rapid interruption skips stale callbacks; an old completion cannot clear newer transition state; chapter back-navigation selects the reverse direction; lesson changes restore keyboard focus; reduced motion bypasses animation; unavailable/throwing native APIs still render the destination. These are lifecycle checks, not visual rendering tests.

Browser inventory again returned no connected browsers. Real transition timing, snapshot composition, native dialogs and mobile visual layout remain unverified. No real signup, email, account creation or scheduled newsletter delivery was performed. Existing source-fidelity and saved-writing checks still pass.

Iteration finding: removing mini-headings exposed empty grid tracks in the cover and chapter introduction. Layout columns were adjusted rather than leaving blank caption space. No click-through improvement is asserted without usage data.

## Card gestures and homepage clarity

`npm test`: **223 checks pass** after the gesture revision. Added desktop double-click, touch double-tap, synthetic double-click suppression, keyboard Enter/Space, held-key suppression, inactive-face accessibility/tab order, controls excluded from gestures, scrolling, long presses, pointer cancellation, multi-touch, tap-distance/timing thresholds, scroll between taps, and fresh front-facing cards on next/previous navigation.

The card uses two natural-height faces in one grid cell and a 420ms CSS perspective rotation. Inactive content is inert, has aria-hidden=true, and its buttons are excluded from keyboard navigation. A flip icon remains available; no extra visible gesture instruction is added. Reduced motion removes the rotational animation.

The homepage now leads with “Learn Agentic AI.”, a clear description of visual lessons/experiments, and Start learning / Continue learning. Its existing startup and reload checks cover the updated heading/action.

Gesture tests are synthetic DOM events. Real touchscreen double-tap, native text selection, 3D painting and mobile layout still need browser verification; this session has no connected browser surface. No claim of improved conversion is made.

## Learning roadmap

`npm test`: **251 checks pass**, superseding earlier counts. The 28 new checks exercise four milestones/eleven nodes, first-step availability, accessible current-step status, preview concepts and locked destinations, close/focus return, direct node links, route dismissal, lesson progression, completion announcement, reload, out-of-order completion, undo with retained later work/notes, library access, all-complete milestones, revisiting and reset. Existing source fidelity and persistence checks still pass.

Direct review caught a mismatch when studying out of order: the lesson footer initially named the following numbered chapter while its CTA led to the first incomplete chapter. Both now use the actual next step; a check covers this case. Locks are guided-path states rather than access control or proof of mastery.

Named-agent review remains unavailable under the previously recorded runtime restriction. Review was performed directly. Browser rendering, native modal focus trapping and mobile/touch layout remain unverified; DOM tests cannot establish these.

## Illustrated footer

**274 checks pass**, including 23 footer checks. Footer destinations and live storage status are retained. Motion tests cover reveal, bounded transforms, coalesced frames, offscreen inactivity, reduced motion, static fallback and page restoration. Back-to-top preserves the current chapter and moves focus to main. Source JavaScript and footer CSS parse successfully, and the local server returns HTTP 200 for the page, CSS, JavaScript and PNG with correct MIME types.

The generated RGBA illustration was visually inspected and copied into the project. Real browser inventory again returned no apps/browsers. Desktop/mobile composition and perceived scroll timing remain unverified; no independent agent review was run because the previously documented launcher restriction remains unresolved.

## Site-wide art family

The existing **274 functional checks pass** after illustration integration. Separate route checks verify local decorative art on 27 destinations, including all eleven chapters; empty alt/aria-hidden semantics are intact. All JavaScript and new CSS syntax passes; new JS/CSS and all three optimized WebP assets return HTTP 200 with correct image MIME types. Images were visually inspected during generation. Header artwork never replaces learning diagrams or functional icons.

Static review keeps the previous homepage content and route structure intact, reserves image dimensions, bounds header art size and includes reduced-motion rules. Actual rendered spacing and animation remain unverified without a connected browser.

## Agentic AI Guide wordmark

Replaced the old asterisk and AI FIELD GUIDE caption in both masthead and footer with a typographic Agentic AI Guide signature and a dimensional AI tile. Removed the redundant Field Guide suffix from dynamic browser titles. **274 checks pass**; static DOM verification confirms both home links use the intended name and the previous icon/subtitle are absent. New brand CSS parses and serves over HTTP. Responsive rules and reduced-motion handling are included; rendered browser review remains unavailable.

## Horizontal wordmark alternative

Replaced the rejected stacked name and tilted AI tile with a single-line name and irregular lime/coral underline. Both header/footer links retain accessible home labels. **274 checks pass**; CSS parsing, absence of the prior wordmark elements, link targets and live preview delivery verified. The user subsequently confirmed Agentic AI Guide as the name; naming clarification is resolved. Browser visual inspection remains unavailable.

## Soft-label wordmark and comparison

Applied a new Fredoka-based soft-label treatment in both header and footer. Added a separate local `brand-explorations.html` comparison with A: soft label, B: playful split-line type and C: bookplate. The name stays Agentic AI Guide. No design choice is represented as approved by the user.

**274 checks pass.** Both CSS sources parse; comparison contains three treatments; local font has a valid WOFF2 signature and bundled SIL OFL license. Styles, comparison page and font return HTTP 200. Fredoka source: https://github.com/google/fonts/tree/main/ofl/fredoka ; displayed Latin WOFF2 served originally by Google Fonts. All website font requests use local assets. Browser visual review remains unavailable.
