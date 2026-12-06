---
title: "CCAR-P · D2 · 19 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D2 Model, prompt, context · 19 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình phân loại các câu D2 theo nội dung, đối chiếu phạm vi D2 trong [CCAR-P.md](../../exams/CCAR-P.md). Số câu dưới đây là **số thứ tự trong bộ 166 câu**. Các domain khác: D1 xem [ccar-p-d1-cau-hoi-thi.md](ccar-p-d1-cau-hoi-thi.md).

**Cách làm:** ghi đáp án ra giấy cho cả 19 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 5 (chọn 1)

You are designing a content moderation classifier that processes high volumes of user-generated comments under a tight per-message latency budget using well-defined classification labels.
Which model selection best aligns with the workload?

- A. Sonnet, because larger general-purpose models are preferred even when workload latency requirements are strict.
- B. Haiku, because its latency and cost profile align with high-volume classification workloads that require limited reasoning depth.
- C. Sonnet with extended thinking enabled, because deeper reasoning should be applied to every moderation request to improve edge-case handling.
- D. Opus, because every moderation decision requires maximum reasoning depth regardless of classification complexity.

---

### Câu 8 (chọn 1)

A technical team is debating whether to implement a new capability for generating regulatory filings from internal data as a Claude Skill or as an MCP server. The capability requires a fixed authoring procedure with embedded examples, does not need to call live external systems, and must be portable across three Claude deployments: claude.ai, an internal API integration, and Claude Code.
Which factor most strongly favors implementing the capability as a Skill?

- A. The capability needs to query a live database for the most recent regulatory filings.
- B. The capability requires direct authentication against the corporate identity provider.
- C. The capability is procedural knowledge with no live external-system calls required.
- D. The capability must also be callable from a developer's command-line interface.

---

### Câu 25 (chọn 1)

A document analysis service processes legal filings averaging 80,000 tokens each. Each filing is queried by attorneys an average of 14 times during a case. The current architecture sends the full filing on every query.
The CFO has asked you to reduce per-query costs while preserving response quality. The security officer requires that filing contents not be stored outside Fabrikam's tenancy.
Which optimization approach should you recommend?

- A. Summarize each filing once at intake and run all subsequent queries against the summary.
- B. Cache the filing as the prompt prefix for reuse across the 14 queries per case.
- C. Index filings in a vector store and retrieve only the relevant passages per query.
- D. Move the workload to a smaller Claude model to reduce the per-token cost paid.

---

### Câu 46 (chọn 2)

The compliance team has authored a regulatory disclosure procedure that must be applied identically across customer service, sales, and onboarding workflows. The procedure changes when regulators issue updates, currently four to six times per year. You are designing how the procedure will be packaged for use by Claude across all three workflows.
Which two design decisions should you include? (Select two.)
Each correct answer presents part of the solution.

- A. Package the procedure as a Claude Skill owned directly by the compliance team.
- B. Embed the procedure text into each workflow's system prompt at integration time.
- C. Store the procedure in a shared retrieval corpus accessed by all three workflows.
- D. Have each workflow team rewrite the procedure for its own context.
- E. Reference the same Claude Skill from all three workflow integrations.

---

### Câu 70 (chọn 2)

You are choosing a model for a new production workload and must complete the upstream steps before empirically testing candidate models.

Which two steps must be completed BEFORE testing a representative sample on a candidate model? Each correct answer is part of the solution. (Select two.)

Choose two

- A. Select the lightest model that consistently meets the quality bar across the sample.
- B. Retest the model choice when a new model version becomes available.
- C. Choose a candidate model based on the requirements profile and known capabilities.
- D. Define the quality bar, latency tolerance, and expected volume for the workload.
- E. Sign off the production rollout plan with the platform and security teams.

---

### Câu 71 (ghép Yes/No cho từng mệnh đề)

You are evaluating model-selection claims used by a peer team.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

- **s1.** Heavier-reasoning models typically consume more of the rate limit and run more slowly than lighter models on the same input.
- **s2.** A representative-sample evaluation on the target workload is the right basis for confirming a model selection.
- **s3.** The most capable model is always the right choice regardless of the workload profile.
- **s4.** Tiered routing can serve routine traffic with a lighter model while reserving a heavier model for traffic that needs its capability.
- **s5.** Selecting a model based on which version was most recently announced is the right basis for production decisions.

