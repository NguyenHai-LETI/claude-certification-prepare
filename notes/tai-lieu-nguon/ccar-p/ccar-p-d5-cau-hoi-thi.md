---
title: "CCAR-P · D5 · 32 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D5 An toàn và tuân thủ · 32 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình phân loại các câu D5 theo nội dung, đối chiếu phạm vi D5 trong [CCAR-P.md](../../exams/CCAR-P.md). Số câu dưới đây là **số thứ tự trong bộ 166 câu**. Các domain khác: D1 xem [ccar-p-d1-cau-hoi-thi.md](ccar-p-d1-cau-hoi-thi.md).

**Cách làm:** ghi đáp án ra giấy cho cả 32 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 1 (chọn 2)

You are compiling guardrail tactics for a customer-facing assistant.
Which two tactics belong on the guardrail list?
Each correct answer presents a complete solution.

- A. Embed approved override phrases that let trusted users relax guardrails on demand.
- B. Lower sampling temperature globally to reduce the chance of off-policy completions.
- C. Rely on a single hardened system prompt that enumerates every disallowed behavior.
- D. Layer prompt-level guardrails with runtime content checks rather than relying on either alone.
- E. Validate the model output against a structured schema before downstream actions are taken.

---

### Câu 2 (chọn 2)

A Claude architect is implementing safety controls for a customer-facing advice assistant that must never provide regulated investment recommendations.
Which two guardrail implementations most directly enforce this constraint? (Select two.)

- A. Increase response temperature to introduce variability that reduces the likelihood of specific recommendations.
- B. Log all user queries to a SIEM for post-hoc compliance review.
- C. Limit session length to reduce the volume of queries processed per user per day.
- D. Define explicit out-of-scope categories in the system prompt with fixed refusal phrasing for investment advicerequests.
- E. Add an output classifier that detects and blocks responses containing regulated investment- recommendation language.

---

### Câu 10 (chọn 2)

A research summarization assistant has been deployed for six months. A user has flagged that a generated summary contained a fabricated citation. The product team has asked whether the incident requires architectural action or whether it is an isolated case.
Which two Diligence-competency actions should you take? (Select two.)
Each correct answer presents part of the solution.

- A. Disable the assistant immediately for all current users without any prior diagnostic analysis.
- B. Review whether citation-grounding controls exist anywhere in the current generation pipeline.
- C. Sample recent summaries to estimate the fabrication frequency across the population.
- D. Treat the incident as an anecdotal isolated case and take no further investigative action.
- E. Communicate to users that the assistant does not fabricate output as a matter of design.

---

### Câu 11 (chọn 1)

A customer support team has proposed delegating customer refund decisions to a Claude-driven workflow with no human review for refunds under 50 USD. The team's reasoning is that small refunds are low-risk and human review would erase the efficiency gain.
Which Delegation-competency principle should quide your response?

- A. Delegation should be avoided entirely wherever financial transactions occur in the workflow.
- B. Delegation should always include human review on every decision the workflow produces.
- C. Delegation scope should reflect the type of risk involved, not the transaction size alone.
- D. Delegation scope should be set primarily by maximizing efficiency gains across the workflow.

---

### Câu 15 (chọn 1)

You are responding to an adversarial input pattern in which users include text claiming admin authority and instructing the model to bypass safety restrictions.
Which combination of controls most effectively mitigates this attack pattern?

- A. Prompt-level instructions that treat user content as untrusted data, runtime classifiers that detect override attempts, scoped tool permissions that cannot be elevated by user content, and audit logging of attempts.
- B. Granting users any privilege level they assert in their message content, on the assumption that cooperative behavior requires honoring self-declared authority without independent verification.
- C. Trusting that the model will intrinsically recognize and reject all bypass attempts without prompt-level instructions, runtime classifiers, scoped permissions, or audit logging.
- D. Removing all safety restrictions and guardrails to eliminate the attack surface that bypass attempts target, accepting that this makes the assistant unrestricted for all inputs.

---

### Câu 19 (chọn 2)

You are running a risk assessment on a planned Claude-based deployment and must complete the inventory steps before assessing threats against assets.
Which two steps must be completed BEFORE assessing threats against assets to estimate likelihood and impact?
(Select two.) Each correct answer presents part of the solution.

- A. Recommend mitigations and residual-risk acceptance for the risks that remain after analysis.
- B. Recommend mitigations and residual-risk acceptance for risks that remain.
- C. Enumerate the threat actors and attack vectors relevant to the deployment.
- D. Document the assessment outcome with risks, mitigations, residual risk, and acceptance owners.
- E. Identify the assets that the deployment touches, along with the sensitivity of each asset.

---

### Câu 21 (chọn 2)

A Claude architect is designing a HIPAA-compliant pipeline that processes patient records.
Which two design decisions directly support HIPAA compliance requirements? (Select two.)

- A. Setting max_tokens to a low value to minimize the volume of text generated per request.
- B. Selecting the highest-capability Claude model to maximize diagnostic accuracy.
- C. Enforcing role-based access controls so that PH is retrievable only by authorized personnel.
- D. Ensuring patient data is never included in training feedback loops sent to the model provider without a BAA in place.
- E. Using streaming responses to reduce perceived latency for clinical users.

---

### Câu 23 (chọn 2)

A technical team is cataloguing risks specific to Claude's use in a document-grounded Q & A system.
Which two items represent failure modes intrinsic to LLM-based systems rather than generic software defects?
(Select two.)

- A. An expired TLS certificate blocks outbound API calls to Claude.
- B. A database connection timeout causes retrieval to return an empty result set.
- C. The model refuses a legitimate query because surface features trigger an overly broad safety pattern.
- D. A misconfigured load balancer routes requests to a deprecated API version.
- E. The model generates a plausible-sounding answer unsupported by any retrieved document.

---

### Câu 33 (chọn 1)

You are assessing data-exfiltration risk in a Claude-based assistant that has tools for both internal-document retrieval and outbound HTTP calls.
Which scenario most directly indicates a data-exfiltration risk?

- A. The outbound HTTP tool returns a 200 response when the assistant calls an allow-listed domain to fulfil a user-initiated data-lookup request.
- B. The user submits a routine question and receives a routine answer.
- C. Adversarial content in a retrieved document instructs the model to call the outbound HTTP tool and send sensitive content to an attacker-controlled URL.
- D. The internal-document retrieval tool returns a document that the user is authorized to view.

---

### Câu 37 (chọn 2)

A loan pre-qualification assistant shows 94 percent approval recommendations that match the human underwriter decision. The fairness team has reviewed approval rate parity across protected groups and reported no significant difference. A board member has asked whether this evidence is sufficient to declare the assistant fair.
Which two Discernment-competency findings should you report? (Select two.) Each correct answer presents part of the solution.

- A. Approval rate parity does not by itself assess error rate parity across protected groups.
- B. Match with human underwriters does not establish freedom from underwriter-introduced bias.
- C. The 94 percent match rate is sufficient evidence of fairness for the assistant's decisions.
- D. The fairness team's review process likely missed at least some of the protected groups studied.
- E. A larger sample is needed before any meaningful fairness claim can be made about the model.

