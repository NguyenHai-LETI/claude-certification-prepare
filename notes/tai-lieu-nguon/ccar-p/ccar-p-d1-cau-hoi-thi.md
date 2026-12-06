---
title: "CCAR-P · D1 · 15 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D1 Thiết kế giải pháp · 15 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình chọn các câu thuộc D1 theo nội dung: chia việc Claude/code, kiến trúc đầu cuối, augmented LLM / workflow / agent, hệ nhiều agent, năm trụ cột giá trị và SLA. Số câu dưới đây là **số thứ tự trong bộ 166 câu**.

**Cách làm:** ghi đáp án ra giấy cho cả 15 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 7 (chọn 2)

A managed agent deployment for claims triage has grown from 6 tools to 34 tools over 18 months as product teams added capabilities. Triage accuracy has declined from 91 percent to 78 percent, and average tool- selection latency has increased by 2.3 seconds. A junior engineer has proposed adding a tool-router agent in front of the current agent to filter the tool list per request.
Which two findings should you present to justify capability decomposition before adding the router? (Select two.)
Each correct answer presents part of the solution.

- A. Tool descriptions overlap across multiple claim categories within the agent's tool set.
- B. Several tools have not been invoked across the most recent 90 days of traffic.
- C. The router pattern is well documented across publicly available agent literature.
- D. The proposed router introduces an additional model call on every incoming request.
- E. The 34 tools serve four distinct claim-workflow domains within the triage scope.

---

### Câu 30 (chọn 1)

A solutions architect is analyzing stakeholder feedback collected after the first quarter of a Claude-powered procurement automation deployment. The feedback includes four statements:
(1) "Our procurement team is processing 3x more purchase orders per analyst per day."
(2) "We have eliminated the manual data entry role entirely and redeployed those staff to vendor relationship management."
(3) "The API integration costs are running 40% over the projected per-transaction budget."
(4) "Response latency during end-of-month batch runs is averaging 11 seconds, against our committed 5-second SLA."
Which of the following correctly identifies the primary business value pillar each stakeholder statement represents?

- A. Statement 1: Efficiency; Statement 2: Transformation; Statement 3: Solution Cost; Statement 4:Performance SLA
- B. Statement 1: Productivity; Statement 2: Efficiency; Statement 3: Solution Cost; Statement 4:Performance SLA
- C. Statement 1: Transformation; Statement 2: Productivity; Statement 3: Solution Cost; Statement 4:Efficiency
- D. Statement 1: Efficiency; Statement 2: Productivity; Statement 3: Performance SLA; Statement 4:Solution Cost

---

### Câu 55 (chọn 1)

A Claude Architect is reviewing a post-deployment performance report for an Al-assisted legal-document summarization system. The report includes these observations:
* Average summarization time decreased from 47 minutes to 6 minutes per document.
* Associates spend less time on summaries, but overall billable output has not measurably changed.
* Infrastructure costs increased by 22% because redundant retry logic generated additional API calls.
* Some summaries require attorney correction, adding an average of 8 minutes of review per document.
Which analysis correctly attributes each observation to the appropriate business-value pillar?

- A. Observations 1 and 2 both indicate efficiency gains; Observation 3 is a solution-cost issue; Observation 4 is a performance-SLA issue.
- B. Observation 1 is a transformation outcome; Observation 2 is an efficiency gain; Observation 3 is a performance-SLA degradation; Observation 4 is a solution-cost issue.
- C. Observations 1 and 4 together indicate a net performance-SLA improvement; Observation 2 is a transformation gap; Observation 3 is a productivity drain from over-engineering.
- D. Observation 1 indicates an efficiency gain; Observation 2 shows that productivity has not yet been realized;Observation 3 is a solution-cost issue; Observation 4 is an efficiency loss that partially offsets Observation 1.

---

### Câu 67 (chọn 1)

You are evaluating patterns for a batch document-classification job with fixed stages: extract metadata, classify, summarize, and persist.

Which pattern is the best fit, and why?

