---
title: "CCAR-P · D3 · 23 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D3 Tích hợp · 23 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình phân loại các câu D3 theo nội dung, đối chiếu phạm vi D3 trong [CCAR-P.md](../../exams/CCAR-P.md). Số câu dưới đây là **số thứ tự trong bộ 166 câu**. Các domain khác: D1 xem [ccar-p-d1-cau-hoi-thi.md](ccar-p-d1-cau-hoi-thi.md).

**Cách làm:** ghi đáp án ra giấy cho cả 23 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 3 (chọn 1)

You are configuring tool permissions for a Claude-based assistant. The assistant's defined responsibilities require read access to a knowledge base and write access to a draft queue, and nothing else.
Which scoping design best applies least privilege?

- A. Allow access to every tool in the catalog and rely on the model to decline tools it should not use.
- B. Per-role allow-list of exactly the read-knowledge-base and write-draft-queue tools, enforced at the orchestration layer.
- C. Disable all tools entirely to achieve a minimal permission surface, accepting that the assistant can no longer perform the read-knowledge-base or write-draft-queue tasks it was designed for.
- D. Allow access to all tools with read permissions globally and restrict write permissions to the draft- queue tool, without scoping to only the specific tools required for defined tasks.

---

### Câu 16 (chọn 1)

You are a solution architect designing a Claude-based assistant with access to 60 internal tools across multiple business domains. Loading every tool definition on every request increases token usage and time to first response.
Which design pattern best addresses this issue without sacrificing capability breadth?

- A. Increase the maximum context length and load all 60 tool definitions on every request, accepting the higher token cost and latency as necessary for full capability.
- B. Apply progressive tool discovery so a curated initial subset is exposed and additional tools are loaded on demand based on the task.
- C. Hard-code a fixed set of five tools per request to reduce token usage, regardless of whether those tools are relevant to the current task.
- D. Use a separate model call to summarize all 60 tool definitions before each user turn.

---

### Câu 60 (chọn 2)

A security audit uncovers two issues: (1) all end users share a single API key, and (2) tool calls are executed without logging the initiating user.
Which two mitigations directly address these specific findings? (Select two.)

- A. Validate structured outputs against a schema before downstream actions are executed.
- B. Enforce RBAC at the retrieval layer before content enters the model context.
- C. Move credentials out of the prompt context and resolve them from a server-side secret store.
- D. Add actor attribution to tool-call logs so each call records the initiating user identity.
- E. Replace the shared API key with per-user Auth tokens carrying scope-restricted permissions.

---

### Câu 62 (chọn 1)

You are a platform architect designing an internal Claude-based assistant that serves both finance analysts and external auditors. Each population must access only documents permitted by its role.
Where should role-based access control be enforced in the pipeline?

- A. Inside the system prompt as a natural-language instruction for Claude to ignore unauthorized documents.
- B. At the retrieval layer, before any role-restricted content reaches the prompt-construction step or the model.
- C. Nowhere in the pipeline; rely on the model's general refusal behavior to reject unauthorized document access without any enforced access control.
- D. After the response is generated, by post-filtering content that should not have been retrieved.

---

### Câu 64 (chọn 1)

You are evaluating a customer-support agent’s configuration. Each prospective tool belongs to one of four categories: (1) required to carry out defined tasks, (2) frequently used and reduces hand-offs, (3) occasionally helpful for unrelated work, (4) speculative future utility.

Which categories should generally stay in the agent configuration?

- A. Only category 3, because occasionally useful tools for unrelated work provide broader coverage and should take priority over tools required for the agent’s defined tasks.
- B. Only category 4, because speculative future-utility tools provide the most flexibility and should be configured even when no defined task currently requires them.
- C. Categories 1 and 2 only, because they map to defined tasks and the agent’s regular hand-offs.
- D. All four categories, because broader tool access is categorically better for agent performance regardless of whether the tools map to defined tasks or regular hand-offs.

---

### Câu 66 (chọn 1)

You operate an interactive assistant where per-turn latency is the primary performance constraint. Quality on routine turns is already acceptable.

Which configuration change most directly improves latency without disproportionately harming quality?

- A. Disable prompt caching entirely to ensure fresh context processing on every request, preventing stale prefix content from affecting latency-sensitive interactions.
- B. Reduce retrieval depth to the top-k passages that historically cover the answer, and cache stable system-prompt content.
- C. Increase retrieval depth to the corpus maximum to improve recall regardless of latency.
- D. Switch every turn to the heaviest available model to maximize output quality, accepting that the increased model latency will worsen the per-turn SLO rather than improve it.

---

### Câu 72 (chọn 2)

You are assessing instrumentation in a multi-agent system.

