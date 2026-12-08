# Playful learning and reading room — 8 December 2026

This is desk research plus the user's stated feedback. No participant interviews, comparative usability study, or browser-based gallery scrolling was possible. Gallery pages and available markup/code were inspected through web retrieval. These choices are hypotheses for user feedback, not established engagement gains.

## Gallery patterns and their roles

- [Uiverse cards](https://uiverse.io/cards), including [Alexruix's card](https://uiverse.io/alexruix/loud-baboon-79): colour blocks, outlines and offset shadows inform tactile recall cards and exploration links. The implementation is original HTML/CSS; no component package is installed.
- [Uiverse hover card](https://uiverse.io/Smit-Prajapati/spicy-rat-83): inspected the reveal pattern; chose explicit click/keyboard controls instead of hiding essential information behind hover.
- [React Bits Stack](https://reactbits.dev/components/stack) and [Stepper](https://reactbits.dev/components/stepper), [source](https://github.com/DavidHDev/react-bits): one-at-a-time exploration and visible steps inform the local A/C previews. No React dependency is added.
- [Aceternity Expandable Card](https://ui.aceternity.com/components/expandable-card) and [Tabs](https://ui.aceternity.com/components/tabs): progressive disclosure informs glossary definitions and the B preview. Native details and buttons keep the static site lightweight.

The local preview route is `#designlab`: A sticker deck, B expandable shelf, C chapter stepper. Recommendation: A for brief recall, B for reference definitions, C for chapter progression. Do not combine all variants in one lesson.

## Information architecture

Three primary navigation links: chapters, connections, practise. Index exposes secondary destinations. Home introduces exploration; a quiet lesson surface puts the chapter first. Optional related reading is collapsed under the explanation. Glossary terms open on demand. The focus timer uses one small dock; microphone controls are inside a disclosure beside writing fields. No personal three-day plan or exam deadline is included in the public interface.

Colour is strongest on activity and navigation surfaces; long-form text stays high contrast. The palette is violet, lime, pink, sky blue and coral with dark ink. Motion is short and respects reduced-motion preferences. State changes use labels as well as colour.

## Reading selection

The reading room is a curated, searchable starting shelf, not a comprehensive or live research feed. These links were opened and abstracts or documentation introductions inspected. Annotations summarize the abstracts; full papers were not independently reviewed or replicated.

- [Building effective agents — Anthropic](https://www.anthropic.com/research/building-effective-agents)
- [LLM Powered Autonomous Agents — Lilian Weng](https://lilianweng.github.io/posts/2023-06-23-agent/)
- [ReAct](https://arxiv.org/abs/2210.03629)
- [Reflexion](https://arxiv.org/abs/2303.11366)
- [Tree of Thoughts](https://arxiv.org/abs/2305.10601)
- [Graph of Thoughts](https://arxiv.org/abs/2308.09687)
- [Generative Agents](https://arxiv.org/abs/2304.03442)
- [Toolformer](https://arxiv.org/abs/2302.04761)
- [AutoGen](https://arxiv.org/abs/2308.08155)
- [MemGPT](https://arxiv.org/abs/2310.08560)
- [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture)

Each entry has format, author, original submission year for papers, a short explanation, a reading question, limits/context and chapter links. External sources open in a new tab; a source's claims are not presented as independent validation. The reading data is kept separately in `reading.js` so additions need not change lesson templates.

## Dictation

[MDN SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) and [Web Speech API guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API) describe limited browser availability and possible server-side recognition. The UI discloses this before Start. The site does not store audio. Final transcripts append to existing text using the same autosave path as typing. A language selector offers English (India/US) and Hindi; actual availability depends on the recognition service. Navigation, field replacement, or hiding the page stops the session. Manual stop lets pending recognition finish. Browser errors are explained next to the control. Real microphone testing remains outstanding.

## Validation to conduct with the user

1. Compare A/B/C: choose what feels clearest, not simply most animated.
2. Find an unfamiliar term without losing the lesson.
3. Find a memory paper and explain why it might be relevant.
4. Start/pause a focus session, navigate and return.
5. Dictate an explanation, correct a technical term, and return to the saved text.
6. Check the same tasks on a narrow screen and with keyboard-only navigation.

Earlier learning-science references remain in `UX-RESEARCH.md` and the site's learning-method page. Playful styling is not itself evidence of improved learning.

## Motion and discovery revision

Reviewed [Motion view animations](https://motion.dev/docs/animate-view), [Barba transition lifecycle](https://barba.js.org/docs/advanced/transitions/), [Codrops transition collection](https://tympanus.net/codrops/tag/page-transition/), and [MDN same-document transitions](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition). Applied overlapping departure/arrival rather than a blank pause: 300ms fade/rise for pages, directional horizontal transitions for chapters and lesson stages. The native browser API is sufficient for this static app; no framework or animation dependency is introduced. Interrupted callbacks use a revision guard. Reduced motion skips animation; unsupported browsers get a short entrance animation when Web Animations is available.

Removed decorative eyebrow text, repeated instructions and redundant save explanations from templates. Retained source metadata and meaningful labels are larger. Menu, close, reading-focus, bookmarks, sequence undo/reset, question/card navigation and preview navigation use icons with accessible names and tooltips. Domain-specific actions keep words.

Learning research now opens through three question-led demonstrations: retrieval, spaced practice and transfer. The bibliography is collapsed until requested. The reading room has three direct question-to-paper entry points. Headlines describe the actual content; there are no invented outcome statistics. Click-through and engagement improvements have not been measured. Participant testing should assess whether people can predict what a question will open and whether they find the resulting content useful.

## Weekly Signal integration

The user selected email-only signup. [Buttondown embedded-form documentation](https://docs.buttondown.com/building-your-subscriber-base) provides a native POST endpoint compatible with a static website. The browser follows the provider response to handle validation/CAPTCHA, rather than using a fetch request and assuming success. [Confirmation documentation](https://docs.buttondown.com/double-opt-in) describes email confirmation before activation.

`newsletter-config.js` accepts a public newsletter username; it contains no API keys. With no account configured, the input and submit button are disabled and the page identifies itself as a local preview. No addresses are collected or stored. The sample edition uses explicitly dated foundational sources rather than presenting old papers as current news. Actual weekly editorial work and scheduling are not automated by the subscription form.

Provider account creation is pending the user. The public URL is sufficient to wire the form. The [current signup page](https://buttondown.com/register) offers email/password or Google/Apple account creation; readers on our site still subscribe by email only. Pricing should be checked directly before enabling optional paid features.

## Gesture implementation references

[MDN dblclick](https://developer.mozilla.org/en-US/docs/Web/API/Element/dblclick_event), [touch-action](https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action), and [backface visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility) informed the recall card interaction. Double-tap recognition uses Pointer Events with timing/movement checks; manipulation touch behavior preserves panning and pinch zoom. The existing icon/keyboard path stays available alongside the gesture. Flip motion is local to the card and respects reduced motion.