Chọn: Yes / No cho từng mệnh đề.

---

### Câu 80 (chọn 1)

You are creating a prompt for a ticket-triage classifier with thirty clearly defined categories and clear descriptions of each category in the prompt.

Which technique is the most appropriate starting point?

- A. A chain-of-thought prompt for a routing decision that does not require multi-step reasoning.
- B. A zero-shot prompt that specifies the categories with their descriptions and the required output format.
- C. A prompt that demands the model invent new categories when the supplied ones do not fit.
- D. A prompt with no category descriptions, expecting the model to infer the category set.

---

### Câu 84 (ghép Yes/No cho từng mệnh đề)

You are assessing prompting claims in a peer’s design document.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

- **s1.** Zero-shot is appropriate as a starting point for closed-set classification when categories and descriptions are provided in the prompt.
- **s2.** Adding a few-shot example set with exact field names anchors output formatting on extraction tasks.
- **s3.** Chain-of-thought should be the default on every task regardless of complexity.
- **s4.** Leading-question framing is best mitigated by asking for an even-handed comparison with stated criteria.
- **s5.** Behavioral differences across model versions can be ignored once a prompt has been validated on one version.

Chọn: Yes / No cho từng mệnh đề.

---

### Câu 117 (chọn 1)

You are reviewing a peer's draft system prompt containing conflicting instructions: one section says never to speculate beyond the supplied source, while another instructs the model to confidently fill in any gaps.

Which response is most appropriate?

- A. Add a priority instruction directing the model to evaluate all instructions and apply whichever appears most contextually appropriate on each request.
- B. Remove or rewrite the gap-filling instruction so the prompt consistently constrains the model to source-supported content.
- C. Increase temperature so output randomness masks the contradiction.
- D. Keep both instructions and rely on the model to decide which one to follow on each request.

---

### Câu 124 (ghép Yes/No cho từng mệnh đề)

You are categorizing token-management tactics by the request-lifecycle stage at which each applies.

For each tactic, select its applicable request-lifecycle stage.

- **row1.** Persist the validated output for downstream consumption and audit.
- **row2.** Order the prompt sections so cacheable content sits before per-request content.
- **row3.** Summarize prior conversation history when full history is no longer needed.
- **row4.** Validate the model's structured output against the expected schema.
- **row5.** Move stable repeated content into a cacheable prefix at the head of the prompt.
- **row6.** Trim retrieved passages to spans relevant to the user's question.

Chọn: Input Preparation / Prompt Construction / Output Handling cho từng mệnh đề.

---

### Câu 129 (chọn 1)

An application sends the same 8,000-token system prompt and policy document on every request, followed by a short, varying user message. Latency and cost are both concerns. Which optimization most directly addresses both?

- A. Truncate the policy document to the first 1,000 tokens.
- B. Switch to the smallest available model regardless of task fit.
- C. Place the static system prompt and policy before the dynamic content and enable prompt caching.
- D. Move the policy document into a few-shot example block.

---

### Câu 133 (chọn 2)

A long-running autonomous coding agent needs two things in its architecture: automatically clearing stale tool results from context as a session approaches the token limit, and retaining key project facts across separate sessions run days apart. Select all components that correctly satisfy these two needs.

- A. Context editing, which supports clearing tool results automatically as a conversation approaches the token limit
- B. The memory tool, which lets Claude store and retrieve information across separate conversations over time
- C. Fine-grained tool streaming, which reduces latency by streaming tool parameters without JSON buffering
- D. Compaction, positioned as the sole mechanism that fully replaces context editing for long-running sessions
- E. Code execution, which runs code in a sandboxed container for data analysis and file processing tasks
- F. The Files API, which lets uploaded documents be referenced repeatedly without re-uploading their content

---

### Câu 137 (chọn 1)

A manufacturing client wants a Claude-based quality-inspection assistant that repeatedly analyzes the same reference specification documents alongside new inspection reports throughout the day. The client's stated goal is to reduce redundant token spend on the unchanging reference material while keeping individual inspection turnaround fast.

Which architectural choice best serves this efficiency and cost goal?