Which two findings represent valid observability gaps in the instrumentation? Each correct answer provides a complete solution. (Select two.)

Choose two

- A. Trace spans for each agent step are exported to the shared distributed-tracing backend.
- B. Latency and token usage on every span are emitted to the central metrics pipeline.
- C. Tool-call payloads and outcomes are recorded with redaction applied to known sensitive fields.
- D. Model identity and version on each turn are not recorded with the turn artifacts.
- E. Request-scoped correlation identifiers do not propagate across agent and tool calls.

---

### Câu 74 (ghép Yes/No cho từng mệnh đề)

You are classifying chunking strategies by the corpus type to which each is best suited.

For each chunking strategy, select the applicable corpus type: “Long Structured Documents,” “Heterogeneous Short Records,” or “Code or Hierarchical Specs.”

- **row1.** function-level or section-level chunking for code modules
- **row2.** tree-aware chunking that follows code or specification hierarchy
- **row3.** per-record chunking where each record is one chunk
- **row4.** semantic chunking along clause or paragraph boundaries
- **row5.** fixed-size chunking with overlap for short records of similar length
- **row6.** hierarchical chunking that mirrors document section structure

Chọn: Long Structured Documents / Heterogeneous Short Records / Code or Hierarchical Specs cho từng mệnh đề.

---

### Câu 85 (ghép Yes/No cho từng mệnh đề)

You are assessing retrieval-strategy claims used by a peer team.

For each claim, select Yes when it is generally accurate; otherwise, select No.

- **s1.** Dense vector retrieval is well suited to recovering paraphrased intent against unstructured text.
- **s2.** Sparse term-matching retrieval recovers exact terms (such as identifiers and rare tokens) more reliably than dense alone.
- **s3.** Structured query retrieval is the right fit for filter-and-aggregate workloads against a relational store with schema and indexes.
- **s4.** Hybrid retrieval is identical to dense-only retrieval and shares the same recall characteristics.
- **s5.** Random sampling of a data store is a sound retrieval strategy for production Q&A.

Chọn: Yes / No cho từng mệnh đề.

---

### Câu 87 (chọn 2)

You are assembling factors that should guide the selection among Model Context Protocol (MCP), direct API integration, and agent-to-agent handoff.

Which two factors should be included on the list? Each correct answer provides a complete solution. (Select two.)

Choose two

- A. Whether the vendor publishes detailed reference documentation for each candidate protocol.
- B. Whether the team has prior implementation experience with any of the candidate protocols.
- C. Whether the underlying transport supports encryption in transit between the integrated services.
- D. Whether the integration must be portable across multiple AI clients in the ecosystem.
- E. Whether the interaction is stateless and latency-sensitive or stateful and longer-running.

---

### Câu 88 (chọn 1)

You are choosing a protocol for one low-latency, stateless tool call from a Claude-based assistant to an internal pricing service that already offers a stable HTTP API.

Which integration mechanism is most appropriate?

- A. A direct API call to the existing endpoint with the appropriate scoped credentials.
- B. A long-lived stateful session protocol for a stateless single-call interaction.
- C. A bespoke streaming protocol layered over an unrelated asynchronous message bus.
- D. An agent-to-agent handoff that introduces another Claude-based agent in front of the pricing service.

---

### Câu 89 (chọn 2)

You are assessing an integration specification for security weaknesses.

Which two findings represent valid security gaps in the specification? Each correct answer provides a complete solution. (Select two.)

Choose two

- A. Tool calls execute server-side under a least-privilege service principal scoped to the requested action.
- B. Service credentials are placed in the prompt context, where they can leak into logs and traces.
- C. Role-based access control is enforced only at the response-rendering layer after the model accesses restricted data.
- D. Per-user OAuth tokens are exchanged with scope-restricted permissions and refreshed within the active session.
- E. Tool inputs and outputs are encrypted in transit using transport-layer security between services.

---

### Câu 103 (ghép Yes/No cho từng mệnh đề)

You are auditing a procurement-assistant agent whose defined responsibility is drafting purchase requests for review. For each currently configured tool, select Yes if it should remain after a least-privilege audit. Otherwise, select No if it should be removed.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

- **s1.** a read-only catalog lookup tool that returns vendor and SKU information
- **s2.** an inbox-send tool that emails purchase requests to vendors directly
- **s3.** a draft-write tool that creates purchase-request drafts in the review queue
- **s4.** a production-database admin tool unrelated to procurement
- **s5.** A read-only policy-document tool that returns the relevant procurement policies

Chọn: Yes / No cho từng mệnh đề.

---

### Câu 107 (chọn 1)

You support a team whose Claude Code sessions routinely load 60 or more MCP tools from numerous servers, exhausting the context budget before a session starts.