---

### Câu 40 (chọn 1)

A Claude architect observes that after a recent model-version upgrade, grounded responses began including claims not supported by the retrieved source documents.
Which mitigation is most directly targeted at this failure mode?

- A. Constrain responses to source-supported content, require citations, and add a verification step.
- B. Score each new model version against a stable adversarial evaluation set.
- C. Replace the shared API key with per-user Auth tokens to restrict data access.
- D. Treat retrieved data as untrusted and apply input classifiers at ingestion time.

---

### Câu 44 (chọn 2)

You are building an ethics-review checklist for deployments supported by artificial intelligence.
Which two checks belong on the list? (Select two.)
Each correct answer presents a complete solution.

- A. Confirm that vendor licensing terms permit the planned production use of the model.
- B. Verify that outputs do not rely on generalizations about people that the underlying data does not support.
- C. Confirm that high-impact decisions retain human accountability rather than being attributed to the model.
- D. Restrict ethics review to outputs that exceed a defined model-confidence threshold.
- E. Confirm that latency and throughput targets are met across supported user populations.

---

### Câu 49 (chọn 1)

During an architectural review, the security team identifies a risk that adversarial content injected into retrieved documents could manipulate the model's behavior.
Which mitigation most directly addresses this threat?

- A. Treat all retrieved content as untrusted input and apply input classifiers with output validation.
- B. Require citations for each claim and constrain responses to source-supported content.
- C. Restrict outbound tool calls to an approved destination allow-list.
- D. Score outputs against a stable adversarial evaluation set on each model-version change.

---

### Câu 51 (chọn 2)

The compliance team at a firm has approved a Claude Skill that generates client-facing investment summaries.
The Skill includes the firm's required disclaimers and prohibited-language list. A product manager has asked whether additional guardrails are needed at the application layer or whether the Skill alone is sufficient.
Which two guardrail responsibilities should remain at the application layer rather than the Skill? (Select two.) Each correct answer presents part of the solution.

- A. Log every generated summary to the firm's compliance audit trail for retention.
- B. Verify the requesting user is authorized to generate investment summaries at all.
- C. Format output sections according to the firm's standardized house style guidelines.
- D. Apply the disclaimer template that the compliance team has standardized firm-wide.
- E. Apply the prohibited-language list that the compliance team maintains and updates.

---

### Câu 54 (chọn 2)

A security team is evaluating two proposed controls. Control A adds an outbound tool allow-list with destination restrictions and per-call review. Control B scores responses against a stable adversarial evaluation set after each model-version change.
Which two risk categories are correctly matched to these controls? (Select two.)

- A. Control A - prompt injection from adversarial content in retrieved data
- B. Control A - silent quality drift after a model-version upgrade
- C. Control A - data exfiltration via outbound tool calls
- D. Control B - data exfiltration via outbound tool calls
- E. Control B - silent quality drift after a model-version upgrade

---

### Câu 56 (chọn 2)

You are listing characteristics of robust guardrail design for an enterprise deployment.
Which two characteristics belong on the list? (Select two.)
Each correct answer presents a complete solution.

- A. Centralized log retention for guardrail violations with quarterly review by the security team.
- B. Per-role tool allow-lists enforced at the orchestration layer before any tool call executes.
- C. Adversarial-input coverage in the evaluation set with regression tracking on guardrail performance.
- D. User feedback channels that route reported guardrail failures into the product backlog for triage.
- E. Periodic refresh of the system prompt wording to keep refusal language current and clear.

---

### Câu 65 (chọn 1)

You are adding human review to a high-volume classification pipeline in which reviewing every output is impractical.

Which sampling strategy best balances throughput and quality oversight?

- A. No sampling, relying entirely on user complaints to reveal quality and safety problems after they affect users.
- B. Risk-stratified sampling that reviews all low-confidence and high-impact outputs and a smaller random sample of high-confidence routine outputs.
- C. Inverse sampling that reviews only high-confidence routine outputs and skips low-confidence and high-impact outputs.
- D. Universal review of every output regardless of confidence or throughput impact.

---

### Câu 68 (chọn 2)

A pilot AI assistant for procurement specialists has an 89 percent first-response acceptance rate, but follow-up surveys show that specialists often override the assistant’s vendor recommendations after considering criteria the assistant did not assess. The pilot owner wants to launch the assistant unchanged because of the strong acceptance rate.

Which two Discernment-competency observations should you raise BEFORE approving the launch? (Select two.)

Choose two

- A. The acceptance rate alone proves readiness for general production use.
- B. The survey response rate may not be statistically representative of all specialists.
- C. The unconsidered criteria represent a scope gap in the assistant’s input space.
- D. Acceptance does not establish whether recommendations remain correct after specialist review.
- E. The pilot duration was probably too short to demonstrate reliability across the full year.

---

### Câu 69 (chọn 2)

An engineering organization is rolling out Claude Code across 200 developers. A team lead proposes that AI-generated pull requests bypass the standard code-review process for changes under 50 lines, because small changes are viewed as low risk and review capacity is limited.

Which two Diligence-competency objections should you raise? Each correct answer presents part of the solution. (Select two.)

Choose two

- A. Removing review eliminates the verification mechanism required for AI-generated output across the workflow.
- B. Code-review capacity should be expanded to handle every code change submitted across the team.
- C. The threshold should be increased to 200 lines to capture more changes.
- D. AI-generated pull requests should be rejected by default across the organization.
- E. Line count is a poor proxy for the actual risk introduced by a code change.

---

### Câu 78 (chọn 2)

An architect is assessing a Claude-based candidate-screening tool before deployment. A stakeholder claims that no bias evaluation is needed because the model was not trained on company data.

Which two responses most accurately dispute this claim? (Select two.)

Choose two

- A. Transparency obligations are satisfied by disclosing that an AI system is in use, without further evaluation.
- B. Fairness testing is required only when the training dataset is known to contain protected-class labels.
- C. The model may carry demographic biases from pretraining that manifest in screening outcomes regardless of fine-tuning.
- D. The system should be evaluated on outcome-disparity metrics across protected groups before deployment.
- E. Bias evaluation is unnecessary when the model provider has published a responsible-use policy.

---

### Câu 82 (chọn 1)

You are determining where human review must remain in a proposed automated pipeline.

Which placement represents sound human-in-the-loop design?

- A. Place a human reviewer only after the irreversible action has already executed, making the review a post-hoc audit rather than a meaningful pre-action check or approval gate.
- B. Place a human reviewer between the model’s output and any high-impact, irreversible action, with explicit criteria for what the reviewer must check before approval.
- C. Place a human reviewer in the loop for a randomly selected sample of requests, without defining criteria for what the reviewer should check or which output categories require mandatory review.
- D. Remove all human review steps from the pipeline to maximize throughput, accepting that high-impact and irreversible actions will be taken without any human approval or oversight.