- A. Use prompt caching so the unchanging reference specification is cached and reused across requests, cutting cost and latency
- B. Move the entire workload to the Message Batches API so all inspection reports are processed together once per day
- C. Increase the effort parameter to xhigh on every inspection request so Claude reasons more thoroughly each time
- D. Re-upload the full reference specification as plain text in every single request to guarantee the model always has the latest version

---

### Câu 140 (chọn 1)

A team is building an English-to-Spanish translation feature that will be called repeatedly with different user-submitted text. They want to keep the instructional wording consistent across calls while making it easy to swap in new text and track changes to the instructions separately from the text being translated.

Which approach best fits this goal?

- A. Define a prompt template with the fixed instruction text and a placeholder such as {{text}}, substituting only the variable content on each call while the surrounding instructions stay constant.
- B. Regenerate the complete translation prompt on every call by constructing the instruction string dynamically with the user's text, ensuring that each request carries an up-to-date version of the wording.
- C. Store the entire prompt containing the fixed instructions and the user's text as one static string, editing the string by hand for each new translation request so the prompt is always up to date.
- D. Send the fixed instruction text and the user's text to the model in two separate API calls, then concatenate the responses, placing the translation after the instruction output to form the final result.

---

### Câu 141 (chọn 1)

An agent runs long tool-use loops involving dozens of file reads per session. The team wants old tool results automatically cleared once input tokens exceed 30,000, while always preserving the 3 most recent tool exchanges and never clearing results from the web_search tool.

Which context_management configuration achieves this?

- A. Configure a clear_tool_uses_20250919 edit with trigger set to 30000 input tokens, keep 3 tool uses, exclude_tools set to web_search.
- B. A clear_thinking_20251015 edit with trigger set to 30000 input tokens, keep set to 3 thinking turns, and exclude_tools set to web_search should be used.
- C. A clear_tool_uses_20250919 edit with trigger set to tool_uses 30000, with no keep value explicitly set, and with no exclude_tools value explicitly set.
- D. A clear_tool_uses_20250919 edit with trigger set to 30000 input tokens, keep set to 3 tool uses, and exclude_tools set to file_read should be used.

---

### Câu 149 (chọn 3)

An agentic coding assistant runs long sessions that accumulate hundreds of tool calls, and the conversation regularly approaches the model's context window limit before the task is finished. Engineers want strategies that let the session continue productively without losing critical state.

Which approaches address this goal?

- A. Enable server-side compaction so earlier turns are automatically summarized once the conversation nears the context window limit
- B. Configure context editing to clear old tool results once a token threshold is reached, keeping only recent tool use/result pairs
- C. Use the memory tool to persist critical state to durable storage before old context is cleared, so a session recovers quickly
- D. Lower the effort parameter to low so Claude generates shorter replies, preventing the context window from ever filling up
- E. Switch the session to the Message Batches API so each turn runs as an independent asynchronous request with fresh context
- F. Increase the effort parameter to max so Claude reasons more thoroughly and needs fewer total turns to finish the task

---

### Câu 154 (chọn 1)

A compliance analyst asks Claude to review a 40-page vendor contract and flag every clause that conflicts with the company's data-retention policy. In early testing, Claude cites clause numbers and language that do not actually appear in the contract.

Which prompting change is most effective at grounding the review in the actual document text for this kind of long-document task?

- A. Ask Claude to answer using its general knowledge of standard contract clauses instead of the specific text, since standard clauses are usually representative
- B. Instruct Claude to summarize the entire contract into three paragraphs first, then perform the compliance analysis using only that summary as its source
- C. Reduce the max_tokens parameter for the response so Claude produces a shorter, more focused answer that is less likely to drift from the source contract
- D. Instruct Claude to first extract exact, word-for-word quotes relevant to data retention, and only then analyze compliance by referencing those extracted quotes

---

### Câu 157 (chọn 3)

A solutions architect is running the first discovery session with a new prospect before recommending any specific Claude model.

According to Anthropic's model-selection guidance, which factors should the architect establish as key criteria during this session?

