# Agentic AI Guide Next: research and product decisions

Research date: 8 December 2026. This is secondary research plus direct stakeholder feedback, not a completed participant study. No interviews, surveys, traffic analytics, or usability sessions are invented.

## What the user actually told us
- The existing interface feels too subtle and insufficiently crafted.
- All supplied course material must remain accessible.
- The immediate user is preparing for a written exam with 4–5 hours daily and about three days.
- Visual explanations, exercises, must-study topics, and connected topic graphs matter.
- A broader public learning product is a future ambition.
- This version must be separate from the active exam-preparation site.

## Jobs and uncertainties
| Audience / evidence | Job | Design response | Still to test |
|---|---|---|---|
| Exam learner / directly stated | Know what to study next and produce written answers | Next task, finite plan, priority practice, answer drafts | Whether a four-hour daily plan is realistic in use |
| Curious beginner / inferred future audience | Build a mental model without framework jargon | Explore mode, interactive loop, short explanatory sections | Prior technical knowledge and vocabulary |
| Returning learner / inferred | Resume after an interruption without losing work | Saved last topic, local drafts, explicit backup | Multi-device needs and willingness to create accounts |
| Visual learner preference / directly requested, not a learning-style diagnosis | See how concepts relate | Captioned diagrams, selectable map, state trace | Whether relationships are understood after interaction |

## Research synthesis and traceability

1. [NN/G: Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) — reduce initial choices while keeping depth available. Application: group navigation by learning task, show source notes and personal notes in secondary reading modes. We do not hide essential error/recovery controls.
2. [NN/G: Recognition and recall](https://www.nngroup.com/articles/recognition-and-recall/) — navigation cues should be recognizable. Application: visible topic names, breadcrumbs, current state, descriptive buttons. Retrieval difficulty belongs in the exercise, not in finding it.
3. [W3C: Page structure](https://www.w3.org/WAI/tutorials/page-structure/) — landmarks and logical headings improve orientation. Application: labelled navigation, main region, skip link, clear heading levels and text alternatives for graphs.
4. [W3C: Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — WCAG 2.2 AA describes 24×24 CSS px targets or spacing/exceptions. Application: aim for 44px controls; do not imply our target alone establishes full WCAG conformance.
5. [W3C: Modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) — modal focus remains inside, Escape dismisses, and focus returns appropriately. Application: native dialog for global search, visible close control, no custom keyboard trap implemented from memory.
6. [IES: Organizing instruction and study](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf) — examples, graphics with explanations, retrieval and spaced exposure support learning. Application: concise guide → interactive model → attempted exercise → feedback → later revisit.
7. [Dunlosky et al.: Effective learning techniques](https://www.psychologicalscience.org/journals/pspi/1529100612453266/) — practice testing and distributed practice provide a stronger foundation than rereading alone. Application: written recall and next-day reviews; no claim that a specific three-day schedule is optimal.
8. [AERO: Managing cognitive load](https://www.edresearch.edu.au/summaries-explainers/explainers/managing-cognitive-load-optimises-learning) — sequence unfamiliar concepts and provide scaffolds. Application: syllabus grouping, short steps, no autoplay or excessive decorative motion.
9. [NN/G: Usability Testing 101](https://www.nngroup.com/articles/usability-testing-101/) — observe representative people doing realistic tasks; do not substitute designer confidence for observation. Application: prepared protocol below; current findings remain hypotheses until sessions run.

## UI and code precedents inspected

| Source | Specific pattern studied | Application | Deliberate difference |
|---|---|---|---|
| [shadcn/ui blocks](https://ui.shadcn.com/blocks) and [dashboard source](https://ui.shadcn.com/blocks/dashboard) | Grouped sidebar, inset shell, clear header and responsive layout | Separate learning/workspace navigation and searchable shell | Custom visual identity and learning content; no dashboard template or fake charts |
| [Radix Dialog docs and code](https://www.radix-ui.com/primitives/docs/components/dialog) | Trigger/content/close composition and accessibility lifecycle | Search dialog with explicit close and focus behavior | Native HTML dialog fits this dependency-light static site |
| [React Flow examples](https://reactflow.dev/examples/overview) | Nodes, edges, selection and viewport tools | Topic selection and relationship detail panel | Eleven nodes do not need a full graph-editor dependency; no editing affordance implied |
| [Brilliant learning paths](https://brilliant.org/help/features/what-are-learning-paths/) | Recommended topic order and explanation/practice alternation | Guided route with usable open exploration | No claimed equivalence to Brilliant’s assessment engine |
| [Explorable Explanations](https://explorabl.es/) | Manipulate a model to understand its behavior | Step-through agent loop with failure case | Simulation is explicitly illustrative, not an executing LLM agent |
| [Linear](https://linear.app) | Restrained technical product hierarchy and focused application framing | Clear typography, disciplined spacing, low-noise controls | Educational warmth, visible learning objectives, no copied brand assets |

These are inspiration references, not evidence that their appearance improves learning. No proprietary assets, paid templates, or copied product branding are included. Our original implementation retains existing authored course content.

## Information architecture
Overview → Learning path / Library → Topic → Guide / Full source / My notes → Exercise / Written practice → Review.
Atlas and simulation provide cross-links, not a separate content silo. Workspace tools (progress, saved materials, research) are secondary. Every topic remains directly linkable.

## Lifecycle and accessibility review
- Empty state: beginner sees a useful first task and 0 genuine completions, never fake accomplishments.
- In progress: autosaved drafts, current lesson, continuation strip.
- Completion: reversible checkbox plus explicit self-rated recall; no predicted score.
- Failure: material-fetch error and link to source; local-storage failure notice; invalid backups rejected.
- Recovery: backup export/import and reset confirmation; separate next-version key prevents contaminating exam progress.
- Input: escaped source/user content; source URLs restricted to HTTP(S).
- Accessibility: semantic controls, keyboard-operable map, native search dialog, contrast tokens, reduced motion, responsive reading. A full accessibility audit remains future work.

## Public-product questions for later
Editorial ownership, source permissions, content freshness and versioning, multi-user accounts, cross-device state, data deletion, moderation of contributions, and content quality checks. None is silently represented as solved by a static local site.

## Pinterest and visual mood-board pass

- [Conceptzilla education dashboard, pinned on Pinterest](https://www.pinterest.com/pin/635570566198066720/): the pin page was inaccessible to the browsing tool, but its indexed image was downloaded and visually inspected. Useful observations: distinct visual areas for continuation, progress, and discovery; friendly illustration; soft but differentiated topic surfaces. Do not copy its purple palette, marketplace pricing, tiny labels, or decorative avatar counts.
- [Rener Aljustyo, Learn From Cambridge](https://dribbble.com/shots/26611793-Learn-From-Cambridge-Learning-Platform): inspected the publicly available design image. Use expressive learning illustrations and a clear current course action, while preserving readable text and real progress states.
- [Pinterest: cyberpunk Python learning dashboard](https://www.pinterest.com/pin/dynamic-cyberpunk-notion-template-that-proves-your-sentience-in-2025--907264287465770652/): indexed image description suggests topic cards and linked practice. This was a discovery reference, not a directly inspected page or validated usability example.

Reference images are for local research only, outside dist/, and are not used as product assets. The visual prototype uses original SVG illustrations. Playful behavior is user-controlled: step-through simulation, reveal interactions, exploration, and completion feedback. No fake streaks, leaderboards, user counts, or random rewards.