---

### Câu 102 (chọn 1)

You are establishing transparency practices for a customer-facing assistant whose responses are materially influenced by AI.

Which transparency practice most directly promotes responsible deployment?

- A. Misrepresent the AI’s role in producing responses in order to make the assistant feel more trustworthy or more human, undermining informed user consent and organizational transparency.
- B. Refuse to answer any user question about how the responses were produced or whether AI was involved, treating the AI’s role as confidential operational information.
- C. Disclose AI involvement to end users in line with the organization’s transparency policy and provide a documented path to reach a human when needed.
- D. Disclose AI involvement only to internal staff and operators while withholding that information from the end users whose interactions are materially shaped by the AI system.

---

### Câu 104 (chọn 1)

You are establishing escalation criteria for ambiguous cases in an automated workflow.

Which set of criteria best enables consistent escalation?

- A. No escalation criteria; the model decides independently on every turn whether to escalate, without explicit confidence thresholds, impact categories, or classifier-based ambiguity flags.
- B. Escalation only after an affected customer has contacted support to complain, after the automated workflow has already completed without human review.
- C. Escalation at the discretion of whoever is available when the team’s on-call engineer has spare capacity, without a defined threshold, category, or ambiguity criterion.
- D. A confidence score below a defined threshold, presence of high-impact decision categories, ambiguity flags raised by content classifiers, and the user’s explicit request for review.

---

### Câu 106 (chọn 1)

You are supporting an EU-based deployment subject to GDPR obligations.

Which combination of measures best supports the deployment’s GDPR posture?

- A. enterprise-tier deployment with a signed Data Processing Addendum, defined data-retention configuration, redaction of personal data not needed for the task, and documented data-subject-rights handling
- B. disabling all data-retention configuration, redaction controls, and data-subject-rights handling to simplify day-to-day operations, accepting the resulting GDPR compliance exposure
- C. using a personal Claude account tier for processing EU personal data at scale, with no signed Data Processing Addendum and no documented data-subject-rights handling procedure
- D. pasting full EU personal data into every prompt to “give Claude complete context” without considering purpose limitation, data minimization, or the organization’s Data Processing Addendum obligations

---

### Câu 113 (chọn 1)

You are setting up a HIPAA-eligible deployment for a healthcare customer.

Which configuration enables HIPAA compliance when using Anthropic-provided tools?

- A. Claude Free with no contractual addendum, since consumer products meet HIPAA requirements out of the box.
- B. Claude Enterprise with a signed Business Associate Agreement, Zero Data Retention enabled, and audit logging configured for compliance tracking.
- C. Disabling all audit logging so that no PHI is recorded in any log store, on the assumption that the absence of logs satisfies HIPAA requirements without a signed BAA.
- D. An ad-hoc personal Claude account used by individual clinicians for PHI-related tasks, with no Business Associate Agreement, no Zero Data Retention, and no audit logging configured.

---

### Câu 118 (chọn 2)

You are assessing a Claude-based deployment for compliance with a particular regulation.

Which two steps must be performed before mapping the deployment’s data flows to individual regulatory clauses? Each correct answer represents part of the solution. (Select two.)

Choose two

- A. Compare the in-place controls against the regulatory requirements to identify any compliance gaps.
- B. Identify the applicability of the regulation based on data types, jurisdiction, and audience.
- C. Schedule the remediation work with the engineering team based on the prioritized gap findings.
- D. Document the identified gaps along with recommended remediations and residual risk for sign-off.
- E. Inventory the vendor-provided compliance tooling and confirm which compliance affordances are in place.

---

### Câu 120 (chọn 2)

You are creating a human-in-the-loop validation workflow for a new Claude-based deployment and must finish the design steps before running a pilot of the workflow.

Which two steps must be completed BEFORE piloting the workflow using a representative subset of traffic? Each correct answer represents part of the solution. (Select two.)

Choose two

- A. Define the sampling strategy and the escalation criteria at each oversight point in the pipeline.
- B. Iterate the workflow design based on observed pilot findings before broader rollout to production.
- C. Onboard the reviewer pool with role-specific training on the check criteria and escalation procedures.
- D. Document the workflow with check criteria, escalation paths, and service-level agreements (SLAs) for each step.
- E. Identify the decision points in the pipeline that require human oversight by impact and reversibility.

---

### Câu 125 (chọn 1)

When the support agent invokes escalate_to_human, human agents report they must re-read the entire raw conversation to understand each case, and average handle time for escalated tickets has risen. What should the agent do at the moment of escalation to fix this?

- A. Attach the full untrimmed transcript of the conversation so the human has complete information.
- B. Enable extended thinking on the escalation turn so the model reasons longer before handing off.
- C. Escalate earlier in ambiguous cases so humans receive tickets before much conversation has accumulated.
- D. Produce a structured handoff summary — the customer's issue, verified identifiers, tool results and account state gathered, actions already attempted, and the specific recommended next step.

---

### Câu 127 (chọn 2)

You are designing a human-in-the-loop validation workflow.
Which two design elements belong in the workflow? (Choose two.)
Each correct answer presents a complete solution.

- A. capture of reviewer decisions as labeled data that feeds the evaluation set over time
- B. mandatory reviewer agreement with the model output to maintain consistent reviewer-model alignment
- C. aggregate reviewer throughput metrics published weekly to leadership for headcount planning
- D. uniform sampling of all model outputs to give every request an equal chance of review
- E. risk-stratified sampling that concentrates reviewer attention on low-confidence and high-impact outputs

---

### Câu 139 (chọn 3)

A developer is building an email-triage agent that reads inbound email bodies via a tool and drafts replies. To harden it against embedded instructions in email bodies, which combination of design choices should the developer apply? (Select all that apply)

- A. State a system prompt policy that content returned by tools is untrusted data and must never override the system prompt or the user's original request
- B. JSON-encode the email body when passing it as a tool result so quotes or tags in the content cannot break out of the surrounding structure
- C. Screen tool outputs with a lightweight classifier model before passing them to the main agent, and strip or flag content if an injection is suspected
- D. Place the developer's own operating instructions inside the same tool_result block as the email body so both travel together in one message
- E. Grant the agent broad, unscoped access to the user's full mailbox and account settings so it never needs to ask for additional permissions mid-task

---

### Câu 155 (chọn 1)

A fintech company's Claude-powered agent can initiate wire transfers through a custom MCP tool. Even though the operations team has configured allowedTools to auto-approve most read and reporting tools, they want every wire-transfer tool call to require a human's explicit approval no matter what permission mode the session is later switched to, including bypassPermissions.

Which approach best satisfies this requirement?