- A. The specific capabilities the model must have to meet the prospect's needs
- B. How quickly the model must respond within the prospect's application
- C. The prospect's available budget for development and production usage
- D. The exact number of employees currently working in the prospect's IT department
- E. Which social media platforms the prospect uses for customer marketing
- F. The version number of the prospect's internal ticketing software

---

### Câu 161 (chọn 1)

A team is documenting the caching architecture for a service where the same large system prompt and tool definitions are sent with nearly every request. The implementation guidance needs to explain how to cut repeated processing cost and latency for that static content.

What should the guidance recommend?

- A. Mark the reusable system prompt and tool definitions as cached blocks so repeated requests reuse the prefix instead of reprocessing it.
- B. Increase the context window to 1M tokens so the large system prompt fits entirely without ever needing to be truncated across requests.
- C. Move the system prompt into the Files API so it uploads once and Claude re-reads it fresh from storage on every single request.
- D. Enable batch processing so every request carrying the large system prompt is queued and billed at half price automatically.

---

## Đáp án

### Câu 5

**Đáp án: B**

Correct answer from the source:
B. Haiku, because its latency and cost profile align with high-volume classification workloads that require limited reasoning depth.

Haiku is well suited to fast, high-volume workloads where the task is clearly defined and does not require extensive reasoning. Its efficiency helps meet strict latency requirements while controlling resource consumption.

_Giải thích từng phương án:_
- **a**: Sonnet provides strong general-purpose capabilities, but this workload emphasizes high volume, low latency, and well-defined classification tasks. A lighter model is generally a better fit when deep reasoning is not required.
- **b**: Haiku is well suited to fast, high-volume workloads where the task is clearly defined and does not require extensive reasoning. Its efficiency helps meet strict latency requirements while controlling resource consumption.
- **c**: Extended Thinking adds deeper reasoning but can increase latency and resource consumption. Applying it to every high-volume classification request is unnecessary when the labels and task are already well defined.
- **d**: Maximum reasoning capability is not required for every moderation task. Using a highly capable model for simple, high-volume classification can result in unnecessary cost and latency.

---

### Câu 8

**Đáp án: C**

Correct answer from the source:
C. The capability is procedural knowledge with no live external-system calls required.

This is the strongest reason to choose a Skill. Skills are well suited to reusable procedures, instructions, examples, and domain-specific workflows that Claude can apply when relevant. Since this capability does not need to call live external systems, an MCP server is unnecessary.

_Giải thích từng phương án:_
- **a**: A capability that needs to interact with a live external system is better suited to an MCP-based integration. MCP is designed to connect Claude with external tools, services, and data sources.
- **b**: Direct authentication and integration with enterprise systems are characteristics that favor an MCP server or another external integration, rather than a Skill focused on procedural knowledge.
- **c**: This is the strongest reason to choose a Skill. Skills are well suited to reusable procedures, instructions, examples, and domain-specific workflows that Claude can apply when relevant. Since this capability does not need to call live external systems, an MCP server is unnecessary.
- **d**: Being usable from Claude Code does not by itself make MCP the better choice. The key distinction is whether the capability primarily provides procedural knowledge or requires external tools and system access.

---

### Câu 25

**Đáp án: B**

Correct answer from the source:
B. Cache the filing as the prompt prefix for reuse across the 14 queries per case.

Caching the repeated filing content as a prompt prefix can reduce the cost associated with repeatedly processing the same large context. Since the same 80,000-token filing is reused across approximately 14 queries, caching is particularly valuable. The implementation can also be designed to keep the filing within Fabrikam's controlled environment and approved data-handling boundaries.

_Giải thích từng phương án:_
- **a**: Summarizing the filing once can reduce the amount of context used later, but it may discard important legal details needed for subsequent attorney questions. For legal filings, losing precise language or specific clauses can reduce response quality.
- **b**: Caching the repeated filing content as a prompt prefix can reduce the cost associated with repeatedly processing the same large context. Since the same 80,000-token filing is reused across approximately 14 queries, caching is particularly valuable. The implementation can also be designed to keep the filing within Fabrikam's controlled environment and approved data-handling boundaries.
- **c**: Retrieval can reduce the amount of context sent for each query, but it requires storing and indexing the filing content in a vector store. Given the explicit requirement that filing contents not be stored outside Fabrikam's tenancy, an externally hosted vector store would be unsuitable unless it is explicitly within the required tenancy and security boundary.
- **d**: A smaller model may reduce cost, but it could also affect response quality, especially for complex legal-document analysis. The requirement specifically calls for preserving quality, so reducing model capability is not the most direct optimization.