Which change most directly resolves this problem without removing capability?

- A. Enable Tool Search so tool definitions are deferred and discovered on demand rather than loaded into context upfront.
- B. Disable every MCP server in the configuration to free up context budget, accepting that the team loses all tool access and cannot perform any MCP-dependent task in the session.
- C. Increase the prompt’s verbosity with additional instructions and context, which consumes more of the context budget rather than reducing the tool-definition overhead causing the issue.
- D. Add additional MCP servers to give the team more capability, which increases rather than reduces the number of tool definitions loaded into the session’s context budget.

---

### Câu 128 (chọn 1)

A team exposes a customer-support agent that can read tickets, draft replies, issue refunds, and delete user accounts. Support staff only ever need to read tickets and draft replies. Applying least-privilege principles, which change best reduces risk?

- A. Add logging to the refund and delete tools so misuse can be audited later.
- B. Remove the refund and delete tools from the agent's configuration entirely.
- C. Keep all tools but add a confirmation prompt before refunds and deletions.
- D. Replace the agent with a larger model that follows instructions more reliably.

---

### Câu 132 (chọn 1)

A software vendor wants to build a RAG assistant over its own internal support-ticket archive (not the public web) and needs the same quality of source attribution that citation-grounded answers provide, without sending queries to an external search index.

Which feature fits this requirement?

- A. Web search tool, because it augments Claude's knowledge with current information regardless of where the documents are hosted.
- B. Web fetch, because retrieving full page content from specified URLs works equally well for private ticket archives.
- C. Search results, because it provides citation-quality source attribution for custom knowledge bases outside the public web.
- D. Code execution, because running retrieval scripts in a sandbox lets the model fetch and cite ticket content directly.

---

### Câu 143 (chọn 1)

A platform wants Claude to discover tools using an existing embeddings index rather than the built-in regex or BM25 matching, because tool descriptions are sparse but semantically related through the embedding space.

Which implementation matches this requirement?

- A. Build a custom tool that runs the embeddings search and returns tool_reference blocks in its tool_result for Claude to expand.
- B. Enable the built-in BM25 tool search variant, since BM25 ranking approximates embedding-based semantic similarity closely enough.
- C. Enable the built-in regex tool search variant and rely on broad wildcard patterns to approximate semantic matching.
- D. Disable tool search and load every tool definition up front so the embeddings index becomes unnecessary.

---

### Câu 144 (chọn 1)

A support-ticket assistant retrieves passages from a 500-document internal knowledge base for each incoming ticket and must cite the exact source passage in every reply, without re-sending the entire corpus on each request.

Which approach best matches this data shape and query pattern?

- A. Return the retrieved passages as search result content blocks from a retrieval tool, each carrying source and title metadata, so Claude generates natural citations per ticket.
- B. Upload all 500 documents as citable text documents in the system prompt so that Claude can reference any passage directly, and then instruct it to cite the source document and section for every reply.
- C. Concatenate the full corpus into a single long-context user message with all 500 documents separated by titles, then prompt Claude to extract the relevant passage and cite its source.
- D. Store the corpus in the memory tool by saving each document as a separate entry, configure assistant to load all entries before answering, and prompt it to cite source document for any retrieved passage.

---

### Câu 145 (chọn 1)

A team originally split their onboarding manual into fixed 500-character chunks with no overlap. They now find that many chunks begin or end mid-sentence, and answers near a chunk boundary are frequently missed because the relevant sentence is split across two separate embeddings.

Which chunking adjustment most directly addresses this specific failure?

- A. Split chunks along natural boundaries such as paragraphs or sections, and add a small overlap between adjacent chunks so boundary sentences appear intact in at least one chunk.
- B. Reduce the chunk size so each chunk contains exactly one sentence, splitting on punctuation such as periods or exclamation points, and drop the fixed character limit to prevent mid-sentence breaks.
- C. Remove overlap and set a smaller fixed chunk size, such as 250 characters, to lower the vector index count and accelerate semantic search without changing how sentences are split.
- D. Keep the fixed 500-character boundaries and increase the embedding model's context window so that each vector encodes more surrounding text, reducing missed answers near splits.

---

### Câu 146 (chọn 1)

An agent's project has accumulated a dozen skills, several of which perform side-effecting actions such as sending Slack messages or deleting stale branches. Reviewers notice Claude occasionally auto-triggers these side-effecting skills based on vague description matches, and want to reduce the agent's effective capability surface so these skills only run when a person explicitly invokes them.

What is the most direct fix?