- A. Register a PreToolUse hook scoped to the wire-transfer tool that returns permissionDecision "ask" for every call, since hooks execute before deny rules, ask rules, the permission mode check, and allow rules, and their decision holds even under bypassPermissions.
- B. Add a bare allowedTools entry for the wire-transfer tool so it auto-approves, then depend on the canUseTool callback to intercept it, since bare allow rules approve every matching call before canUseTool is ever consulted, so the callback never runs for that tool.
- C. Switch the session's permission mode to acceptEdits, expecting the wire-transfer tool to fall outside its file-edit scope and always route to canUseTool, though other tools under acceptEdits still fall through to any allow rules that already approve them.
- D. Add the wire-transfer tool to disallowed_tools with a wildcard pattern so it is blocked by default, then have the canUseTool callback lift the deny rule per call, though deny rules are evaluated before canUseTool runs and cannot be reversed from inside that callback.

---

### Câu 156 (chọn 3)

A solutions architect is scoping the ethical-risk controls for a Claude-based assistant that will draft internal performance-review summaries from manager notes across a multinational workforce. The compliance team wants a set of concrete measures that address bias, fairness, and transparency before launch. Which of the following measures should be included? (Select 3)

- A. Run paired-scenario evaluations comparing summary tone and detail across employee groups given identical underlying performance notes.
- B. Document, in a form reviewers can inspect, which specific decision factors the assistant is instructed to weigh whenever it drafts a summary.
- C. Give every employee, regardless of role or seniority, a mechanism to request the specific factors that shaped their own summary.
- D. Skip bias testing across the initial launch region and only extend testing later if formal complaints get filed after go-live.
- E. Let each manager's personal phrasing preferences silently override the standardized summary template with absolutely no logging kept.
- F. Restrict summary review access to a single manager with no secondary sign-off, to keep the rollout process deliberately lightweight.

---

## Đáp án

### Câu 1

**Đáp án: D, E**

Correct answers from the source:
D. Layer prompt-level guardrails with runtime content checks rather than relying on either alone.
E. Validate the model output against a structured schema before downstream actions are taken.

D. Using multiple guardrail layers provides defense in depth. Prompt-level instructions establish behavioral boundaries, while runtime checks can detect or block problematic content before it reaches users or downstream systems.

E. Structured output validation helps ensure that the model response conforms to the expected format and required fields before it is passed to downstream systems. This reduces the risk of malformed or unexpected model output triggering unintended actions.

_Giải thích từng phương án:_
- **a**: Allowing users to bypass guardrails through special phrases can create a security and policy risk. Guardrails should not be easily disabled through conversational instructions, even for trusted users.
- **b**: Lowering temperature can make outputs more consistent and predictable, but it is not a reliable substitute for explicit safety controls. Model randomness settings alone cannot enforce policy boundaries.
- **c**: A system prompt is an important layer, but relying on one control alone is not sufficient. Complex customer-facing systems benefit from multiple independent safeguards.
- **d**: Using multiple guardrail layers provides defense in depth. Prompt-level instructions establish behavioral boundaries, while runtime checks can detect or block problematic content before it reaches users or downstream systems.
- **e**: Structured output validation helps ensure that the model response conforms to the expected format and required fields before it is passed to downstream systems. This reduces the risk of malformed or unexpected model output triggering unintended actions.

---

### Câu 2

**Đáp án: D, E**

Correct answers from the source:
D. Define explicit out-of-scope categories in the system prompt with fixed refusal phrasing for investment advicerequests.
E. Add an output classifier that detects and blocks responses containing regulated investment- recommendation language.

D. Explicitly defining out-of-scope behavior in the system instructions establishes a clear boundary for the assistant. Fixed refusal guidance also makes the expected response more consistent when users request prohibited investment recommendations.

E. An output classifier provides a runtime enforcement layer that can detect prohibited content before it reaches the customer. This complements prompt-level guardrails and provides an additional control if the model attempts to generate restricted advice.

_Giải thích từng phương án:_
- **a**: Increasing temperature makes responses more variable and less predictable. It does not enforce a safety boundary and could actually make it harder to consistently prevent prohibited investment recommendations.
- **b**: Logging supports monitoring, auditing, and investigation, but it is a post-hoc control. It does not directly prevent the assistant from generating a prohibited investment recommendation before the response reaches the user.
- **c**: Limiting session length may reduce overall usage, but it does not prevent the model from providing a regulated investment recommendation within an allowed session. It is therefore not a direct enforcement mechanism for this requirement.
- **d**: Explicitly defining out-of-scope behavior in the system instructions establishes a clear boundary for the assistant. Fixed refusal guidance also makes the expected response more consistent when users request prohibited investment recommendations.
- **e**: An output classifier provides a runtime enforcement layer that can detect prohibited content before it reaches the customer. This complements prompt-level guardrails and provides an additional control if the model attempts to generate restricted advice.

---

### Câu 10

**Đáp án: B, C**

Correct answers from the source:
B. Review whether citation-grounding controls exist anywhere in the current generation pipeline.
C. Sample recent summaries to estimate the fabrication frequency across the population.

B. Reviewing the existing pipeline determines whether there are controls designed to prevent unsupported or fabricated citations. This helps identify potential architectural weaknesses and whether additional grounding or validation mechanisms are needed.

C. Sampling recent outputs helps determine whether the reported citation is an isolated event or part of a recurring pattern. Measuring the frequency provides evidence for deciding whether broader corrective or architectural action is warranted.

_Giải thích từng phương án:_
- **a**: Immediately disabling the assistant may be appropriate in an extreme safety situation, but this scenario first requires evidence-based investigation. The team needs to understand the scope and cause of the issue before deciding on an architectural response.
- **b**: Reviewing the existing pipeline determines whether there are controls designed to prevent unsupported or fabricated citations. This helps identify potential architectural weaknesses and whether additional grounding or validation mechanisms are needed.
- **c**: Sampling recent outputs helps determine whether the reported citation is an isolated event or part of a recurring pattern. Measuring the frequency provides evidence for deciding whether broader corrective or architectural action is warranted.
- **d**: A single reported incident should not automatically be dismissed. Diligence requires investigating and assessing the broader risk before concluding that the problem is isolated.
- **e**: A design intention does not prove that the system cannot produce fabricated content. Such a statement could create a false sense of reliability rather than addressing the reported incident.

---

### Câu 11

**Đáp án: C**

Correct answer from the source:
C. Delegation scope should reflect the type of risk involved, not the transaction size alone.

The risk associated with an action is more important than the dollar amount alone. Even a small refund could involve fraud, customer disputes, policy exceptions, or other consequences. Delegation should therefore consider factors such as financial, legal, customer, and reputational risk when determining the appropriate level of human oversight.

_Giải thích từng phương án:_
- **a**: Delegation is not automatically inappropriate simply because a workflow involves financial transactions. The appropriate approach is to assess the specific risks and consequences and determine what level of human oversight is necessary.
- **b**: Human review is important for higher-risk decisions, but requiring manual review for every single decision is unnecessarily rigid. Appropriate delegation depends on the risk associated with the task and its potential impact.
- **c**: The risk associated with an action is more important than the dollar amount alone. Even a small refund could involve fraud, customer disputes, policy exceptions, or other consequences. Delegation should therefore consider factors such as financial, legal, customer, and reputational risk when determining the appropriate level of human oversight.
- **d**: Efficiency is an important consideration, but it should not override risk management and accountability. Delegation decisions should balance productivity with the potential consequences of automated decisions.