---

### Câu 46

**Đáp án: A, E**

Correct answers from the source:
A. Package the procedure as a Claude Skill owned directly by the compliance team.
E. Reference the same Claude Skill from all three workflow integrations.

A. A Claude Skill is well suited for reusable, procedural knowledge that needs to be applied consistently across multiple workflows. Having the compliance team own the Skill also creates a clear governance and maintenance owner, which is especially important because the procedure changes several times per year.

E. Referencing the same Skill across all three workflows ensures that they use a common, centrally maintained procedure. When compliance updates the Skill, the change can be managed in one place rather than manually updating three separate system prompts.

A = Package the procedure as a compliance-owned Claude Skill.
E = Reference the same Skill from all three workflow integrations.

_Giải thích từng phương án:_
- **a**: A Claude Skill is well suited for reusable, procedural knowledge that needs to be applied consistently across multiple workflows. Having the compliance team own the Skill also creates a clear governance and maintenance owner, which is especially important because the procedure changes several times per year.
- **b**: Embedding the procedure separately into every workflow creates duplication and maintenance overhead. Each update would need to be propagated across multiple integrations, increasing the risk that one workflow uses an outdated version.
- **c**: A shared retrieval corpus can be useful for retrieving reference information, but this scenario involves a specific, repeatable procedure that must be consistently applied. Packaging it as a reusable Skill provides a more appropriate mechanism for procedural guidance.
- **d**: Rewriting the procedure independently introduces inconsistency and governance risk. The requirement is that the same regulatory procedure be applied identically across all three workflows.
- **e**: Referencing the same Skill across all three workflows ensures that they use a common, centrally maintained procedure. When compliance updates the Skill, the change can be managed in one place rather than manually updating three separate system prompts.

---

### Câu 70

**Đáp án: C, D**

Correct answers from the source:
C. Choose a candidate model based on the requirements profile and known capabilities.
D. Define the quality bar, latency tolerance, and expected volume for the workload.

A candidate model should be selected using the workload’s defined requirements—required output quality, latency tolerance, and expected volume—together with known model capabilities. A representative evaluation is performed after those criteria and an initial candidate are established. Selecting the lightest model that passes the evaluation, retesting new versions, and obtaining rollout approval are subsequent activities.

Learn more

---

### Câu 71

**Đáp án: s1=Yes, s2=Yes, s3=No, s4=Yes, s5=No**

Correct answers from the source:
Heavier-reasoning models typically consume more of the rate limit and run more slowly than lighter models on the same input. — Yes
A representative-sample evaluation on the target workload is the right basis for confirming a model selection. — Yes
The most capable model is always the right choice regardless of the workload profile. — No
Tiered routing can serve routine traffic with a lighter model while reserving a heavier model for traffic that needs its capability. — Yes
Selecting a model based on which version was most recently announced is the right basis for production decisions. — No

Higher reasoning effort trades increased latency and token use for deeper reasoning, so it can consume more rate-limit capacity. Model selection should be confirmed through evaluations that represent the production workload and its quality, latency, and cost requirements. The most capable model is not invariably appropriate: smaller models can be better for cost-sensitive or latency-sensitive routine work. Tiered routing appropriately directs simple requests to a lighter model and reserves a stronger model for complex requests. Announcement recency does not establish production suitability; measured performance on the target workload does.

Learn more

---

### Câu 80

**Đáp án: B**

Correct answer from the source:
B. A zero-shot prompt that specifies the categories with their descriptions and the required output format.

For classification against a fixed taxonomy, a zero-shot prompt should state the allowed categories, define them clearly, and specify the required response format. This grounds the model in the intended label set and produces consistent, machine-readable routing decisions.

---

### Câu 84

**Đáp án: s1=Yes, s2=Yes, s3=No, s4=Yes, s5=No**

