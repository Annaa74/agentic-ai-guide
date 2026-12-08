window.GUIDES = [
{summary:'What makes an agent autonomous, and how it differs from a model or workflow.',points:[
'A standalone LLM produces a response from supplied context. An agentic system adds a runtime that maintains state, invokes tools, observes results, and selects actions toward a goal.',
'The agent loop is perceive → reason/plan → act → observe → update state. Include a success condition and an iteration, time, or cost limit.',
'A pipeline follows a fixed sequence. A workflow follows developer-defined branches. An autonomous agent can select the next action at runtime within its allowed boundaries.',
'Simple reflex agents use condition–action rules. Model-based reflex agents also retain an internal model of the environment, useful when observations are incomplete.',
'Goal-based agents select actions that reach a target. Utility-based agents compare acceptable outcomes using preferences such as cost, time, and risk.',
'A learning agent includes a performance element, learning element, critic, and problem generator. Feedback improves behavior; exploration tests new strategies.',
'Choose a predictable pipeline for stable, repetitive tasks. Add autonomy when the sequence cannot be fully specified in advance and observations must change decisions.'
],diagram:'User goal\n    ↓\nObserve → Reason / plan → Authorized tool action\n    ↑                          ↓\n    └──── Result + state update┘\n                  ↓\n        Goal achieved / limit reached → Stop',example:'A travel chatbot suggests an itinerary. A travel agent checks live routes, compares budget constraints, adjusts to unavailable seats, and seeks approval before booking.',questions:[1,5,7],recall:'Explain the difference between a goal-based agent and a utility-based agent without using the word “intelligent”.'},
{summary:'ReAct, planning, reflection, and branching reasoning—with diagrams and trade-offs.',points:[
'ReAct interleaves reasoning, tool actions, and observations. It is useful when new evidence determines the next step. Tool observations ground the process, but do not guarantee correctness.',
'Plan-and-Execute creates a structured plan before execution. A planner decomposes the goal, an executor performs steps, and a monitor revises the remaining plan when circumstances change.',
'Reflection adds an actor–critic loop: generate → evaluate → revise. The critic can be an LLM with a rubric or a deterministic checker such as a compiler or test suite.',
'ReAct has low initial planning overhead and adapts step by step. Plan-and-Execute improves global coherence but has upfront planning cost and may require replanning.',
'Tree of Thoughts explores branches of intermediate reasoning states, evaluating and pruning candidates; BFS explores breadth first, DFS pursues a branch more deeply.',
'Graph of Thoughts permits merging and refining intermediate paths, whereas a tree restricts the ancestry of each node. This helps synthesize different partial solutions.',
'Hierarchical architectures delegate work from a supervisor to specialized workers. Summaries and scoped context keep the supervisor from handling every raw tool result.',
'Tool augmentation supplies external capabilities. Multi-agent architectures distribute responsibilities. These patterns can be combined rather than treated as mutually exclusive choices.'
],diagram:'PLAN–AND–EXECUTE\nGoal → Planner → Step list → Executor → Results\n                     ↑                    ↓\n                     └──── Replanner ─────┘\n\nREFLECTION\nTask → Actor → Draft → Critic / verifier\n        ↑                 ↓\n        └── Revision ── Fail      Pass → Finish\n                         (bounded iterations)',example:'For a research report, plan the sections first, use ReAct within each research step, and use Reflection to check the final draft against the rubric.',questions:[11,46,47,50,52],recall:'Draw ReAct and Plan-and-Execute. Explain one situation where each is the better fit.'},
{summary:'Working context, long-term retrieval, episodic/semantic memory, and persistence.',points:[
'Short-term working memory is the information currently supplied in the context window: instructions, recent conversation, and tool observations. It is limited by tokens.',
'Long contexts can lose useful detail, including information in the middle. Retrieve relevant snippets, summarize older exchanges, and retain important recent state explicitly.',
'Long-term memory lives outside the active context in vector databases, relational databases, or other persistent stores. Only relevant information needs to be retrieved into the current prompt.',
'Vector retrieval: split content into chunks → generate embeddings → store vectors and metadata → embed the query → similarity search → inject relevant results into context.',
'Episodic memory records specific experiences, usually tied to time and context. Semantic memory stores general facts, policies, and knowledge.',
'Use exact database lookups for precise account IDs and transaction amounts; use semantic retrieval for meaning-based policy or document search. A hybrid system can use both.',
'Checkpointing saves execution state so a workflow can resume after an interruption, failure, or human-approval delay. Resuming state alone does not prevent duplicate external actions; actions also need safe retry/idempotency handling.',
'Session memory belongs to one interaction thread, user memory spans a user’s sessions, and global memory contains shared application knowledge. Keep user-specific memories isolated.'
],diagram:'Knowledge → Chunks → Embeddings → Vector store\n                                     ↑\nQuery → Query embedding → Similarity search\n                                     ↓\n                         Relevant context → LLM\n\nWorkflow state → Checkpoint store → Resume after approval',example:'An HR assistant retrieves the company leave policy from semantic memory and a previous employee leave discussion from episodic memory.',questions:[16,20,22],recall:'What would you put in episodic memory, semantic memory, and a workflow checkpoint for a refund assistant?'},
{summary:'Reasoning, task decomposition, action selection, and recovery from changed conditions.',points:[
'Chain-of-Thought structures a solution through intermediate reasoning steps. Zero-shot prompting asks for structured reasoning without worked examples; few-shot prompting provides examples.',
'Self-consistency generates multiple candidate reasoning paths and aggregates their final answers, often by voting. It costs more inference than choosing one path and is not a guarantee of truth.',
'Task decomposition divides a goal into manageable subtasks. Sequential subtasks depend on prior results; independent subtasks can run in parallel.',
'Step-by-step planning tracks dependencies, resources, deadlines, and constraints. A plan should state what success means for each step.',
'Dynamic replanning changes the remaining plan when observations invalidate assumptions. It retains useful completed work instead of automatically restarting everything.',
'Action selection checks prerequisites, expected benefit, and policy constraints. Missing required tool arguments should trigger clarification or verified lookup, not invented values.',
'Syntactic correction fixes schema or argument-format errors. Semantic correction fixes a validly formatted action that is logically wrong.',
'Environmental feedback includes compiler errors, HTTP statuses, and database results. Internal critique checks a candidate before action. Bound all correction loops.'
],diagram:'Goal + budget + deadline\n          ↓\nDecompose → Order dependencies → Execute step\n                                  ↓\n                             Observe result\n                                  ↓\n                 Valid plan? ── No → Replan remaining steps\n                      Yes → Continue / finish',example:'A workshop plan reserves three rooms within a fixed budget. One room becomes unavailable; the agent reschedules affected sessions while preserving confirmed arrangements and avoiding speaker clashes.',questions:[35,37,39,41,43],recall:'Explain dynamic replanning using a failed booking. Which work can be preserved?'},
{summary:'Reusable execution, orchestration, and safety patterns for reliable agents.',points:[
'Tool calling: register name/description/typed schema → select tool → generate arguments → validate → execute in the runtime → return observation → continue reasoning.',
'The LLM requests a tool call; the runtime actually executes it. Validate types, required fields, authorization, and domain constraints before an external write.',
'Handle invalid arguments with actionable validation errors. Handle transient failures with bounded retries/backoff. Handle empty results with clarification or another verified query.',
'Planner–Executor separates strategic task decomposition from tactical tool execution. Reflection separates generation from evaluation and revision.',
'Sequential orchestration preserves dependencies. Parallel orchestration fans out independent tasks and fans in results. Event-driven orchestration responds asynchronously to messages or triggers.',
'Input guardrails inspect incoming material; output guardrails inspect what leaves the system. Untrusted retrieved text must not be treated as authority to change the task or permissions.',
'Deterministic validation checks schemas, amounts, permissions, and business rules. Probabilistic language checks are an additional layer, not a substitute for enforcement.',
'Human-in-the-loop approval pauses consequential actions for review. Persist state, show the proposed action and evidence, then resume only with the permitted decision.',
'Every loop needs a stop condition; every irreversible action needs appropriate authorization and safe handling of retries.'
],diagram:'Request → Input guardrails → Proposed tool action\n                                  ↓\n                     Schema + permission + rule checks\n                                  ↓\n                  Human approval if policy requires it\n                                  ↓\n                           Execute → Audit log\n                                  ↓\n                        Output checks → Response',example:'A payroll agent can draft a change, but a deterministic validator checks employee identity and limits, and an authorized person approves the transaction before execution.',questions:[56,60,67],recall:'Why is “ask the LLM whether the payment is safe” insufficient as the only validation layer?'},
{summary:'Communication, central vs peer coordination, role delegation, and disagreement.',points:[
'Multi-agent systems assign bounded responsibilities to specialized agents. Their value depends on coordination benefits outweighing extra latency, token usage, and failure modes.',
'Message passing sends explicit requests and results between agents. Shared-memory or blackboard systems expose common state. Event-driven systems publish and subscribe to events.',
'Centralized coordination routes through an orchestrator: easier governance and inspection, but potential bottlenecks and a single point of failure.',
'Decentralized coordination uses peer handoffs: flexible distribution, but harder global control and possible cycles. Use handoff limits and clear termination rules.',
'Define each role by expertise, measurable goal, constraints/backstory, least-privilege tools, and expected output format.',
'Use structured outputs and provenance so one agent can distinguish verified facts from another agent’s unsupported assertions.',
'Conflicts can be resolved with a supervisor, voting, weighted evidence/confidence, bounded debate, or deterministic rules and verification. Explain why the selected method fits the conflict.',
'Checkpointing supports recovery. Reducers/locking protect shared updates. Durable queues and dead-letter queues support failure isolation in event-driven systems.'
],diagram:'                  Supervisor\n                 /    |     \\\n          Researcher Writer Reviewer\n               |       |       |\n               └── Shared artifacts ──┘\n                       ↓\n                 Verified output\n\nPeer coordination: Agent A ↔ Agent B ↔ Agent C\n                     bounded handoffs + shared protocol',example:'A researcher produces a cited evidence dossier; a writer creates a report; a reviewer checks claims. A disputed figure is settled with authoritative evidence rather than unsupported confidence.',questions:[69,72,77],recall:'Compare message passing and shared memory on coupling, token overhead, and synchronization.'},
{summary:'Build a complete visual automation pipeline with reliable structured output.',points:[
'n8n combines deterministic integration steps with LLM-based tasks in a visual node graph. Nodes receive and emit structured data items, commonly JSON.',
'Triggers initiate runs: webhooks receive events, schedules run periodically, and email or application triggers react to external changes.',
'Integration/HTTP nodes call services. Edit Fields and Code nodes transform payloads. IF/Switch nodes route results. Merge, batch, loop, and wait nodes coordinate data flow.',
'Keep credentials in the platform credential store. Separate fixed instructions from dynamic user data. Bound model output length and request timeouts.',
'Use structured outputs and validate fields before routing. A parser can detect or reject invalid output; model settings alone do not guarantee valid JSON.',
'Common pipeline: trigger → sanitize/preprocess → LLM classification → validate schema → conditional routing → human approval or automated action → log.',
'Use retries with bounded backoff for transient errors; use fallback branches for handled failures and a central error workflow for reporting persistent failures.',
'Self-hosting controls where the workflow runs, but sending data to an external LLM still sends that data outside the host. Choose endpoints according to privacy requirements.'
],diagram:'Email / Webhook / Schedule\n            ↓\nClean input → LLM → Validate JSON\n                           ↓\n                        IF / Switch\n                       /           \\\n             Routine case       Low confidence / high risk\n                  ↓                       ↓\n              Draft reply            Human review\n                       \\           /\n                         Log result\nFailures → bounded retry → fallback / error workflow',example:'A support email is cleaned, classified into category and urgency, validated, then routed to a queue. High-risk cases go to a human; API failures follow a retry and alert path.',questions:[118,172,219],recall:'Draw an n8n workflow that classifies incoming tickets. Include invalid JSON and an API outage.'},
{summary:'Role-driven teams, task handoffs, scoped tools, and manager-led crews.',points:[
'CrewAI organizes cooperation using four concepts: Agent, Task, Tool, and Crew.',
'An Agent has a role, goal, backstory/constraints, model, and allowed tools. A Task has a description, owner, expected output, and upstream context dependencies.',
'A Tool wraps a callable function or external API. A Crew groups agents and tasks under an execution process.',
'Sequential execution follows a defined task order and passes appropriate prior outputs forward. It fits repeatable processes with clear dependencies.',
'Hierarchical execution uses a manager to assign work, evaluate results, request revisions, and synthesize the final result.',
'Structured outputs make handoffs testable: define expected fields, validate them, and send clear correction feedback for invalid deliverables.',
'Limit each agent’s tools to its role. Keep external credentials outside model text and handle API failures explicitly.',
'Hierarchical crews add manager overhead but can adapt task allocation. Stronger models can handle planning and review while smaller models perform bounded subtasks.'
],diagram:'Crew = Agents + Tasks + Tools + Process\n\nSequential: Research → Write → Review → Output\n\nHierarchical:\n                 Manager\n              /     |     \\\n      Researcher  Writer  Reviewer\n              \\     |     /\n              Validated deliverables\n                      ↓\n                 Final synthesis',example:'A report crew uses a researcher for sources, a writer for synthesis, and a reviewer for correctness. A manager sends unsupported claims back for revision.',questions:[117,170,218],recall:'What exactly does the manager do in a hierarchical crew that a fixed sequential process does not?'},
{summary:'Explicit state graphs versus conversation-driven multi-agent coordination.',points:[
'LangGraph represents execution as a graph of state, nodes, and edges. Nodes read state and return updates; edges define transitions.',
'Conditional routing chooses a next node from current state—for example approve → END, revise → writer, missing evidence → researcher.',
'Reducers specify how updates to shared fields combine. They matter when parallel branches update a collection rather than simply replacing it.',
'Checkpointers persist thread state. Interrupts enable approval pauses and later resumption. Cross-thread long-term memory serves a different purpose from one thread’s checkpoints.',
'AutoGen is presented in your notes as conversation-based collaboration: specialized agents exchange messages, tools and sandbox execution provide observations, and a coordinator selects speakers.',
'The course notes use AssistantAgent, UserProxyAgent, GroupChat, and GroupChatManager terminology. Learn the course’s conceptual model; API names can vary by framework version.',
'AutoGen conversation loops need termination criteria, maximum rounds, and scoped execution. Executing generated code should occur inside an appropriately restricted sandbox.',
'Compare the frameworks by state representation, routing, loop control, persistence, and fit—not merely “one uses graphs and one uses chat”.'
],diagram:'LangGraph\nSTART → Research → Write → Review\n                     ↑        ↓\n                     └── Revise?\n                              ↓ Approved\n                             END\n   Shared state + reducers + checkpoints\n\nAutoGen\nSpecialist agents ↔ Chat coordinator ↔ Tool / sandbox\n          Messages + observations + termination rules',example:'For a refund workflow, a typed state contains request, evidence, eligibility, amount, and approval status. Conditional edges route missing evidence back to collection and approved cases to execution.',questions:[114,115,116],recall:'Explain why a checkpoint and a state reducer solve different problems.'},
{summary:'A common interface for agent hosts, external tools, resources, and prompts.',points:[
'MCP standardizes how AI applications connect to external capabilities. It reduces duplicated custom integration work across many applications and tools.',
'The Host is the user-facing or orchestrating application. A Client within the host maintains a connection to a Server. The Server exposes capabilities backed by external systems.',
'Tools are callable actions with descriptions and input schemas. Resources supply URI-addressed context. Prompts supply reusable parameterized templates.',
'The course maps tools to model-controlled invocation, resources to application-controlled context, and prompts to user-controlled templates. Host policy still governs access.',
'Typical flow: initialize and negotiate capabilities → discover tools with tools/list → invoke tools/call → receive results → return observations to the agent.',
'Local stdio servers communicate through process input/output. Remote servers communicate over network transports such as Streamable HTTP; network access introduces authentication, latency, and deployment concerns.',
'Authentication identifies the caller; authorization restricts permitted actions. Apply least-privilege scopes, input validation, audit logging, and human approval where required.',
'The notes discuss tool-manifest pinning as protection against unexpected tool-description changes. Treat server-provided descriptions and outputs as untrusted inputs, and constrain execution permissions.'
],diagram:'Host application\n  ├─ LLM / agent runtime\n  ├─ Client A ── stdio ── Local MCP server ── Files / Git\n  └─ Client B ── HTTPS ── Remote MCP server ── ERP / DB\n\nServer capabilities: Tools | Resources | Prompts\ninitialize → tools/list → tools/call → result',example:'A university assistant uses one MCP server for policies and another for student records. The server verifies identity and permissions before accessing records.',questions:[119,120,121,122],recall:'Distinguish Host, Client, Server, and Tool. Then explain authentication versus authorization.'},
{summary:'Deployment trade-offs, distributed state, load balancing, and inference costs.',points:[
'Local deployment offers control over hardware and data paths but is bounded by local resources. Local execution does not eliminate token fees if it still calls paid external model APIs.',
'Cloud containers/VMs support shared infrastructure and horizontal scaling. They require operational management, secured state stores, and capacity planning.',
'Serverless can reduce idle cost for intermittent workloads but may introduce cold starts, runtime limits, and external-state requirements. Suitability depends on the platform and workload.',
'Distribute compute workers while externalizing checkpoints, queues, and memory. A worker restart should not erase the only copy of a long-running task’s state.',
'Load balancing considers active connections, streaming behavior, worker health, and model request/token quotas. Durable background queues help with long-running tasks.',
'Reduce token use by summarizing older context, filtering tool outputs, selecting relevant tool schemas, and assigning smaller models to suitable subtasks.',
'Prefix caching reuses computation for identical prompt prefixes. Keep stable instructions before changing request content where supported.',
'Exact-response caching reuses answers for identical keys. Semantic caching reuses answers for similar meaning; stale facts, private data, and overly loose similarity thresholds require care.',
'Optimization trades off cost, latency, reliability, and answer quality. Verify claimed savings with measurements rather than assuming a fixed percentage.'
],diagram:'Requests → Gateway / load balancer\n                  ↓\n        Worker A | Worker B | Worker C\n                  ↓\n   Shared checkpoints + memory + durable queue\n                  ↓\n         Tool services / model APIs\n\nOptimize: prune context · filter outputs · tier models · cache',example:'A bursty report generator queues a job, returns a job ID, persists progress externally, and routes requests around rate-limited model endpoints.',questions:[123,125,127],recall:'Compare prefix caching and semantic response caching: what is reused, and what can go wrong?'}
];
window.FLASHCARDS=[
['What makes an LLM-based system agentic?','A goal-directed runtime that maintains state, selects and executes authorized actions, observes results, and adapts until a stopping condition is reached.'],
['Pipeline, workflow, agent: who chooses the next step?','Pipeline: fixed sequence. Workflow: developer-defined conditions and branches. Agent: runtime action selection based on goals, state, and observations.'],
['Name the five classical agent types.','Simple reflex, model-based reflex, goal-based, utility-based, and learning agents.'],
['ReAct versus Plan-and-Execute?','ReAct interleaves reasoning and action step by step. Plan-and-Execute creates a plan first, executes its steps, and replans when necessary.'],
['What is Reflection?','An actor generates a candidate; a critic or deterministic verifier evaluates it; feedback drives revision until a quality threshold or limit is reached.'],
['Episodic versus semantic memory?','Episodic: particular experiences with temporal context. Semantic: general facts and knowledge, such as policies.'],
['What does checkpointing preserve?','Execution state needed to resume a thread after interruption or failure. It is different from long-term knowledge retrieval.'],
['Why use self-consistency?','Aggregate answers from multiple reasoning paths to improve robustness, at additional cost and latency. It does not guarantee correctness.'],
['What is dynamic replanning?','Update remaining steps in response to new evidence or failures while preserving useful completed work.'],
['What happens in a tool call?','Register schema, select tool, create arguments, validate and authorize, execute in runtime, ingest result, and continue or stop.'],
['Three layers for safer actions?','Guardrails to screen inputs/outputs, deterministic validation to enforce rules, and human approval for actions that require it.'],
['Three communication mechanisms in MAS?','Explicit message passing, shared blackboard memory, and event-driven publish/subscribe.'],
['Four CrewAI building blocks?','Agent, Task, Tool, and Crew. The process can be sequential or hierarchical with a manager.'],
['LangGraph’s core components?','State schema, nodes, and edges; conditional edges route dynamically, reducers merge updates, and checkpoints support persistence.'],
['How does AutoGen coordinate in the course notes?','Agents exchange conversational messages under coordination such as a group chat manager, with tool execution, speaker selection, and termination rules.'],
['MCP Tools, Resources, Prompts?','Tools execute actions; Resources supply contextual data; Prompts provide reusable templates. The course associates them with model, application, and user control respectively.'],
['Local versus remote MCP?','Local: process stdio transport and local permissions. Remote: network transport such as Streamable HTTP, explicit authentication/authorization, and shared service deployment.'],
['Prefix caching versus semantic caching?','Prefix caching reuses computation for identical prompt prefixes. Semantic caching reuses answers for meaning-similar queries and risks inappropriate or stale reuse.'],
['Why externalize distributed agent state?','Any worker can resume a task after routing changes or restarts, using shared checkpoints and durable stores rather than process-local memory alone.'],
['A complete n8n pipeline?','Trigger → preprocess → LLM → validate structured output → route → approval/action → log, with bounded retries and an error path.']
];