- A. A workflow pattern, because agentic patterns do not support tool invocations and therefore cannot execute the persist step that writes results to the downstream store.
- B. An agentic pattern, because the open-ended planning capability of agents produces more consistent structured outputs than a fixed workflow graph on classification tasks.
- C. An agentic pattern, because agents are categorically more accurate than workflows and therefore always preferable regardless of step predictability.
- D. A workflow pattern, because the steps are well-defined and predictable per-request token cost is preferred over flexibility.

---

### Câu 75 (chọn 1)

You are choosing a pattern for a compliance Q&A assistant that must respond to policy questions with citations from the authoritative internal source set. Latency, cost, and audit predictability are priorities.

Which pattern is the best fit?

- A. Augmented LLM with retrieval-augmented generation over the indexed authoritative corpus and citation rendering on each answer.
- B. Multi-agent orchestration with a planner, researcher, and writer agent for every query.
- C. A pure agent loop with open web-browsing tools to surface the most current policy information, without constraining retrieval to the authoritative internal corpus.
- D. A static prompt with the entire policy corpus concatenated into every request.

---

### Câu 79 (ghép Yes/No cho từng mệnh đề)

You are ordering decomposed components in an invoice-processing pipeline.

For every decomposed component, choose the execution layer to which it belongs: “Pre-Processing”, “Model Stage”, or “Post-Processing”.

- **row1.** Claude-based classification of invoice type
- **row2.** persistence of validated records to the system of record
- **row3.** schema validation of the extracted fields
- **row4.** Claude-based extraction of structured invoice fields
- **row5.** PII redaction on extracted text prior to model invocation
- **row6.** optical character recognition on scanned invoice images

Chọn: Pre-Processing / Model Stage / Post-Processing cho từng mệnh đề.

---

### Câu 81 (chọn 1)

A platform team runs a self-hosted, multi-agent system on Kubernetes that coordinates seven specialized agents for invoice processing. The team uses approximately 40 percent of its engineering capacity for infrastructure maintenance, message-bus reliability, and agent-state recovery. The CFO has asked for an evaluation of a move to managed agent infrastructure to recover engineering capacity. The security officer requires all customer financial data to stay within an approved network boundary.

Which factor should carry the greatest weight in your recommendation?

- A. Whether the current seven agents map cleanly to the patterns supported by managed agents.
- B. Whether managed agents reduce per-invoice token costs across the existing processing volume.
- C. Whether managed agents support the current bus topology used by the platform team.
- D. Whether managed agent data handling satisfies the network boundary required by security.

---

### Câu 86 (ghép Yes/No cho từng mệnh đề)

You are a solution architect evaluating candidate use cases for a Claude-based program.

For each scenario, select Yes if Claude is appropriate as the primary solution at the architectural level. Otherwise, select No.

- **s1.** drafting first-pass investigative reports from semi-structured incident logs for analyst review
- **s2.** computing real-time fraud scores at sub-50-millisecond latency on a streaming pipeline
- **s3.** long-context contract review with structured clause extraction and deviation flagging
- **s4.** replacing a vector index for semantic retrieval over a multi-million-document corpus
- **s5.** routing inbound support tickets into 30 categories with reasoning for the chosen routing

Chọn: Yes / No cho từng mệnh đề.

---

### Câu 91 (chọn 1)

A healthcare organization is assessing two Claude-powered AI architectures for a clinical-documentation assistant. Architecture X delivers higher output-quality scores, but costs $0.18 per documentation session and averages 4.2 seconds per response. Architecture Y scores slightly lower on quality metrics, but costs $0.09 per session and averages 2.1 seconds per response. The stated SLA requires responses in under 3 seconds, and the projected annual volume is 2 million documentation sessions.

Which evaluation approach properly applies business-value pillar analysis to this decision?

- A. Select Architecture Y based solely on the 50% cost reduction, since solution cost is the most important value pillar in healthcare budget-constrained environments.
- B. Select Architecture X because the higher quality scores justify the cost premium, and any SLA gap can be addressed through infrastructure optimization after deployment.
- C. Eliminate Architecture X on SLA grounds, then evaluate Architecture Y against the efficiency and solution cost pillars by calculating annual cost difference and assessing whether the quality delta materially impacts clinical workflow productivity.
- D. Recommend a hybrid approach using Architecture X for complex cases and Architecture Y for routine cases, without additional analysis, since this preserves quality where it matters most.

---