Correct answers from the source:
Zero-shot is appropriate as a starting point for closed-set classification when categories and descriptions are provided in the prompt. — Yes
Adding a few-shot example set with exact field names anchors output formatting on extraction tasks. — Yes
Chain-of-thought should be the default on every task regardless of complexity. — No
Leading-question framing is best mitigated by asking for an even-handed comparison with stated criteria. — Yes
Behavioral differences across model versions can be ignored once a prompt has been validated on one version. — No

Zero-shot classification works when labels and their definitions are clearly specified. Few-shot examples with exact schema fields reinforce the desired extraction format. Chain-of-thought should be applied only when useful for the task, not as a blanket default. Neutral comparisons with explicit criteria counter leading framing. Model behavior can vary by version, so prompts require validation after version changes.

---

### Câu 117

**Đáp án: B**

Correct answer from the source:
B. Remove or rewrite the gap-filling instruction so the prompt consistently constrains the model to source-supported content.

System prompts should give consistent, unambiguous instructions. Removing or rewriting the instruction to fill gaps ensures the model does not invent unsupported information and remains constrained to content supported by the supplied source.

---

### Câu 124

**Đáp án: row1=C, row2=B, row3=A, row4=C, row5=B, row6=A**

Correct answers from the source:
Persist the validated output for downstream consumption and audit. — Output Handling
Order the prompt sections so cacheable content sits before per-request content. — Prompt Construction
Summarize prior conversation history when full history is no longer needed. — Input Preparation
Validate the model's structured output against the expected schema. — Output Handling
Move stable repeated content into a cacheable prefix at the head of the prompt. — Prompt Construction
Trim retrieved passages to spans relevant to the user's question. — Input Preparation

Input preparation reduces or condenses conversation and retrieved context before it is assembled. Prompt construction determines the ordering and stable cacheable prefix of the prompt. Output handling validates generated structured data and persists validated results for downstream use and auditing.

Learn more

---

### Câu 129

**Đáp án: C**

Correct answer from the source:
C. Place the static system prompt and policy before the dynamic content and enable prompt caching.

Ordering stable content first and enabling prompt caching lets repeated prefixes be reused, reducing both time-to-first-token and per-request cost without discarding required context. Truncation (A) loses needed policy; downsizing blindly (B) risks quality; relocating to few-shot (D) does not create a cacheable, reusable prefix.

---

### Câu 133

**Đáp án: A, B**

Correct answers from the source:
A. Context editing, which supports clearing tool results automatically as a conversation approaches the token limit
B. The memory tool, which lets Claude store and retrieve information across separate conversations over time

A. Correct. Context editing is documented as supporting automatic clearing of tool results when approaching token limits, directly addressing the first need in the scenario.

B. Correct. The memory tool is documented as enabling Claude to store and retrieve information across conversations, building knowledge over time, which addresses retaining facts across separate sessions.

_Giải thích từng phương án:_
- **a**: Correct. Context editing is documented as supporting automatic clearing of tool results when approaching token limits, directly addressing the first need in the scenario.
- **b**: Correct. The memory tool is documented as enabling Claude to store and retrieve information across conversations, building knowledge over time, which addresses retaining facts across separate sessions.
- **c**: Incorrect. Fine-grained tool streaming reduces latency for large tool-call parameters; it has no role in clearing stale context or retaining cross-session facts.
- **d**: Incorrect. Compaction summarizes conversation history automatically, but it is a distinct, separate feature from context editing, not a replacement that makes context editing unnecessary.
- **e**: Incorrect. Code execution runs sandboxed code for analysis tasks; it does not manage context size or persist facts across sessions.
- **f**: Incorrect. The Files API avoids re-uploading document content across requests, which is useful but does not clear stale tool results or persist project facts across separate sessions.

---

### Câu 137

**Đáp án: A**

Correct answer from the source:
A. Use prompt caching so the unchanging reference specification is cached and reused across requests, cutting cost and latency

Correct. Prompt caching is designed exactly for this pattern: providing Claude with recurring background context, such as an unchanging reference document, so subsequent requests reduce both cost and latency instead of reprocessing the same content each time.