- A. Set disable-model-invocation: true in the frontmatter of each side-effecting skill so Claude cannot select them automatically and only the user can invoke them with /name.
- B. Delete the skill descriptions from the frontmatter of each side-effecting skill so Claude has no basis for automatic matching and only the user can invoke those skills by name.
- C. Move the side-effecting skills into CLAUDE.md so they load as always-on context, which ensures Claude only uses them when the user explicitly invokes them by name in a request.
- D. Rewrite the instructions of each side-effecting skill to instruct Claude to ask for confirmation before performing the side effect, without modifying frontmatter fields.

---

### Câu 150 (chọn 1)

A team wants to lower per-request cost and latency for a chat feature without switching models or losing response quality on genuinely hard questions. They want the model itself to spend fewer tokens on easy turns while still reasoning thoroughly on complex ones.

Which lever should they reach for first?

- A. Lower the effort parameter for routine turns, since it reduces token spend while letting Claude think harder when warranted
- B. Disable prompt caching entirely, since removing all cached writes always guarantees the very lowest possible token count of all
- C. Force every request through the Message Batches API, since batch requests are billed at a flat discounted rate
- D. Set max_tokens to a small fixed value on all requests so Claude cannot generate long responses on hard questions

---

### Câu 158 (chọn 1)

A financial services customer's compliance team says every AI-generated answer referencing internal policy documents must point to the exact sentence it was drawn from, so auditors can verify the source without re-reading the whole document.

Which capability addresses this discovery finding?

- A. Citations, which let Claude reference the exact sentences and passages in source documents used to generate a response
- B. Search results, which enable natural citations for RAG applications by attaching proper source attribution to search results
- C. Token counting, which determines the number of tokens in a message before it is sent to Claude
- D. The Files API, which uploads and manages documents so they do not need to be re-sent with every request

---

### Câu 162 (chọn 1)

Your coding-agent product is exceeding its latency budget on Claude Opus 4.8. Before proposing a switch to a smaller model, a colleague suggests first tuning the effort parameter.

How should you frame this trade-off to the team?

- A. Adjusting effort trades intelligence for latency and cost within the same model; lowering it from the default may recover budget without the accuracy loss that comes from switching to a different, less capable model.
- B. The effort parameter governs only tool-call count per turn, not the model's raw inference latency, so the team should focus on switching to a smaller model that fits the latency budget for the coding-agent product.
- C. Effort on Claude Opus 4.8 can only be increased, never decreased, which prevents the team from lowering latency through this parameter; therefore, the migration to a model family that offers a tunable effort floor is the correct path to meet the latency budget.
- D. Effort tuning is only available via the Claude API, not in Claude Code, so the coding-agent product cannot lower latency this way; the team should switch to a model family with native effort controls in Claude Code.

---

## Đáp án

### Câu 3

**Đáp án: B**

Correct answer from the source:
B. Per-role allow-list of exactly the read-knowledge-base and write-draft-queue tools, enforced at the orchestration layer.

This is the strongest least-privilege design. The assistant receives access to only the two tools required for its defined responsibilities. Enforcing the allow-list at the orchestration layer provides a technical permission boundary rather than relying on the model's behavior.

_Giải thích từng phương án:_
- **a**: This does not follow the least-privilege principle because the assistant receives access to tools it does not need. Relying on the model to voluntarily avoid those tools is not an adequate security control.
- **b**: This is the strongest least-privilege design. The assistant receives access to only the two tools required for its defined responsibilities. Enforcing the allow-list at the orchestration layer provides a technical permission boundary rather than relying on the model's behavior.
- **c**: Although disabling all tools minimizes permissions, it also prevents the assistant from performing its required responsibilities. Least privilege means granting the minimum permissions necessary to accomplish the intended task, not removing necessary access.
- **d**: This still grants unnecessary access to tools outside the assistant's responsibilities. Least privilege requires permissions to be scoped to the specific capabilities the assistant actually needs.

---

### Câu 16

**Đáp án: B**

Correct answer from the source:
B. Apply progressive tool discovery so a curated initial subset is exposed and additional tools are loaded on demand based on the task.

Progressive tool discovery reduces the amount of tool information that must be loaded initially. A relevant subset can be exposed first, and additional tools can be discovered or loaded when the task requires them. This preserves broad capability while reducing initial token usage and latency.

_Giải thích từng phương án:_
- **a**: Increasing context capacity does not solve the underlying efficiency problem. Loading all 60 tool definitions on every request still consumes tokens and processing time, even when most tools are irrelevant to the current task.
- **b**: Progressive tool discovery reduces the amount of tool information that must be loaded initially. A relevant subset can be exposed first, and additional tools can be discovered or loaded when the task requires them. This preserves broad capability while reducing initial token usage and latency.
- **c**: Although this reduces token usage, it can restrict capability and prevent Claude from accessing tools required for a particular request. The selection should be task-relevant rather than an arbitrary fixed number.
- **d**: This adds another model call and therefore introduces additional latency and resource consumption. It also does not necessarily provide Claude with the precise tool definitions needed for reliable tool use.