### Câu 126 (chọn 1)

You are evaluating two configurations for an internal compliance Q&A assistant. Configuration X decreases top-k retrieval and uses a lighter model, reducing p95 latency by 38 percent but resulting in a measured 2 percent decrease in the accuracy benchmark. Configuration Y keeps the current top-k retrieval setting and heavier model, with no change to p95 latency and no measurable accuracy change. The deployment’s declared priorities are accuracy first and latency second.

Which configuration is the better recommendation?

- A. Configuration X, because the 2 percent accuracy reduction falls within normal benchmark variance and is not a meaningful regression.
- B. Configuration Y, because the deployment’s stated priority is accuracy first, and Configuration X produces a measured reduction in accuracy.
- C. Configuration X, because lower latency generally matters more than accuracy, regardless of the deployment’s stated priorities.
- D. Configuration X, because a 38 percent latency improvement outweighs a 2 percent accuracy reduction as a general rule across compliance deployments.

---

### Câu 134 (chọn 2)

A team is choosing between orchestrator-workers and parallelization by sectioning for a document-analysis pipeline. Which statements correctly distinguish orchestrator-workers from parallelization by sectioning?

- A. In orchestrator-workers, a central LLM determines subtasks at runtime, whereas sectioning requires subtasks predefined before execution
- B. In orchestrator-workers, worker LLMs run in a fixed, predetermined order, whereas sectioning always runs its subtasks simultaneously
- C. Orchestrator-workers suits subtasks that vary unpredictably case to case, while sectioning suits tasks that split cleanly into known subtasks
- D. Parallelization by sectioning always requires a second LLM to evaluate the sectioned outputs before combining them into a final result
- E. Orchestrator-workers and parallelization by sectioning both aggregate multiple independent votes on one input to reach a majority-based answer

---

### Câu 135 (chọn 1) ✅ đã làm

A team is building an agent that must audit a large codebase across three distinct dimensions: security vulnerabilities, code quality, and test coverage. Each dimension requires a different set of tools and a different area of focus.

Which approach best decomposes this problem using the Agent SDK?

- A. Define an orchestrator agent that invokes specialized subagents through the Agent tool, each configured with a scoped tool set and description matching its subtask domain
- B. Send one prompt to the main agent instructing it to sequentially perform code quality checks, then security scanning, then test coverage analysis without additional configuration
- C. Configure a single MCP server that exposes security, quality, and coverage checks as three separate tools, and let the primary agent call each tool directly instead of delegating
- D. Increase the primary agent's context window and rely on extended thinking so it can reason through all three review dimensions within one continuous session

---

### Câu 136 (chọn 2)

An enterprise customer's support desk has committed to a contractual 99.9% uptime and sub-2-second p95 response SLA for its Claude-powered ticket triage assistant. During architecture review, the team must select which platform capabilities to prioritize primarily to protect this SLA commitment. Which two capabilities are the most directly relevant to protecting a latency and availability SLA? (Select 2)

- A. Server-side fallback, which retries a refused request against a backup model within the same API call for a timely response
- B. Choosing a model with faster comparative latency, such as Claude Haiku 4.5, for the latency-sensitive triage path
- C. Batch processing, which processes large volumes of requests asynchronously at a discounted rate over an extended completion window
- D. Agent Skills, which extend Claude's capabilities with pre-built instructions and scripts for document-format tasks
- E. The Files API, which lets documents be uploaded once and referenced across multiple requests without re-uploading content

---

### Câu 138 (chọn 1)

A coding assistant must modify an unknown number of files across a repository to implement a feature, where the exact files and scope of changes can only be determined once the assistant inspects the codebase.

Which pattern is most appropriate?

- A. Orchestrator-workers, where a central LLM inspects the repository and dynamically delegates each file edit to a worker LLM
- B. Prompt chaining, where the assistant edits files in a fixed sequence determined before inspecting the repository
- C. Parallelization by sectioning, where the assistant edits every file in the repository simultaneously using a predetermined split
- D. Routing, where the assistant classifies the feature request and sends it to one of several fixed file-editing prompts

---

### Câu 142 (chọn 1)