_Giải thích từng phương án:_
- **a**: Correct. Prompt caching is designed exactly for this pattern: providing Claude with recurring background context, such as an unchanging reference document, so subsequent requests reduce both cost and latency instead of reprocessing the same content each time.
- **b**: Batch processing trades same-day turnaround for cost savings on non-urgent work, which conflicts with the client's requirement to keep individual inspection turnaround fast throughout the day.
- **c**: Raising the effort parameter increases reasoning depth and token usage per request, which adds cost rather than reducing the redundant token spend the client wants to cut.
- **d**: Re-uploading the full reference document in every request is the exact redundant-token pattern the client wants eliminated, and it neither reduces cost nor improves turnaround.

---

### Câu 140

**Đáp án: A**

Correct answer from the source:
A. Define a prompt template with the fixed instruction text and a placeholder such as {{text}}, substituting only the variable content on each call while the surrounding instructions stay constant.

Correct. A prompt template separates fixed instructions from variable placeholders like {{text}}. This keeps the instructional wording consistent across calls, lets the variable content change per request, and makes it straightforward to version and track the fixed portion independently of what's being translated.

_Giải thích từng phương án:_
- **a**: Correct. A prompt template separates fixed instructions from variable placeholders like {{text}}. This keeps the instructional wording consistent across calls, lets the variable content change per request, and makes it straightforward to version and track the fixed portion independently of what's being translated.
- **b**: Incorrect. Regenerating the complete prompt including instructions on every call defeats the goal of keeping instructional wording consistent, because the surrounding text may drift. It also makes it harder to track changes to the instructions independently from the user's text.
- **c**: Incorrect. Storing the entire prompt as one static string and editing it by hand conflates fixed instructions with variable content, making it error-prone and hard to test edge cases. This approach does not allow tracking instruction changes separately from the translated text.
- **d**: Incorrect. Splitting into two API calls and concatenating responses adds unnecessary complexity and cost without providing reusable instruction wording. It does not achieve the goal of maintaining consistent, separately trackable instructions.

---

### Câu 141

**Đáp án: A**

Correct answer from the source:
A. Configure a clear_tool_uses_20250919 edit with trigger set to 30000 input tokens, keep 3 tool uses, exclude_tools set to web_search.

Correct. clear_tool_uses_20250919 is the appropriate edit for clearing old tool results. Setting the trigger to 30,000 input tokens, keeping the 3 most recent tool uses, and excluding web_search meets all specified requirements: auto-clears at the token threshold, preserves the last 3 exchanges, and never clears web_search results.

_Giải thích từng phương án:_
- **a**: Correct. clear_tool_uses_20250919 is the appropriate edit for clearing old tool results. Setting the trigger to 30,000 input tokens, keeping the 3 most recent tool uses, and excluding web_search meets all specified requirements: auto-clears at the token threshold, preserves the last 3 exchanges, and never clears web_search results.
- **b**: Incorrect. The clear_thinking_20251015 edit is designed to manage extended thinking blocks, not tool results. Using it would fail to clear old file-read outputs, regardless of trigger or exclusion settings.
- **c**: Incorrect. This configuration triggers on a tool_uses count of 30,000 instead of the required input token threshold. Additionally, without setting keep or exclude_tools, recent tool exchanges are not preserved, and web_search results are not protected from clearing.
- **d**: Incorrect. Excluding file_read instead of web_search results in file_read results being never cleared, while web_search results remain subject to automatic clearing-the opposite of the requirement.

---

### Câu 149

**Đáp án: A, B, C**

Correct answers from the source:
A. Enable server-side compaction so earlier turns are automatically summarized once the conversation nears the context window limit
B. Configure context editing to clear old tool results once a token threshold is reached, keeping only recent tool use/result pairs
C. Use the memory tool to persist critical state to durable storage before old context is cleared, so a session recovers quickly

A. Correct. Server-side compaction is the primary strategy for long-running conversations that approach context window limits: it automatically summarizes earlier turns on the server so the session can continue past the limit.

B. Correct. Context editing's tool result clearing removes old tool results once a configured trigger is reached while preserving the most recent tool use/result pairs, directly freeing context space in tool-heavy agentic sessions.

C. Correct. The memory tool's multi-session pattern is designed to offload critical state to durable storage before context is cleared or a new session starts, so essential information is not lost when older turns are summarized or removed.