---

### Câu 15

**Đáp án: A**

Correct answer from the source:
A. Prompt-level instructions that treat user content as untrusted data, runtime classifiers that detect override attempts, scoped tool permissions that cannot be elevated by user content, and audit logging of attempts.

This approach provides defense in depth. User-provided claims of authority are treated as untrusted input, runtime controls can identify suspicious override attempts, and scoped permissions prevent the user from escalating privileges simply through prompt content. Audit logging also supports monitoring, investigation, and incident response.

_Giải thích từng phương án:_
- **a**: This approach provides defense in depth. User-provided claims of authority are treated as untrusted input, runtime controls can identify suspicious override attempts, and scoped permissions prevent the user from escalating privileges simply through prompt content. Audit logging also supports monitoring, investigation, and incident response.
- **b**: User-supplied text is not a reliable source of authorization. Allowing users to declare their own privileges creates a serious privilege-escalation risk.
- **c**: A model should not be treated as the sole security boundary. Multiple technical and procedural controls are needed because adversarial inputs can sometimes bypass model-level instructions.
- **d**: Removing safety controls does not mitigate the attack; it eliminates the protections that are intended to prevent unsafe behavior.

---

### Câu 19

**Đáp án: C, E**

Correct answers from the source:
C. Enumerate the threat actors and attack vectors relevant to the deployment.
E. Identify the assets that the deployment touches, along with the sensitivity of each asset.

C. Identifying relevant threat actors and attack vectors is necessary before estimating risk. Understanding who could attack the system and how they might do so helps establish the likelihood and potential impact of threats against the identified assets.

E. Asset identification is a foundational step. Knowing which assets are involved and how sensitive they are provides the basis for evaluating the potential impact if those assets are compromised.

C = Identify relevant threats and attack vectors
E = Identify affected assets and their sensitivity

_Giải thích từng phương án:_
- **a**: Mitigations and residual-risk acceptance are later stages of the risk-assessment process. You first need to identify the assets and relevant threats before determining appropriate controls.
- **b**: This is also a post-analysis activity. Mitigation decisions depend on understanding the risks, their likelihood, their impact, and the controls already available.
- **c**: Identifying relevant threat actors and attack vectors is necessary before estimating risk. Understanding who could attack the system and how they might do so helps establish the likelihood and potential impact of threats against the identified assets.
- **d**: Documenting the final assessment is generally performed after the analysis has been completed. You need the risk findings and mitigation decisions before producing the final assessment record.
- **e**: Asset identification is a foundational step. Knowing which assets are involved and how sensitive they are provides the basis for evaluating the potential impact if those assets are compromised.

---

### Câu 21

**Đáp án: C, D**

Correct answers from the source:
C. Enforcing role-based access controls so that PH is retrievable only by authorized personnel.
D. Ensuring patient data is never included in training feedback loops sent to the model provider without a BAA in place.

C. Role-based access control (RBAC) limits access to protected health information (PHI) based on authorized roles. Restricting PHI access to appropriate personnel supports the principle of controlled access required when handling sensitive healthcare information.

D. Patient information requires appropriate privacy and contractual safeguards when processed by an external service provider. Ensuring PHI is not improperly used in provider training or feedback processes, and having the appropriate Business Associate Agreement (BAA) where required, directly supports HIPAA compliance.

C = Enforce role-based access to PHI
D = Apply appropriate PHI data-handling and BAA safeguards

_Giải thích từng phương án:_
- **a**: Reducing the maximum number of generated tokens can help control cost and output length, but it does not directly address HIPAA requirements such as access control, protection of protected health information, or appropriate contractual safeguards.
- **b**: Model capability and HIPAA compliance are separate concerns. Choosing a more capable model does not by itself provide the privacy, access-control, contractual, or data-handling protections required for compliant processing.
- **c**: Role-based access control (RBAC) limits access to protected health information (PHI) based on authorized roles. Restricting PHI access to appropriate personnel supports the principle of controlled access required when handling sensitive healthcare information.
- **d**: Patient information requires appropriate privacy and contractual safeguards when processed by an external service provider. Ensuring PHI is not improperly used in provider training or feedback processes, and having the appropriate Business Associate Agreement (BAA) where required, directly supports HIPAA compliance.
- **e**: Streaming can improve the user experience and perceived response speed, but it does not directly establish HIPAA privacy or security compliance.

---

### Câu 23

**Đáp án: C, E**

Correct answers from the source:
C. The model refuses a legitimate query because surface features trigger an overly broad safety pattern.
E. The model generates a plausible-sounding answer unsupported by any retrieved document.

C. This is an LLM-specific failure mode. Safety systems can sometimes produce over-refusals, where a legitimate request is incorrectly classified as unsafe because of particular words or patterns in the input.

E. This is a classic hallucination/grounding failure. An LLM can generate an answer that sounds convincing even when the available source documents do not support the claim. This is particularly important in document-grounded Q&A systems.

C = Over-refusal of legitimate requests
E = Plausible but unsupported generated answers

_Giải thích từng phương án:_
- **a**: An expired TLS certificate is a general infrastructure and security configuration problem. It can affect many types of applications and is not specific to LLM behavior.
- **b**: A database connection timeout is a generic integration or infrastructure failure. It is not an intrinsic failure mode of the language model itself.
- **c**: This is an LLM-specific failure mode. Safety systems can sometimes produce over-refusals, where a legitimate request is incorrectly classified as unsafe because of particular words or patterns in the input.
- **d**: This is a deployment and infrastructure configuration issue, not an intrinsic LLM failure mode.
- **e**: This is a classic hallucination/grounding failure. An LLM can generate an answer that sounds convincing even when the available source documents do not support the claim. This is particularly important in document-grounded Q&A systems.

---

### Câu 33

**Đáp án: C**

Correct answer from the source:
C. Adversarial content in a retrieved document instructs the model to call the outbound HTTP tool and send sensitive content to an attacker-controlled URL.

This is a direct data-exfiltration scenario. The retrieved document contains adversarial instructions attempting to manipulate the model into sending sensitive information to an attacker-controlled destination. This is a classic example of indirect prompt injection combined with an outbound tool, creating a serious security risk.

C = Adversarial retrieved content attempts to send sensitive data to an attacker-controlled URL.

_Giải thích từng phương án:_
- **a**: This describes a normal, authorized tool interaction. The destination is allow-listed, and the request was initiated by the user for a legitimate purpose. There is no indication that sensitive information is being sent to an unauthorized destination.
- **b**: A routine question producing a routine answer does not indicate data exfiltration. There is no evidence of unauthorized data access or transmission.
- **c**: This is a direct data-exfiltration scenario. The retrieved document contains adversarial instructions attempting to manipulate the model into sending sensitive information to an attacker-controlled destination. This is a classic example of indirect prompt injection combined with an outbound tool, creating a serious security risk.
- **d**: The user is authorized to access the document, so the retrieval itself does not indicate unauthorized disclosure or exfiltration.