A code-review prompt needs Claude to generate a fix, verify the fix against a set of criteria, and then refine the fix if criteria are not met. The team wants to inspect the intermediate review step and log it separately before the final refinement is produced.

Which approach best fits this requirement?

- A. Ask Claude to generate, verify, and refine the fix in one response using extended reasoning, but this keeps the review internal and unloggable.
- B. Break the task into separate API calls: generate a fix, review it against the criteria, then refine the fix, so each step can be logged independently.
- C. Add <thinking> tags around the review step so Claude places the review inside and the fix outside, and the review can be extracted and logged apart.
- D. Provide five few-shot examples of correct fixes for Claude to mimic, bypassing the review step, removing the intermediate step and preventing logging.

---

## Đáp án

### Câu 7

**Đáp án: A, E**

Correct answers used in this course:
A. Tool descriptions overlap across multiple claim categories within the agent's tool set.
E. The 34 tools serve four distinct claim-workflow domains within the triage scope.

⚠ Answer keys disagree

Another practice source marks D and E instead. This course uses these two findings: overlapping tool descriptions and four distinct workflow domains are findings about the current deployment that directly justify splitting it by capability, while the router's extra model call argues against the proposed router rather than for decomposition.

Alternative reasoning (supports D and E)

---

### Câu 30

**Đáp án: A**

Correct answer from the source:
A. Statement 1: Efficiency; Statement 2: Transformation; Statement 3: Solution Cost; Statement 4:Performance SLA

Statement 1 represents Efficiency because the team is processing significantly more purchase orders per analyst, demonstrating improved operational efficiency.
Statement 2 represents Transformation because the workflow has changed the way work is performed, eliminating a manual role and redeploying employees to a higher-value activity.
Statement 3 represents Solution Cost because it directly concerns the actual cost of operating the API integration compared with the planned budget.
Statement 4 represents Performance SLA because the observed 11-second latency is being compared directly against the committed 5-second SLA.

Statement 1 = Efficiency
Statement 2 = Transformation
Statement 3 = Solution Cost
Statement 4 = Performance SLA

_Giải thích từng phương án:_
- **a**: Statement 1 represents Efficiency because the team is processing significantly more purchase orders per analyst, demonstrating improved operational efficiency. Statement 2 represents Transformation because the workflow has changed the way work is performed, eliminating a manual role and redeploying employees to a higher-value activity. Statement 3 represents Solution Cost because it directly concerns the actual cost of operating the API integration compared with the planned budget. Statement 4 represents Performance SLA because the observed 11-second latency is being compared directly against the committed 5-second SLA.
- **b**: Although Statement 3 and Statement 4 are correctly classified, Statement 2 describes a broader organizational/workflow transformation, not merely an efficiency improvement. The elimination of manual data entry and redeployment of staff represents a change in how the organization operates.
- **c**: Statement 1 is primarily about efficiency, since it measures purchase orders processed per analyst. Statement 2 represents transformation, while Statement 4 clearly concerns an SLA rather than general efficiency.
- **d**: This option reverses the classifications for Statements 3 and 4. The 40% cost overrun is a Solution Cost issue, while the 11-second response time versus the 5-second SLA is a Performance SLA issue.

---

### Câu 55

**Đáp án: D**

Correct answer from the source:
D. Observation 1 indicates an efficiency gain; Observation 2 shows that productivity has not yet been realized;Observation 3 is a solution-cost issue; Observation 4 is an efficiency loss that partially offsets Observation 1.

Each observation is correctly mapped:

• Observation 1: 47 minutes → 6 minutes demonstrates a clear efficiency gain.

• Observation 2: Less time spent on summaries has not translated into increased billable output, so the expected productivity benefit has not yet been realized.

• Observation 3: A 22% increase in infrastructure/API costs is a solution-cost issue.

• Observation 4: Attorney correction adds 8 minutes of work, creating an efficiency loss that partially offsets the initial time savings.

D = Efficiency gain + unrealized productivity + solution-cost issue + partially offsetting efficiency loss.