---

### Câu 60

**Đáp án: D, E**

Correct answers from the source:
D. Add actor attribution to tool-call logs so each call records the initiating user identity.
E. Replace the shared API key with per-user Auth tokens carrying scope-restricted permissions.

D. This directly addresses the second finding. Recording the initiating user's identity with each tool call provides accountability, traceability, and useful audit information.

E. This directly addresses the first finding. Per-user, scope-restricted authentication provides individual accountability and supports least-privilege access instead of giving every user the same shared credential.

D = Add initiating-user attribution to tool-call logs.
E = Replace the shared API key with per-user, scope-restricted authentication tokens.

_Giải thích từng phương án:_
- **a**: Schema validation helps prevent malformed or unexpected outputs from being passed to downstream systems. It does not address shared credentials or missing user attribution in tool-call logs.
- **b**: RBAC at the retrieval layer is useful for preventing unauthorized access to retrieved information, but it does not directly resolve the two findings of shared API credentials and missing actor attribution.
- **c**: A server-side secret store improves credential handling and secret protection, but by itself it does not replace the shared API key with per-user authorization or provide attribution for tool calls.
- **d**: This directly addresses the second finding. Recording the initiating user's identity with each tool call provides accountability, traceability, and useful audit information.
- **e**: This directly addresses the first finding. Per-user, scope-restricted authentication provides individual accountability and supports least-privilege access instead of giving every user the same shared credential.

---

### Câu 62

**Đáp án: B**

Correct answer from the source:
B. At the retrieval layer, before any role-restricted content reaches the prompt-construction step or the model.

RBAC should be enforced before retrieval results are passed into the model context. The retrieval layer can verify the user's role and return only documents that the user is authorized to access.
This follows the principle of enforcing authorization at the data-access boundary, rather than relying on model behavior.

B = Enforce RBAC at the retrieval layer before unauthorized content can enter the model context.

_Giải thích từng phương án:_
- **a**: A system prompt is an instruction to the model, not an enforcement boundary. Relying on the model to follow access-control instructions could allow unauthorized content to enter the model context.
- **b**: RBAC should be enforced before retrieval results are passed into the model context. The retrieval layer can verify the user's role and return only documents that the user is authorized to access. This follows the principle of enforcing authorization at the data-access boundary, rather than relying on model behavior.
- **c**: Model refusal behavior is not an access-control mechanism. Authorization must be explicitly enforced by the application or retrieval layer.
- **d**: Post-filtering is too late. Unauthorized information may already have entered the model's context and influenced the generated response. Access control should occur before the content reaches the model.

---

### Câu 64

**Đáp án: C**

Correct answer from the source:
C. Categories 1 and 2 only, because they map to defined tasks and the agent’s regular hand-offs.

Agent tools should be limited to capabilities that support defined tasks and regular operational workflows. Required tools enable the agent’s intended work, and frequently used tools that reduce hand-offs improve its routine execution. Occasionally useful unrelated tools and speculative future tools do not justify current access and unnecessarily broaden the available tool set. OpenAI’s API supports constraining a model to a predefined set of allowed tools.

Learn more

---

### Câu 66

**Đáp án: B**

Correct answer from the source:
B. Reduce retrieval depth to the top-k passages that historically cover the answer, and cache stable system-prompt content.

Retrieving only the top-k passages that historically supply the needed information reduces retrieval work and the prompt context processed on each turn, while preserving routine-answer quality. Caching stable system-prompt content avoids reprocessing an unchanged prefix. Retrieval adds compute and round trips, and preserving cached context improves cache utilization.

Learn more

---

### Câu 72

**Đáp án: D, E**

Correct answers from the source:
D. Model identity and version on each turn are not recorded with the turn artifacts.
E. Request-scoped correlation identifiers do not propagate across agent and tool calls.

Model identity and version must be captured with each turn so behavior, latency, token usage, failures, and regressions can be attributed to the specific model configuration. Request-scoped correlation identifiers must propagate across agent and tool calls so their spans and telemetry remain connected within one distributed trace. OpenTelemetry defines GenAI model attributes and explains that context propagation enables correlation across distributed service boundaries.

Learn more

---

### Câu 74

**Đáp án: row1=C, row2=C, row3=B, row4=A, row5=B, row6=A**