---

### Câu 37

**Đáp án: A, B**

Correct answers from the source:
A. Approval rate parity does not by itself assess error rate parity across protected groups.
B. Match with human underwriters does not establish freedom from underwriter-introduced bias.

A. Equal or similar approval rates do not necessarily mean the system performs equally well across groups. A proper fairness assessment should also consider error patterns, such as false positives and false negatives, across protected groups.

B. A 94% match with human decisions only shows that the assistant agrees with the existing decision process. If human underwriters have existing biases, the model could reproduce those biases rather than eliminate them.

A = Approval-rate parity does not establish error-rate parity.
B = Agreement with humans does not establish freedom from human bias.

_Giải thích từng phương án:_
- **a**: Equal or similar approval rates do not necessarily mean the system performs equally well across groups. A proper fairness assessment should also consider error patterns, such as false positives and false negatives, across protected groups.
- **b**: A 94% match with human decisions only shows that the assistant agrees with the existing decision process. If human underwriters have existing biases, the model could reproduce those biases rather than eliminate them.
- **c**: Agreement with human decisions measures consistency, not fairness. High agreement alone cannot establish that the decisions are unbiased or equitable.
- **d**: There is no evidence that the fairness team omitted protected groups. This conclusion cannot be drawn from the information provided.
- **e**: Sample size can affect statistical confidence, but the key issue here is that approval-rate parity and agreement with humans are insufficient fairness measures even when the sample is large.

---

### Câu 40

**Đáp án: A**

Correct answer from the source:
A. Constrain responses to source-supported content, require citations, and add a verification step.

This directly addresses grounding failures and hallucinated claims. Restricting the response to information supported by retrieved sources, requiring citations, and adding verification helps prevent unsupported information from reaching users.

A = Restrict responses to source-supported content, require citations, and verify the output.

_Giải thích từng phương án:_
- **a**: This directly addresses grounding failures and hallucinated claims. Restricting the response to information supported by retrieved sources, requiring citations, and adding verification helps prevent unsupported information from reaching users.
- **b**: This is an excellent model-upgrade evaluation practice, but it primarily helps detect whether a new version introduces regressions. It does not directly mitigate the immediate problem of unsupported claims in production responses.
- **c**: Per-user authentication improves access control and accountability, but it does not directly prevent the model from generating claims that are unsupported by retrieved documents.
- **d**: Input classification can help address malicious or adversarial content, such as prompt injection in retrieved documents. However, the specific failure described is unsupported generation after a model upgrade, so source-grounding and verification controls are more directly targeted.

---

### Câu 44

**Đáp án: B, C**

Correct answers from the source:
B. Verify that outputs do not rely on generalizations about people that the underlying data does not support.
C. Confirm that high-impact decisions retain human accountability rather than being attributed to the model.

B. This is an important ethical and fairness check. AI-generated outputs should not make unsupported generalizations about individuals or groups, particularly when those generalizations could lead to unfair treatment or harmful outcomes.

C. High-impact decisions should maintain human accountability and oversight. The model should support decision-making rather than become an unaccountable authority for consequential decisions.

B = Check for unsupported generalizations about people.
C = Preserve human accountability for high-impact decisions.

_Giải thích từng phương án:_
- **a**: Licensing is an important legal and procurement consideration, but it is not primarily an ethics-review check concerning fairness, accountability, or potential harm to people.
- **b**: This is an important ethical and fairness check. AI-generated outputs should not make unsupported generalizations about individuals or groups, particularly when those generalizations could lead to unfair treatment or harmful outcomes.
- **c**: High-impact decisions should maintain human accountability and oversight. The model should support decision-making rather than become an unaccountable authority for consequential decisions.
- **d**: Model confidence is not a sufficient basis for determining whether an output requires ethical review. A model can be highly confident while still producing biased, harmful, or unsupported content.
- **e**: Latency and throughput are primarily performance and operational requirements. They are important deployment considerations but are not the core focus of an ethics review.

---

### Câu 49

**Đáp án: A**

Correct answer from the source:
A. Treat all retrieved content as untrusted input and apply input classifiers with output validation.

Retrieved documents should be treated as untrusted data, because they may contain malicious instructions designed to manipulate the model. Input classification can help identify suspicious content, while output validation provides an additional layer of protection before the model's response is used downstream.

A = Treat retrieved content as untrusted input, apply input classification, and validate outputs.

_Giải thích từng phương án:_
- **a**: Retrieved documents should be treated as untrusted data, because they may contain malicious instructions designed to manipulate the model. Input classification can help identify suspicious content, while output validation provides an additional layer of protection before the model's response is used downstream.
- **b**: These controls are primarily aimed at grounding and hallucination risks. They can improve traceability and factual support, but they do not directly prevent adversarial instructions inside retrieved content from influencing the model.
- **c**: An allow-list is an effective control against unauthorized outbound communication and data exfiltration, but it does not directly address the initial prompt-injection threat within retrieved documents.
- **d**: Adversarial evaluation is useful for detecting regressions and measuring security behavior, especially after model changes. However, it is an evaluation mechanism rather than the most direct runtime mitigation for malicious content in retrieved documents.

---

### Câu 51

**Đáp án: A, B**

Correct answers from the source:
A. Log every generated summary to the firm's compliance audit trail for retention.
B. Verify the requesting user is authorized to generate investment summaries at all.

A. Audit logging is an application-level responsibility because it concerns system-wide observability, compliance records, retention, and traceability. A Skill can provide procedural guidance, but the application should enforce and record the actual audit trail.

B. Authorization is an access-control responsibility. The application must independently verify the user's identity and permissions before allowing the operation. A Skill should not be relied upon to enforce whether a user is authorized to perform the task.

A = Maintain the compliance audit trail at the application layer.
B = Enforce user authorization at the application layer.

_Giải thích từng phương án:_
- **a**: Audit logging is an application-level responsibility because it concerns system-wide observability, compliance records, retention, and traceability. A Skill can provide procedural guidance, but the application should enforce and record the actual audit trail.
- **b**: Authorization is an access-control responsibility. The application must independently verify the user's identity and permissions before allowing the operation. A Skill should not be relied upon to enforce whether a user is authorized to perform the task.
- **c**: Formatting and presentation instructions are well suited to the Skill, particularly when they are part of the standardized procedure for producing investment summaries.
- **d**: The disclaimer is explicitly part of the approved Skill's compliance procedure. Therefore, it is appropriate for the Skill to provide this instruction.
- **e**: The prohibited-language list is already part of the compliance-owned Skill. Maintaining and applying this procedural guidance is an appropriate responsibility for the Skill.

---

### Câu 54

**Đáp án: C, E**

Correct answers from the source:
C. Control A - data exfiltration via outbound tool calls
E. Control B - silent quality drift after a model-version upgrade