_Giải thích từng phương án:_
- **a**: Observation 2 specifically states that overall billable output has not measurably changed, so it does not demonstrate a realized efficiency/productivity outcome. Observation 4 concerns additional attorney review time, not a performance SLA.
- **b**: Observation 1 is primarily an efficiency gain, not necessarily a transformation outcome. Observation 3 explicitly concerns increased infrastructure/API costs, making it a solution-cost issue, not a performance-SLA issue.
- **c**: Observation 1 measures time saved per document, while Observation 4 measures human correction/review effort. Neither directly establishes a performance-SLA improvement. Observation 3 is explicitly about increased infrastructure costs.
- **d**: Each observation is correctly mapped:  • Observation 1: 47 minutes → 6 minutes demonstrates a clear efficiency gain.  • Observation 2: Less time spent on summaries has not translated into increased billable output, so the expected productivity benefit has not yet been realized.  • Observation 3: A 22% increase in infrastructure/API costs is a solution-cost issue.  • Observation 4: Attorney correction adds 8 minutes of work, creating an efficiency loss that partially offsets the initial time savings.

---

### Câu 67

**Đáp án: D**

Correct answer from the source:
D. A workflow pattern, because the steps are well-defined and predictable per-request token cost is preferred over flexibility.

A workflow pattern fits a deterministic batch process whose stages are known in advance. It provides repeatable orchestration and predictable per-request token costs, whereas agentic flexibility and open-ended planning are unnecessary for this fixed sequence.

---

### Câu 75

**Đáp án: A**

Correct answer from the source:
A. Augmented LLM with retrieval-augmented generation over the indexed authoritative corpus and citation rendering on each answer.

Retrieval-augmented generation retrieves relevant material from the indexed authoritative policy corpus for each response, enabling source-grounded citations and predictable auditability. It is typically more efficient and controlled than multi-agent orchestration, unrestricted web retrieval, or including the entire corpus in every prompt.

---

### Câu 79

**Đáp án: row1=B, row2=C, row3=C, row4=B, row5=A, row6=A**

Correct answers from the source:
Claude-based classification of invoice type — Model Stage
persistence of validated records to the system of record — Post-Processing
schema validation of the extracted fields — Post-Processing
Claude-based extraction of structured invoice fields — Model Stage
PII redaction on extracted text prior to model invocation — Pre-Processing
optical character recognition on scanned invoice images — Pre-Processing

Pre-processing prepares invoice inputs for inference, including OCR and redacting sensitive text before model invocation. The model stage performs the Claude classification and structured-data extraction. Post-processing validates extracted output against its schema and persists only validated records to the system of record.

---

### Câu 81

**Đáp án: D**

Correct answer from the source:
D. Whether managed agent data handling satisfies the network boundary required by security.

Compliance with the approved network boundary for customer financial data is a mandatory security constraint. Operational benefits such as reduced maintenance effort, lower token costs, or architectural compatibility cannot justify adopting a managed service that fails to meet that data-handling requirement.

---

### Câu 86

**Đáp án: s1=Yes, s2=No, s3=Yes, s4=No, s5=Yes**

Correct answers from the source:
drafting first-pass investigative reports from semi-structured incident logs for analyst review — Yes
computing real-time fraud scores at sub-50-millisecond latency on a streaming pipeline — No
long-context contract review with structured clause extraction and deviation flagging — Yes
replacing a vector index for semantic retrieval over a multi-million-document corpus — No
routing inbound support tickets into 30 categories with reasoning for the chosen routing — Yes

Claude is well suited to drafting reports from semi-structured text, reviewing long documents, extracting structured clauses, identifying deviations, classifying support tickets, and explaining classifications. A sub-50-ms streaming fraud decision needs predictable, low-latency specialized scoring rather than an LLM as its primary solution. Semantic retrieval across millions of documents requires a vector index or comparable retrieval system; Claude can use retrieved results but does not replace that index.

Learn more

---

### Câu 91

**Đáp án: C**

Correct answer from the source:
C. Eliminate Architecture X on SLA grounds, then evaluate Architecture Y against the efficiency and solution cost pillars by calculating annual cost difference and assessing whether the quality delta materially impacts clinical workflow productivity.