Correct answers from the source:
function-level or section-level chunking for code modules — Code or Hierarchical Specs
tree-aware chunking that follows code or specification hierarchy — Code or Hierarchical Specs
per-record chunking where each record is one chunk — Heterogeneous Short Records
semantic chunking along clause or paragraph boundaries — Long Structured Documents
fixed-size chunking with overlap for short records of similar length — Heterogeneous Short Records
hierarchical chunking that mirrors document section structure — Long Structured Documents

Function-level and tree-aware boundaries preserve the logical hierarchy of source code and specifications. Per-record and fixed-size overlapping chunks suit short, independently meaningful records. Semantic paragraph/clause boundaries and document-section hierarchies preserve the context and structure of long documents.

---

### Câu 85

**Đáp án: s1=Yes, s2=Yes, s3=Yes, s4=No, s5=No**

Correct answers from the source:
Dense vector retrieval is well suited to recovering paraphrased intent against unstructured text. — Yes
Sparse term-matching retrieval recovers exact terms (such as identifiers and rare tokens) more reliably than dense alone. — Yes
Structured query retrieval is the right fit for filter-and-aggregate workloads against a relational store with schema and indexes. — Yes
Hybrid retrieval is identical to dense-only retrieval and shares the same recall characteristics. — No
Random sampling of a data store is a sound retrieval strategy for production Q&A. — No

Dense vector search captures semantic similarity, which supports paraphrase retrieval. Sparse lexical retrieval is strongest for exact strings, identifiers, and rare terms. Relational queries and indexes support deterministic filtering and aggregation. Hybrid retrieval combines sparse and dense approaches, giving it different retrieval and recall behavior from dense-only search. Random sampling provides no relevance guarantee, so it is not suitable for production question-answering retrieval.

---

### Câu 87

**Đáp án: D, E**

Correct answers from the source:
D. Whether the integration must be portable across multiple AI clients in the ecosystem.
E. Whether the interaction is stateless and latency-sensitive or stateful and longer-running.

Portability across multiple AI clients favors MCP because it provides a standardized client-server protocol that compatible hosts can use. Interaction lifecycle also determines the integration approach: direct APIs suit simple, low-latency request-response operations, while agent handoffs transfer control and preserve context for longer-running, stateful work between specialized agents.

Learn more

---

### Câu 88

**Đáp án: A**

Correct answer from the source:
A. A direct API call to the existing endpoint with the appropriate scoped credentials.

A direct call to the existing HTTP endpoint is the simplest and lowest-latency integration for a single stateless operation. Scoped credentials enforce least-privilege access, while a persistent session protocol, custom streaming layer, or intervening agent adds complexity and latency without serving a stated requirement. Claude supports client-side tool use, in which the application executes the tool call and returns its result.

Learn more

---

### Câu 89

**Đáp án: B, C**

Correct answers from the source:
B. Service credentials are placed in the prompt context, where they can leak into logs and traces.
C. Role-based access control is enforced only at the response-rendering layer after the model accesses restricted data.

Service credentials must not be included in prompt context because they can be exposed through logging and tracing. Authorization must be enforced before a model or tool accesses restricted data; response-layer-only RBAC allows unauthorized access to occur before rendering is blocked.

---

### Câu 103

**Đáp án: s1=Yes, s2=No, s3=Yes, s4=No, s5=Yes**

Correct answers from the source:
a read-only catalog lookup tool that returns vendor and SKU information — Yes
an inbox-send tool that emails purchase requests to vendors directly — No
a draft-write tool that creates purchase-request drafts in the review queue — Yes
a production-database admin tool unrelated to procurement — No
A read-only policy-document tool that returns the relevant procurement policies — Yes

Least privilege permits the read-only catalog and policy lookups needed to prepare compliant purchase-request drafts, plus the draft-write capability required to place drafts in the review queue. Direct vendor email sending exceeds the review-only responsibility, and unrelated production-database administration is unnecessary and overly privileged.

---

### Câu 107

**Đáp án: A**

Correct answer from the source:
A. Enable Tool Search so tool definitions are deferred and discovered on demand rather than loaded into context upfront.

Tool Search supports deferred loading, which prevents deferred MCP tool descriptions from entering the model’s initial context. The tools remain available and their definitions load on demand when discovered through search, reducing initial context overhead without removing MCP capability.

Learn more

---

### Câu 128

**Đáp án: B**

Correct answer from the source:
B. Remove the refund and delete tools from the agent's configuration entirely.

Least privilege means removing capabilities the role does not require, eliminating the attack surface rather than monitoring or guarding it. Logging (A) and confirmations (C) are detective/compensating controls, not removal of unnecessary privilege; model size (D) is unrelated to authorization scope.

---

### Câu 132

**Đáp án: C**

Correct answer from the source:
C. Search results, because it provides citation-quality source attribution for custom knowledge bases outside the public web.