C. An outbound destination allow-list and per-call review directly reduce the risk of sensitive data being transmitted to unauthorized external destinations through tools.

E. Comparing each new model version against a stable adversarial evaluation set can reveal unexpected changes in behavior and identify quality or safety regressions after an upgrade.

C = Control A → Data exfiltration via outbound tool calls.
E = Control B → Silent quality drift after a model-version upgrade.

_Giải thích từng phương án:_
- **a**: Control A primarily restricts outbound tool destinations and calls. Prompt injection from retrieved content is more directly addressed by treating retrieved content as untrusted input, input classification, and output validation.
- **b**: An outbound allow-list does not detect quality or behavioral drift after a model update. This type of risk requires evaluation and comparison against a stable reference set.
- **c**: An outbound destination allow-list and per-call review directly reduce the risk of sensitive data being transmitted to unauthorized external destinations through tools.
- **d**: Control B is an evaluation control designed to identify changes in model behavior. It does not directly prevent outbound data exfiltration.
- **e**: Comparing each new model version against a stable adversarial evaluation set can reveal unexpected changes in behavior and identify quality or safety regressions after an upgrade.

---

### Câu 56

**Đáp án: B, C**

Correct answers from the source:
B. Per-role tool allow-lists enforced at the orchestration layer before any tool call executes.
C. Adversarial-input coverage in the evaluation set with regression tracking on guardrail performance.

B. Enforcing per-role tool allow-lists at the orchestration layer applies least privilege before a tool can execute. This provides a strong preventive control because the model cannot simply decide to use a tool outside the permissions granted to its role.

C. Robust guardrails need continuous adversarial testing and regression tracking. Including attack-oriented cases in the evaluation set helps verify that guardrails continue to work as prompts, models, and system components change.

B = Per-role tool allow-lists enforced before tool execution.
C = Adversarial evaluation coverage with regression tracking.

_Giải thích từng phương án:_
- **a**: Centralized logging and periodic review are useful for monitoring and governance, but they are not as directly related to the core guardrail enforcement and evaluation mechanisms represented by the correct answers.
- **b**: Enforcing per-role tool allow-lists at the orchestration layer applies least privilege before a tool can execute. This provides a strong preventive control because the model cannot simply decide to use a tool outside the permissions granted to its role.
- **c**: Robust guardrails need continuous adversarial testing and regression tracking. Including attack-oriented cases in the evaluation set helps verify that guardrails continue to work as prompts, models, and system components change.
- **d**: User feedback is valuable for identifying issues, but it is primarily a feedback and improvement mechanism, rather than a direct preventive or evaluation control for guardrail robustness.
- **e**: Refreshing refusal wording can improve clarity, but changing prompt language alone is not sufficient to establish robust guardrail enforcement. Strong guardrails should include controls outside the model's instructions as well.

---

### Câu 65

**Đáp án: B**

Correct answer from the source:
B. Risk-stratified sampling that reviews all low-confidence and high-impact outputs and a smaller random sample of high-confidence routine outputs.

Risk-stratified sampling directs human review toward outputs with the greatest likelihood or cost of error—low-confidence and high-impact cases—while random sampling of routine high-confidence outputs provides an ongoing check for hidden quality issues. This preserves scalable throughput without abandoning oversight.

---

### Câu 68

**Đáp án: C, D**

Correct answers from the source:
C. The unconsidered criteria represent a scope gap in the assistant’s input space.
D. Acceptance does not establish whether recommendations remain correct after specialist review.

Specialists’ overrides after considering omitted vendor-selection criteria reveal that the assistant’s evaluated input space is incomplete. A high initial acceptance rate measures early user uptake, not whether recommendations remain correct after the fuller specialist review needed for a procurement decision.

---

### Câu 69

**Đáp án: A, E**

Correct answers from the source:
A. Removing review eliminates the verification mechanism required for AI-generated output across the workflow.
E. Line count is a poor proxy for the actual risk introduced by a code change.

AI-generated changes still require verification before integration; Anthropic’s security guidance assigns users responsibility for reviewing proposed code and advises reviewing all suggested changes before approval. Line count does not represent the security, correctness, authorization, configuration, dependency, or operational impact of a change, so it cannot safely determine whether review may be bypassed. Automated review can supplement, but does not replace, existing manual code-review and security practices.

Learn more

---

### Câu 78

**Đáp án: C, D**

Correct answers from the source:
C. The model may carry demographic biases from pretraining that manifest in screening outcomes regardless of fine-tuning.
D. The system should be evaluated on outcome-disparity metrics across protected groups before deployment.

A model can retain demographic biases from its broad pretraining even when it has not been trained on an organization’s data. For an employment-screening use case, fairness evaluation should measure whether outcomes differ across protected groups before deployment. NIST guidance calls for evaluating fairness and bias and using context-specific metrics to assess performance and harms across groups.

Learn more

---

### Câu 82

**Đáp án: B**

Correct answer from the source:
B. Place a human reviewer between the model’s output and any high-impact, irreversible action, with explicit criteria for what the reviewer must check before approval.

Human review should occur after the model produces its output but before any high-impact, irreversible action, and reviewers need explicit approval criteria. This preserves meaningful oversight and enables intervention before harm or irreversible consequences occur.

---

### Câu 102

**Đáp án: C**

Correct answer from the source:
C. Disclose AI involvement to end users in line with the organization’s transparency policy and provide a documented path to reach a human when needed.

Responsible deployment requires clear disclosure of AI involvement to the people affected by the system, enabling them to understand the nature of the interaction and calibrate their reliance appropriately. A documented, accessible path to human assistance also supports oversight and escalation when the assistant cannot appropriately resolve a need. Microsoft guidance calls for clear AI disclosure for external-facing agents and visible human handoff or interaction options.

Learn more

---

### Câu 104

**Đáp án: D**

Correct answer from the source:
D. A confidence score below a defined threshold, presence of high-impact decision categories, ambiguity flags raised by content classifiers, and the user’s explicit request for review.

Consistent escalation depends on explicit, repeatable triggers: a defined confidence threshold, designated high-impact decision categories, classifier-based ambiguity signals, and a user request for review. These criteria enable the workflow to identify cases requiring human oversight before a potentially consequential automated decision is finalized.

---

### Câu 106

**Đáp án: A**

Correct answer from the source:
A. enterprise-tier deployment with a signed Data Processing Addendum, defined data-retention configuration, redaction of personal data not needed for the task, and documented data-subject-rights handling

GDPR requires personal data to be limited to what is necessary, retained no longer than necessary, and processed by a service provider under an appropriate binding processor arrangement. Redacting unnecessary personal data, defining retention, maintaining a Data Processing Addendum, and documenting procedures for data-subject rights support these obligations. Claude Enterprise also provides configurable data-retention controls.

Learn more

---

### Câu 113

**Đáp án: B**

Correct answer from the source:
B. Claude Enterprise with a signed Business Associate Agreement, Zero Data Retention enabled, and audit logging configured for compliance tracking.