A mandatory latency SLA is a feasibility constraint: Architecture X's 4.2-second average does not meet the under-3-second requirement, whereas Architecture Y's 2.1-second average does. At 2 million sessions, the annual spend is $360,000 for X and $180,000 for Y, yielding a $180,000 annual difference. The remaining decision is whether Y's quality reduction materially reduces clinical-workflow productivity enough to outweigh its compliant performance and lower cost. AWS guidance similarly calls for discarding options that do not meet workload requirements, then selecting and testing the options that satisfy latency, throughput, and response-quality requirements while evaluating their cost-performance trade-offs.

Learn more

---

### Câu 126

**Đáp án: B**

Correct answer from the source:
B. Configuration Y, because the deployment’s stated priority is accuracy first, and Configuration X produces a measured reduction in accuracy.

When accuracy is the primary deployment priority, the configuration that maintains measured accuracy is preferable. Configuration Y preserves accuracy, while Configuration X introduces a measured accuracy regression; its latency improvement is secondary to that stated priority.

---

### Câu 134

**Đáp án: A, C**

Correct answers from the source:
A. In orchestrator-workers, a central LLM determines subtasks at runtime, whereas sectioning requires subtasks predefined before execution
C. Orchestrator-workers suits subtasks that vary unpredictably case to case, while sectioning suits tasks that split cleanly into known subtasks

A. Correct. The core distinction is that orchestrator-workers decomposes subtasks dynamically at runtime, while sectioning requires the subtasks to be known and fixed before execution starts.

C. Correct. Orchestrator-workers fits unpredictable, case-varying subtask requirements, while sectioning fits tasks that decompose cleanly into known independent pieces ahead of time.

_Giải thích từng phương án:_
- **a**: Correct. The core distinction is that orchestrator-workers decomposes subtasks dynamically at runtime, while sectioning requires the subtasks to be known and fixed before execution starts.
- **b**: Incorrect. Orchestrator-workers does not imply a fixed predetermined order for its workers, and this option's framing misstates the relationship between the two patterns.
- **c**: Correct. Orchestrator-workers fits unpredictable, case-varying subtask requirements, while sectioning fits tasks that decompose cleanly into known independent pieces ahead of time.
- **d**: Incorrect. Sectioning combines independent subtask outputs directly; requiring a second LLM to evaluate and combine them describes evaluator-optimizer, not sectioning.
- **e**: Incorrect. Aggregating multiple independent votes on the same input to reach a majority answer describes parallelization by voting, not orchestrator-workers or sectioning.

---

### Câu 135

**Đáp án: A**

Correct answer from the source:
A. Define an orchestrator agent that invokes specialized subagents through the Agent tool, each configured with a scoped tool set and description matching its subtask domain

Correct. The Agent SDK's subagent capability lets an orchestrator delegate focused subtasks to specialized agents, each with its own scoped tools and description, then aggregate their results - the intended decomposition pattern for multi-dimensional review work.

_Giải thích từng phương án:_
- **a**: Correct. The Agent SDK's subagent capability lets an orchestrator delegate focused subtasks to specialized agents, each with its own scoped tools and description, then aggregate their results - the intended decomposition pattern for multi-dimensional review work.
- **b**: Incorrect. A single undifferentiated prompt forces one agent to hold all three review contexts and tool needs at once, losing the isolation and specialization benefits of decomposition.
- **c**: Incorrect. Exposing checks as tools on one MCP server still leaves a single agent responsible for orchestrating and interpreting all three domains itself, rather than delegating focused reasoning to specialized subagents.
- **d**: Incorrect. A larger context window and extended thinking add reasoning depth but do not decompose the task into independently scoped, delegatable units of work.

---

### Câu 136

**Đáp án: A, B**

Correct answers from the source:
A. Server-side fallback, which retries a refused request against a backup model within the same API call for a timely response
B. Choosing a model with faster comparative latency, such as Claude Haiku 4.5, for the latency-sensitive triage path

A. Correct. Server-side fallback keeps a request from failing outright by automatically retrying against a named backup model within the same call, directly protecting availability and response-time commitments when the primary model declines a request.

B. Correct. Selecting a model chosen for faster comparative latency, such as Haiku 4.5, directly targets the sub-2-second p95 requirement on the synchronous triage path, making it a core lever for meeting the SLA.