Correct. Search results is built to enable natural citations for RAG applications, achieving web-search-quality citations for custom knowledge bases and internal tools.

_Giải thích từng phương án:_
- **a**: Incorrect. The web search tool augments Claude with public web content and is not the mechanism for attributing answers to a private, internal ticket archive.
- **b**: Incorrect. Web fetch retrieves content from specified URLs on the web; it is not designed to provide citation attribution over an internal, non-web knowledge base.
- **c**: Correct. Search results is built to enable natural citations for RAG applications, achieving web-search-quality citations for custom knowledge bases and internal tools.
- **d**: Incorrect. Code execution runs sandboxed code for analysis and file processing; it is not a citation or source-attribution feature for retrieval-augmented answers.

---

### Câu 143

**Đáp án: A**

Correct answer from the source:
A. Build a custom tool that runs the embeddings search and returns tool_reference blocks in its tool_result for Claude to expand.

Correct. A custom client-side tool search implementation can run any retrieval method, including embeddings, and return standard tool_result content with tool_reference blocks, which the API expands into full tool definitions.

_Giải thích từng phương án:_
- **a**: Correct. A custom client-side tool search implementation can run any retrieval method, including embeddings, and return standard tool_result content with tool_reference blocks, which the API expands into full tool definitions.
- **b**: BM25 is a term-frequency-based lexical ranking method, not a true semantic embedding similarity search, so it would not reproduce the intended embeddings-based matching.
- **c**: Regex matching operates on literal patterns against names and descriptions and cannot capture semantic relationships between sparse, differently worded tool descriptions.
- **d**: Loading every definition up front abandons retrieval entirely and reintroduces the context bloat problem that made an embeddings-based discovery approach necessary.

---

### Câu 144

**Đáp án: A**

Correct answer from the source:
A. Return the retrieved passages as search result content blocks from a retrieval tool, each carrying source and title metadata, so Claude generates natural citations per ticket.

Correct. This approach uses a retrieval tool to dynamically fetch only relevant passages per query, with each result block including source and title metadata. This enables Claude to generate natural citations without resending the entire corpus, which is efficient and aligns with the need for exact source passage citations.

_Giải thích từng phương án:_
- **a**: Correct. This approach uses a retrieval tool to dynamically fetch only relevant passages per query, with each result block including source and title metadata. This enables Claude to generate natural citations without resending the entire corpus, which is efficient and aligns with the need for exact source passage citations.
- **b**: Incorrect. Uploading all 500 documents in the system prompt sends the full corpus with every request, defeating the purpose of avoiding corpus resending. It also wastes context on irrelevant passages, making it inefficient for a repeated ticket-answering workflow.
- **c**: Incorrect. Concatenating the full corpus into a long user message per request is costly in terms of tokens and degrades accuracy as context grows. It skips the targeted retrieval step that efficiently supplies only relevant passages, which is what this query pattern requires.
- **d**: Incorrect. The memory tool is intended for Claude to persist notes across conversation turns, not as a document retrieval index. Storing each document as a memory entry and loading all entries for each query is inefficient and does not support targeted retrieval with source metadata for citations.

---

### Câu 145

**Đáp án: A**

Correct answer from the source:
A. Split chunks along natural boundaries such as paragraphs or sections, and add a small overlap between adjacent chunks so boundary sentences appear intact in at least one chunk.

Correct. Chunking on natural document boundaries such as paragraphs or sections, combined with a small overlap, ensures that sentences near chunk edges appear intact in at least one chunk. This directly addresses the problem of split-sentence retrieval failures.

_Giải thích từng phương án:_
- **a**: Correct. Chunking on natural document boundaries such as paragraphs or sections, combined with a small overlap, ensures that sentences near chunk edges appear intact in at least one chunk. This directly addresses the problem of split-sentence retrieval failures.
- **b**: Incorrect. Reducing chunks to single sentences by splitting on punctuation eliminates mid-sentence breaks, but loses the surrounding context necessary for accurate retrieval. Additionally, multi-sentence ideas are still separated across chunks, which can degrade answer completeness.
- **c**: Incorrect. Removing overlap and using smaller fixed-size chunks increases the likelihood that a relevant sentence will be split across a chunk boundary. This strategy worsens the original problem rather than resolving it.
- **d**: Incorrect. Increasing the embedding model's context window does not change where the pipeline cuts text; with fixed 500-character boundaries, sentences near the cuts remain split. The retrieval misses at boundaries persist regardless of the model's capacity.

---

### Câu 146

**Đáp án: A**

Correct answer from the source:
A. Set disable-model-invocation: true in the frontmatter of each side-effecting skill so Claude cannot select them automatically and only the user can invoke them with /name.