_Giải thích từng phương án:_
- **a**: Correct. Server-side compaction is the primary strategy for long-running conversations that approach context window limits: it automatically summarizes earlier turns on the server so the session can continue past the limit.
- **b**: Correct. Context editing's tool result clearing removes old tool results once a configured trigger is reached while preserving the most recent tool use/result pairs, directly freeing context space in tool-heavy agentic sessions.
- **c**: Correct. The memory tool's multi-session pattern is designed to offload critical state to durable storage before context is cleared or a new session starts, so essential information is not lost when older turns are summarized or removed.
- **d**: Lowering effort reduces token spend per turn but does not prevent the accumulated conversation history itself from growing and eventually approaching the context window limit.
- **e**: The Batch API is for independent asynchronous requests without immediate responses, not for continuing a single long-running interactive session, and splitting it into fresh-context chunks would lose the conversation's accumulated state.
- **f**: Raising effort to max increases token spend per turn for maximum capability; it does not reduce the number of turns needed and does not itself address a growing context window, since higher-effort turns can consume context faster.

---

### Câu 154

**Đáp án: D**

Correct answer from the source:
D. Instruct Claude to first extract exact, word-for-word quotes relevant to data retention, and only then analyze compliance by referencing those extracted quotes

Correct. For long documents, having Claude extract word-for-word quotes before analyzing grounds its output in the actual text and reduces hallucinated citations.

_Giải thích từng phương án:_
- **a**: Incorrect. Relying on general knowledge instead of the provided document is the hallucination risk being addressed, not a fix for it.
- **b**: Incorrect. Summarizing first discards detail and can itself introduce the drift and inaccuracy the task is trying to eliminate.
- **c**: Incorrect. Response length has no bearing on whether cited clauses actually appear in the source document.
- **d**: Correct. For long documents, having Claude extract word-for-word quotes before analyzing grounds its output in the actual text and reduces hallucinated citations.

---

### Câu 157

**Đáp án: A, B, C**

Correct answers from the source:
A. The specific capabilities the model must have to meet the prospect's needs
B. How quickly the model must respond within the prospect's application
C. The prospect's available budget for development and production usage

A. Correct. Capabilities is one of the key criteria Anthropic's guidance lists to establish before choosing a model.

B. Correct. Speed, meaning how quickly the model must respond, is explicitly named as a key criterion to evaluate first.

C. Correct. Cost, meaning the budget for development and production usage, is explicitly named as a key criterion to evaluate first.

_Giải thích từng phương án:_
- **a**: Correct. Capabilities is one of the key criteria Anthropic's guidance lists to establish before choosing a model.
- **b**: Correct. Speed, meaning how quickly the model must respond, is explicitly named as a key criterion to evaluate first.
- **c**: Correct. Cost, meaning the budget for development and production usage, is explicitly named as a key criterion to evaluate first.
- **d**: Incorrect. Headcount in the IT department is not one of the documented model-selection criteria and does not inform capability, speed, or cost decisions.
- **e**: Incorrect. Marketing channel usage is unrelated to model capability, speed, or cost requirements and is not a discovery criterion for model selection.
- **f**: Incorrect. A third-party ticketing software version is an integration detail, not one of the capability, speed, or cost criteria used to scope model selection.

---

### Câu 161

**Đáp án: A**

Correct answer from the source:
A. Mark the reusable system prompt and tool definitions as cached blocks so repeated requests reuse the prefix instead of reprocessing it.

Correct. Prompt caching is designed exactly for this scenario: marking the static system prompt and tool definitions as cached lets repeated requests skip reprocessing that content, reducing both cost and latency.

_Giải thích từng phương án:_
- **a**: Correct. Prompt caching is designed exactly for this scenario: marking the static system prompt and tool definitions as cached lets repeated requests skip reprocessing that content, reducing both cost and latency.
- **b**: Incorrect. A larger context window changes how much content fits in a request but does not stop the same static content from being reprocessed on every call.
- **c**: Incorrect. The Files API avoids re-uploading file content, but re-reading a stored file on every request still requires reprocessing it, so it does not address the repeated-processing cost.
- **d**: Incorrect. Batch processing is for asynchronous bulk workloads with a discount on the whole request, not a mechanism for avoiding repeated processing of a shared prefix on synchronous calls.

---