_Giải thích từng phương án:_
- **a**: Correct. Server-side fallback keeps a request from failing outright by automatically retrying against a named backup model within the same call, directly protecting availability and response-time commitments when the primary model declines a request.
- **b**: Correct. Selecting a model chosen for faster comparative latency, such as Haiku 4.5, directly targets the sub-2-second p95 requirement on the synchronous triage path, making it a core lever for meeting the SLA.
- **c**: Batch processing is designed for asynchronous, non-latency-sensitive workloads with an extended completion window, which is the opposite of what a sub-2-second synchronous SLA requires.
- **d**: Agent Skills extend task capability for document-format work such as spreadsheets or slides; they are not a mechanism for protecting response latency or uptime commitments.
- **e**: The Files API reduces redundant re-uploading of documents across requests, which helps with convenience and token efficiency but is not a direct lever for latency or availability SLA protection.

---

### Câu 138

**Đáp án: A**

Correct answer from the source:
A. Orchestrator-workers, where a central LLM inspects the repository and dynamically delegates each file edit to a worker LLM

Correct. Anthropic describes the orchestrator-workers pattern as having a central LLM dynamically break down tasks, delegate them to worker LLMs, and synthesize results. Official guidance states this pattern is "well-suited for complex tasks where you can't predict the subtasks needed (in coding, for example, the number of files that need to be changed and the nature of the change in each file likely depend on the task)." This matches the scenario of an unpredictable set of repository edits. Anthropic does note that real-time coordination among coding agents is still challenging, but among the available workflow patterns this is the documented fit.

_Giải thích từng phương án:_
- **a**: Correct. Anthropic describes the orchestrator-workers pattern as having a central LLM dynamically break down tasks, delegate them to worker LLMs, and synthesize results. Official guidance states this pattern is "well-suited for complex tasks where you can't predict the subtasks needed (in coding, for example, the number of files that need to be changed and the nature of the change in each file likely depend on the task)." This matches the scenario of an unpredictable set of repository edits. Anthropic does note that real-time coordination among coding agents is still challenging, but among the available workflow patterns this is the documented fit.
- **b**: Incorrect. Prompt chaining uses a predefined sequence in which the output of one step feeds the next. In this scenario, the files and scope of changes cannot be known until the repository is inspected, so a fixed sequence determined before inspection would likely miss the correct edits or require rework. A dynamic delegation pattern such as orchestrator-workers is more appropriate.
- **c**: Incorrect. Parallelization by sectioning works when the task can be divided into independent, predictable sections before execution. Here the exact files are unknown and cannot be predetermined before inspecting the codebase. Editing every file simultaneously using a fixed split would be inefficient and could introduce incorrect changes; orchestrator-workers handles dynamic delegation instead.
- **d**: Incorrect. Routing classifies an input and sends it to a specialized fixed prompt or workflow, but it does not inspect the repository and dynamically delegate individual file edits as subtasks emerge. The described task requires dynamic planning and delegation, which is characteristic of the orchestrator-workers pattern.

---

### Câu 142

**Đáp án: B**

Correct answer from the source:
B. Break the task into separate API calls: generate a fix, review it against the criteria, then refine the fix, so each step can be logged independently.

Correct. Breaking the task into separate API calls implements a self-correction chaining pattern where each phase-generation, review against criteria, and refinement-is isolated. Each step can be independently inspected, logged, or branched on, exactly matching the need for separate logging.

_Giải thích từng phương án:_
- **a**: Incorrect. Asking Claude to handle everything in one response with extended reasoning keeps the review internal to the model's generation process. The intermediate verification step cannot be extracted or logged separately, which fails to meet the team's logging requirement.
- **b**: Correct. Breaking the task into separate API calls implements a self-correction chaining pattern where each phase-generation, review against criteria, and refinement-is isolated. Each step can be independently inspected, logged, or branched on, exactly matching the need for separate logging.
- **c**: Incorrect. While adding <thinking> tags might seem to separate the review visually, the entire generation, review, and refinement still occur in a single API response. This makes it impractical to reliably extract and log a clean intermediate review step without mixing it with the draft or refinement content.
- **d**: Incorrect. Providing few-shot examples for Claude to mimic bypasses the explicit review-against-criteria step entirely. Without performing a distinct review and refinement cycle, there is no intermediate step to log, so this approach fails to satisfy the requirement.