Correct. Setting `disable-model-invocation: true` in the frontmatter hides the skill from Claude's automatic selection, so it cannot be triggered by vague description matches. The skill becomes accessible only when a user explicitly invokes it with `/name`, thus reducing the effective capability surface as intended.

_Giải thích từng phương án:_
- **a**: Correct. Setting `disable-model-invocation: true` in the frontmatter hides the skill from Claude's automatic selection, so it cannot be triggered by vague description matches. The skill becomes accessible only when a user explicitly invokes it with `/name`, thus reducing the effective capability surface as intended.
- **b**: Incorrect. Deleting skill descriptions may prevent automatic matching, but skills also rely on descriptions for proper discovery and correct invocation by users. This approach is not the documented method for controlling automatic model invocation and could lead to confusion or broken workflows.
- **c**: Incorrect. Moving skills into `CLAUDE.md` would load them as always-on context in every session, meaning Claude could still act on them without an explicit user request, potentially increasing the effective capability surface rather than reducing it.
- **d**: Incorrect. Adding instructions to ask for confirmation does not prevent Claude from auto-triggering the skill based on description matches; the skill may still be activated automatically, only then prompting for confirmation. This does not restrict invocation to explicit user commands.

---

### Câu 150

**Đáp án: A**

Correct answer from the source:
A. Lower the effort parameter for routine turns, since it reduces token spend while letting Claude think harder when warranted

Correct. The effort parameter is described as a behavioral signal that trades thoroughness for token efficiency across text, tool calls, and thinking, within a single model. At lower effort, Claude still thinks on sufficiently difficult problems but spends fewer tokens on simpler ones, which is exactly the described goal.

_Giải thích từng phương án:_
- **a**: Correct. The effort parameter is described as a behavioral signal that trades thoroughness for token efficiency across text, tool calls, and thinking, within a single model. At lower effort, Claude still thinks on sufficiently difficult problems but spends fewer tokens on simpler ones, which is exactly the described goal.
- **b**: Cache writes do cost more than base input, but cache reads cost 90% less; disabling caching entirely removes the possibility of cheap cache reads and would generally increase, not decrease, cost for any repeated content.
- **c**: The Batch API requires asynchronous processing without immediate responses, which is incompatible with an interactive chat feature, and it does not adapt token spend to per-turn difficulty.
- **d**: A small fixed max_tokens risks truncating responses on genuinely hard questions where more output is needed, directly conflicting with the requirement to preserve quality on complex turns.

---

### Câu 158

**Đáp án: A**

Correct answer from the source:
A. Citations, which let Claude reference the exact sentences and passages in source documents used to generate a response

Correct. Citations is documented as grounding responses in source documents with references to the exact sentences and passages used, matching the auditability requirement described.

_Giải thích từng phương án:_
- **a**: Correct. Citations is documented as grounding responses in source documents with references to the exact sentences and passages used, matching the auditability requirement described.
- **b**: Incorrect. Search results attaches source attribution specifically for RAG applications built around a search tool, which is a narrower fit than directly citing provided internal policy documents.
- **c**: Incorrect. Token counting measures message size before sending; it has no role in producing verifiable source references for auditors.
- **d**: Incorrect. The Files API avoids re-uploading documents across requests but does not itself produce sentence-level source references in responses.

---

### Câu 162

**Đáp án: A**

Correct answer from the source:
A. Adjusting effort trades intelligence for latency and cost within the same model; lowering it from the default may recover budget without the accuracy loss that comes from switching to a different, less capable model.

Correct. Tuning the effort parameter directly trades off intelligence, latency, and cost within the same model; lowering effort from the default can bring latency back within budget while avoiding the accuracy degradation that typically comes from moving to a less capable model. This approach leverages the existing model's strengths with a controlled trade-off.

_Giải thích từng phương án:_
- **a**: Correct. Tuning the effort parameter directly trades off intelligence, latency, and cost within the same model; lowering effort from the default can bring latency back within budget while avoiding the accuracy degradation that typically comes from moving to a less capable model. This approach leverages the existing model's strengths with a controlled trade-off.
- **b**: Incorrect. The effort parameter actually controls reasoning depth and token usage, which directly influences raw inference latency, not just the number of tool calls. It is a global control over model intelligence, so adjusting it can meaningfully reduce latency without immediately resorting to a model switch.
- **c**: Incorrect. The effort parameter can be set to levels lower than the default, allowing latency to be reduced on Opus 4.8. There is no restriction preventing decreases; thus, tuning effort is a viable first step before considering model migration.
- **d**: Incorrect. Effort tuning is available across all surfaces, including Claude Code and the API. The coding-agent product can adjust effort in both environments, so the option's assertion that it's API-only is false, making a switch unnecessary on these grounds.

---