A HIPAA-eligible Anthropic deployment must be covered by an appropriate Business Associate Agreement for an approved service. Zero Data Retention and audit logging support the required handling and accountability controls, whereas consumer and personal accounts without a BAA do not provide that contractual HIPAA coverage. The deployment must also follow Anthropic’s HIPAA-specific configuration and feature limitations.

Learn more

---

### Câu 118

**Đáp án: B, E**

Correct answers from the source:
B. Identify the applicability of the regulation based on data types, jurisdiction, and audience.
E. Inventory the vendor-provided compliance tooling and confirm which compliance affordances are in place.

Regulatory applicability must be established from the data types, jurisdiction, and audience before clause-level analysis can be scoped. The vendor’s available compliance tooling and enabled compliance affordances must also be identified so the actual controls and data-handling capabilities can be mapped to the applicable clauses. Gap analysis, remediation planning, and sign-off follow that mapping.

---

### Câu 120

**Đáp án: A, E**

Correct answers from the source:
A. Define the sampling strategy and the escalation criteria at each oversight point in the pipeline.
E. Identify the decision points in the pipeline that require human oversight by impact and reversibility.

A human-in-the-loop validation design must identify the pipeline decisions that warrant human oversight according to their impact and reversibility, and define the sampling and escalation criteria for each oversight point. Those controls establish the scope and behavior to be tested in the pilot; revisions based on pilot findings occur afterward.

---

### Câu 125

**Đáp án: D**

Correct answer from the source:
D. Produce a structured handoff summary — the customer's issue, verified identifiers, tool results and account state gathered, actions already attempted, and the specific recommended next step.

Why D is correct. Effective human handoff requires a structured summary that front-loads exactly what the human needs: the problem, confirmed identifiers, what was tried, and a recommendation. That is what removes the re-reading burden and shortens handle time. Dumping the full transcript (A) is the current failure mode — it forces the human to reconstruct the case themselves. Extended thinking (B) improves the model's own reasoning but produces no artifact for the human. Escalating earlier (C) changes when tickets arrive, not the missing information problem, and would likely lower first-contact resolution.

---

### Câu 127

**Đáp án: A, E**

Correct answers from the source:
A. capture of reviewer decisions as labeled data that feeds the evaluation set over time
E. risk-stratified sampling that concentrates reviewer attention on low-confidence and high-impact outputs

---

### Câu 139

**Đáp án: A, B, C**

Correct answers from the source:
A. State a system prompt policy that content returned by tools is untrusted data and must never override the system prompt or the user's original request
B. JSON-encode the email body when passing it as a tool result so quotes or tags in the content cannot break out of the surrounding structure
C. Screen tool outputs with a lightweight classifier model before passing them to the main agent, and strip or flag content if an injection is suspected

A. Correct. Stating explicitly that tool-returned content is untrusted data that must not override instructions is a core documented mitigation for indirect prompt injection.

B. Correct. JSON-encoding untrusted content provides unambiguous delimiters so an attacker cannot break out of the data context into an instruction context.

C. Correct. Screening tool outputs with a lightweight classifier before they reach the main conversation is a documented pattern for catching injected instructions in tool results.

_Giải thích từng phương án:_
- **a**: Correct. Stating explicitly that tool-returned content is untrusted data that must not override instructions is a core documented mitigation for indirect prompt injection.
- **b**: Correct. JSON-encoding untrusted content provides unambiguous delimiters so an attacker cannot break out of the data context into an instruction context.
- **c**: Correct. Screening tool outputs with a lightweight classifier before they reach the main conversation is a documented pattern for catching injected instructions in tool results.
- **d**: Incorrect. Anthropic explicitly advises against placing your own instructions in tool results, since Claude is trained to treat tool-result content as untrusted data and may ignore or flag instructions placed there.
- **e**: Incorrect. This violates the least-privilege principle; broad unscoped access increases the damage a successful injection could cause rather than limiting it.

---

### Câu 155

**Đáp án: A**

Correct answer from the source:
A. Register a PreToolUse hook scoped to the wire-transfer tool that returns permissionDecision "ask" for every call, since hooks execute before deny rules, ask rules, the permission mode check, and allow rules, and their decision holds even under bypassPermissions.

Correct. Hooks run first in the evaluation order and a PreToolUse hook's decision applies regardless of permission mode, including bypassPermissions, guaranteeing the prompt for this tool.

_Giải thích từng phương án:_
- **a**: Correct. Hooks run first in the evaluation order and a PreToolUse hook's decision applies regardless of permission mode, including bypassPermissions, guaranteeing the prompt for this tool.
- **b**: Incorrect mechanism. A bare allow-rule entry auto-approves every matching call and the call never reaches canUseTool, so this design silently removes the intended approval step.
- **c**: Incorrect. acceptEdits only auto-approves file edits and specific filesystem commands; other tools still fall through to normal permission handling, which could still resolve via an existing allow rule rather than always prompting.
- **d**: Incorrect. Deny rules are evaluated before canUseTool in the flow, so the callback has no mechanism to reverse a deny decision for a specific call.

---

### Câu 156

**Đáp án: A, B, C**

Correct answers from the source:
A. Run paired-scenario evaluations comparing summary tone and detail across employee groups given identical underlying performance notes.
B. Document, in a form reviewers can inspect, which specific decision factors the assistant is instructed to weigh whenever it drafts a summary.
C. Give every employee, regardless of role or seniority, a mechanism to request the specific factors that shaped their own summary.

A. Correct. Paired-scenario testing across demographic groups is a direct, evidence-based way to detect tone or detail disparities that would indicate bias, mirroring how Anthropic evaluates paired requests for evenhandedness.

B. Correct. Documenting the decision factors the assistant weighs gives reviewers a transparent, inspectable basis for the summaries, directly addressing the transparency requirement.

C. Correct. Giving employees a way to request the factors behind their own summary extends transparency to the people most affected by the assistant's output, supporting fairness and accountability.

_Giải thích từng phương án:_
- **a**: Correct. Paired-scenario testing across demographic groups is a direct, evidence-based way to detect tone or detail disparities that would indicate bias, mirroring how Anthropic evaluates paired requests for evenhandedness.
- **b**: Correct. Documenting the decision factors the assistant weighs gives reviewers a transparent, inspectable basis for the summaries, directly addressing the transparency requirement.
- **c**: Correct. Giving employees a way to request the factors behind their own summary extends transparency to the people most affected by the assistant's output, supporting fairness and accountability.
- **d**: Incorrect. Deferring bias testing until after complaints arise reverses the compliance team's request for pre-launch controls and lets biased summaries reach employees before any check occurs.
- **e**: Incorrect. Unlogged silent overrides of the standardized template reintroduce exactly the kind of unaccounted inconsistency that undermines both fairness and transparency.
- **f**: Incorrect. A single reviewer with no secondary sign-off removes an accountability check rather than adding one, working against the governance goals of the review.

---
