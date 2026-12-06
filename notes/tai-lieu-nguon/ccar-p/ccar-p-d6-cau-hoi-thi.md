---
title: "CCAR-P · D6 · 28 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D6 Bên liên quan và vòng đời · 28 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình phân loại các câu D6 theo nội dung, đối chiếu phạm vi D6 trong [CCAR-P.md](../../exams/CCAR-P.md). Số câu dưới đây là **số thứ tự trong bộ 166 câu**. Các domain khác: D1 xem [ccar-p-d1-cau-hoi-thi.md](ccar-p-d1-cau-hoi-thi.md).

**Cách làm:** ghi đáp án ra giấy cho cả 28 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 12 (chọn 1)

You must present an architectural recommendation to deploy a Claude-based contract review assistant to a steering committee that includes the CFO, the general counsel, and the CIO. Each stakeholder cares about different aspects of the decision.
How should you structure the recommendation document?

- A. Lead with detailed cost projections across the full multi-year horizon before the rationale section.
- B. Lead with the technical architecture diagram and the full component list before any other section.
- C. Present the same dense narrative throughout with no stakeholder differentiation in any section.
- D. Lead with the architectural decision, then address each stakeholder's primary concerns directly.

---

### Câu 14 (chọn 2)

You are producing an architecture guide for a new deployment and must complete the planning steps before
drafting each section.
Which two steps must be completed BEFORE drafting each section of the guide? (Select two.) Each correct answer presents part of the solution.

- A. Translate the guide into the supported regional languages for the candidate population.
- B. Establish the document under version control with a defined review cadence and approver list.
- C. Identify the audience and the questions the guide must answer for that audience.
- D. Outline the guide sections covering the overview, components, contracts, flows, runbooks, and limitations.
- E. Validate the guide with the implementation team and incorporate corrections.

---

### Câu 17 (chọn 1)

You are presenting an architectural decision to a mixed audience that includes an executive sponsor and the engineering leads who will implement the decision.
Which presentation strategy best serves both audiences?

- A. Open with a deep dive into low-level implementation details targeted at engineering leads, and stop there without addressing the business outcomes or trade-offs the executive sponsor needs.
- B. Skip the rationale, alternatives, and trade-off discussion entirely and simply announce the chosen decision, leaving both audiences without the context needed to implement or validate it.
- C. Lead with the decision, the business outcomes it serves, and the trade-offs accepted; follow with the technical rationale, alternatives, and implementation implications for the engineering audience.
- D. Present a single undifferentiated narrative that addresses technical and business concerns with equal weight throughout, treating both audiences as requiring the same depth on every section.

---

### Câu 20 (chọn 2)

A senior architect is managing stakeholder expectations for a Claude-based reporting assistant midway through development. Stakeholders have escalating concerns about response latency.
Which two actions most directly address stakeholder expectation alignment in this situation? (Select two.)

- A. Replace the current Claude model with a third-party model that may offer lower latency without evaluation.
- B. Pause all development and reallocate engineering resources entirely to latency optimization.
- C. Present measured p50 and p95 latency baselines against the agreed SLA thresholds so stakeholders have accurate data.
- D. Revise the SLA definition collaboratively with stakeholders if current targets are not achievable given production constraints.
- E. Communicate that latency concerns are a known LLM limitation and outside the architecture team's control.

---

### Câu 22 (chọn 1)

You are preparing an operational runbook for a Claude-based service.
Which content is essential to include in the runbook?

- A. Dashboard and log references only, without alert definitions, triage steps, escalation paths, or rollback procedures for the on-call engineer to act on.
- B. Common alerts and their triage steps, escalation paths, rollback procedures, and references to the relevant dashboards and logs.
- C. Alert definitions and triage steps only, without escalation paths, rollback procedures, or references to dashboards and logs for on-call use.
- D. Escalation paths and rollback procedures only, without alert definitions, triage steps, or dashboard references to guide initial incident response.

---

### Câu 26 (chọn 1)

When communicating an architectural decision to a security and compliance reviewer, which content set is most aligned with that audience's primary concerns?

- A. Feature delivery schedule, roadmap dependencies, and scope boundaries for the product manager.
- B. Implementation timeline, component interfaces, and deployment sequence for the engineering team.
- C. Threat model, control mappings, residual-risk acceptance criteria, and audit traceability.
- D. Decision rationale, business outcomes, and high-level risk summary for executive review.

---

### Câu 28 (chọn 1)

You are identifying signals that a deployment should re-enter design rather than continue iterating in place.
Which signal most directly indicates the need for a new design cycle?

- A. A runbook step requires a clarification edit to improve on-call guidance accuracy, which can be handled as a documentation update without changes to component responsibilities or core contracts.
- B. A dashboard alert threshold needs a small numerical adjustment to reduce false-positive noise, which can be handled as an operational configuration change without a new design cycle.
- C. A minor copy edit is requested in a customer-facing string within the existing Ul, which can be handled as a localized content change without altering component responsibilities or contracts.
- D. The system's current architecture cannot meet the new requirements without changes to component responsibilities or core contracts.

---

### Câu 36 (chọn 1)

You are designing a feedback session for a deployment in flight.
Which structure best supports productive stakeholder feedback?

- A. Hold an open-ended meeting with no pre-distributed agenda or artifacts, and rely on participants' memory to carry decisions and follow-up owners forward.
- B. Define a focused agenda, share the artifacts in advance, capture decisions and follow-ups in writing, and confirm action owners and dates.
- C. Distribute artifacts at the session start rather than in advance, so stakeholders review materials in real timewithout preparation before the discussion begins.
- D. End the session without recording decisions, follow-up items, action owners, or dates, relying on participant memory to carry the session's outcomes forward.

---

### Câu 38 (chọn 1)

You are an architect supporting the iteration phase of a deployed Claude-based system.
Which activity most directly fits this phase?

- A. Rebuild the entire system architecture from scratch at the start of every iteration cycle regardless of what production telemetry, evaluations, and stakeholder feedback indicate is needed.
- B. Stop measuring production outcomes once the deployment has successfully launched, treating the go-live milestone as the end of the evaluation and iteration cycle.
- C. Discard the evaluation framework and reference set once the deployment is in production, accepting that future iterations will have no structured basis for measuring the impact of changes.
- D. Review production telemetry, sampled output evaluations, and stakeholder feedback to identify the highest-impact change for the next cycle, then plan the change against the evaluation framework.

---

### Câu 41 (chọn 1)

You are distinguishing functional from non-functional requirements during discovery.
Which item is a non-functional requirement?

- A. The system must extract a defined set of specific fields from invoice attachments and populate a downstream data record.
- B. The system must produce a draft response that a human reviewer can edit before sending.
- C. The system must classify inbound tickets into a defined set of categories.
- D. The system must respond at p95 latency under 800 milliseconds at the expected request volume.

---

### Câu 50 (chọn 1)

You are responding to a stakeholder request that adds significant scope to a deployment already in flight.
Which response best aligns expectations while respecting the stakeholder's underlying need?

- A. Hide the scope-addition request from the broader delivery team to avoid a difficult conversation, allowing the change to proceed without team awareness of its timeline implications.
- B. Decline the request outright without acknowledging the stakeholder's underlying need or offering alternatives such as deferral, descoping, or timeline extension.
- C. Acknowledge the request, describe the scope and timeline implications transparently, and propose options-defer it, descope something else, or extend the timeline-for the stakeholder to choose.
- D. Accept the additional scope into the current release without describing the timeline or descoping implications, allowing the delivery plan to absorb unacknowledged changes until they surface as delays.

---

### Câu 52 (chọn 1)

You are defining an SLA for a Claude-based assistant.
Which SLA definition is most operationally meaningful?

- A. A target tied to a stakeholder sentiment measure such as "the team feels satisfied," which cannot be measured objectively or used to trigger a documented breach response.
- B. A measurable target with a defined metric, threshold, evaluation window, and consequence for breach- for example,"p95 per-request latency under 800 ms over a 28-day window."
- C. A qualitative commitment such as "the system will be fast and reliable," which names no metric, threshold, or evaluation window.
- D. A target without a defined metric, threshold, evaluation window, or breach consequence.

---

### Câu 53 (chọn 1)

You are transitioning a Claude-based deployment from design into implementation.
Which handoff package most directly supports a clean transition?

- A. The most recent set of design presentation slides without component-level diagrams, interface contracts, an evaluation framework with a reference set, runbooks, or a known-limitations register.
- B. A verbal walkthrough conducted on the day of handoff with no written architecture overview, ADRS, omponent contracts, evaluation framework, runbooks, playbook, or known limitations.
- C. Architecture overview, ADRs, component contracts, evaluation framework with reference set, runbooks, on-call playbook, and known limitations.
- D. Source code alone with no integrating architecture overview, ADRs, component contracts, evaluation amework, runbooks, on-call playbook, or known-limitations register to support the delivery team.

---

### Câu 57 (chọn 2)

A Claude architect is leading the discovery phase for a new Al-powered customer service solution.
Which two activities are characteristic of structured discovery and requirement gathering for a Claude-based
deployment? (Select two.)

- A. Facilitating stakeholder workshops to surface latency, accuracy, and compliance constraints before scoping begins.
- B. Selecting the Claude model tier based on the architect's prior project experience before stakeholder input is collected.
- C. Generating an initial prototype and iterating based on user reaction rather than written requirements.
- D. Documenting explicit success criteria and failure thresholds that will gate production deployment.
- E. Deferring constraint documentation until the integration design phase to avoid scope creep.

---

### Câu 94 (chọn 2)

You are identifying characteristics of strong architectural-decision communication.

Which two characteristics should be included on the list? Each correct answer represents a complete solution. (Select two.)

Choose two

- A. Ownership and review cadence for revisiting the decision when conditions or assumptions change.
- B. Distribution to a standing review forum with mandatory attendance from senior engineering leaders.
- C. Omission of rejected alternatives to keep the decision document focused and concise for readers.
- D. Alternatives considered along with the criteria that were used to evaluate each alternative.
- E. Use of a consistent template across the team to standardize the visual presentation of decisions.

---

### Câu 95 (chọn 2)

An architect reviews a set of architecture-documentation packages before transferring a Claude-based pipeline to an implementation team.

Which two characteristics show that a documentation package is sufficient to enable implementation without continued involvement from the architect? (Select two.)

Choose two

- A. The document specifies integration contracts, configuration schemas, and expected input/output shapes for each component.
- B. The document includes a decision log that records the rationale for key architectural choices and the alternatives rejected.
- C. The document provides a high-level narrative description of the business problem without component-level detail.
- D. The document includes the architect’s contact information for questions arising during implementation.
- E. The document lists all Claude models that were evaluated but does not specify which was selected or why.

---

### Câu 97 (chọn 1)

You are reviewing a peer’s draft architecture decision record (ADR). The ADR records the decision and technical details but omits the alternatives considered and the trade-offs accepted.

Which response is most appropriate?

- A. Delete the ADR entirely and rely on the engineering team’s collective memory to reconstruct the decision context, alternatives, and trade-offs during future audits or onboarding.
- B. Ask the author to add the alternatives considered and the trade-offs accepted before publishing the ADR.
- C. Approve the ADR as written on the grounds that the decision itself is documented, accepting that reviewers and future maintainers will lack the context to evaluate or revisit it.
- D. Replace the ADR with a different decision unrelated to the one drafted.

---

### Câu 100 (chọn 2)

An architect at Trenova Systems, Inc. is evaluating two draft communication packages for the same architectural decision. Package 1 includes a threat model, residual-risk register, and control-mapping table. Package 2 includes a list of delivered capabilities and feature-level roadmap dependencies.

Which two audiences are correctly matched to these packages? (Select two.)

Choose two

- A. Package 1 engineering implementation team
- B. Package 2 executive sponsor
- C. Package 1 security and compliance reviewer
- D. Package 2 product manager owning the roadmap
- E. Package 2 security and compliance reviewer

---

### Câu 101 (chọn 2)

You are establishing a feedback-and-alignment routine for a deployment with multiple stakeholders.

Which two practices should be included in the routine? Each correct answer provides a complete solution. (Select two.)

Choose two

- A. Record each session and distribute the recording to stakeholders who could not attend live.
- B. Escalate any disagreement among stakeholders to the executive sponsor for binding resolution.
- C. Rotate facilitation among the participating stakeholder groups to share ownership of the routine.
- D. Set a regular cadence for revisiting expectations and assumptions as conditions evolve over time.
- E. Reconcile divergent stakeholder positions explicitly rather than papering over them in the moment.

---

### Câu 108 (chọn 1)

You are selecting the appropriate level of detail for an implementation guide. The audience is a delivery team that will build the deployment.

Which guidance composition best supports them?

- A. Component responsibilities, contracts between components, sequence diagrams of the dominant flows, configuration parameters with defaults, and operational runbooks.
- B. Component responsibilities and interface contracts only, without sequence diagrams of the dominant flows, configuration parameters with defaults, or runbooks to guide operational tasks.
- C. An architecture overview and sequence diagrams for the dominant flows, without interface contracts, configuration-parameter tables, or operational runbooks for the delivery team to follow.
- D. An architecture overview and a list of known limitations, without component-level diagrams, interface contracts, configuration parameters, or operational runbooks to support implementation.

---

### Câu 110 (chọn 1)

You are documenting an architectural decision to enable future audit and onboarding.

Which artifact is the best fit?

- A. A slide deck in a presentation folder with no accompanying written rationale.
- B. A code comment in a single file that contains an opinion of one engineer.
- C. An Architecture Decision Record that states the context, the decision, the alternatives considered, the consequences, and the date and authors.
- D. A short verbal note shared during a hallway conversation with no written record.

---

### Câu 111 (chọn 1)

A business sponsor has asked for an AI solution to “improve customer experience.” The sponsor cannot specify which customer journey is failing, which metric demonstrates that failure, or which decisions the AI should support. The sponsor is asking you to start design work next week.

Which delegation-competency action should you take first?

- A. Recommend that the sponsor revise the request and resubmit it later for evaluation.
- B. Begin prototyping a generic assistant against the broad request before the next deadline.
- C. Propose a fixed scope that you commit to by default based on your own assumptions.
- D. Facilitate a structured discovery to define the failing decision and the target metric.

---

### Câu 114 (chọn 1)

A senior architect is developing briefing materials for a new retrieval architecture. The executive sponsor has asked for a summary of the architectural decision.

Which framing is most suitable for that audience?

- A. Technical alternatives evaluated, implementation implications, and component-level consequences.
- B. Business outcomes achieved, trade-offs accepted, and high-level risks acknowledged.
- C. Capabilities delivered, scope implications, and feature-level dependencies on the roadmap.
- D. Threat model, control mappings, residual-risk acceptance, and audit traceability.

---

### Câu 116 (chọn 1)

You are conducting a discovery session with a business sponsor who requests “an AI system to fix our customer escalations.”

Which approach is most likely to produce actionable requirements?

- A. Accept the sponsor’s original phrasing as a complete and final requirement and proceed directly to design without asking targeted questions to surface actors, triggers, or constraints.
- B. Decompose the request by asking targeted questions about who escalates, what triggers escalation, what good resolution looks like, and which constraints—latency, cost, audit, and data sensitivity—apply.
- C. Defer the discovery session indefinitely on the grounds that the sponsor must fully specify the system before the architect can ask any clarifying or scoping questions.
- D. Assume the requirement matches the architect’s previous engagement in a different industry and proceed with that context, without validating actors, triggers, or constraints for this sponsor.

---

### Câu 119 (chọn 2)

You are conducting a discovery engagement for a new Claude-based capability and must complete the requirements-gathering activities before validating the captured requirements with stakeholders.

Which two steps must be completed BEFORE validating the captured requirements with stakeholders? Each correct answer presents part of the solution. (Select two.)

Choose two

- A. Produce architecture decision records that capture the rationale for major design choices.
- B. Capture the business goals, success criteria, and the in-scope user population for the engagement.
- C. Document the consolidated requirements with traceability to the source stakeholder for each item.
- D. Schedule the rollout milestones and dependencies with engineering and product partners.
- E. Identify the non-functional constraints covering latency, cost, audit, data sensitivity, and regulatory needs.

---

### Câu 122 (chọn 2)

You are assembling continuity practices that extend across the deployment lifecycle.

Which two practices should be included on the list? Each correct answer provides a complete solution. (Select two.)

Choose two

- A. Maintain a stakeholder register and notify the listed parties at every phase transition event.
- B. Carry the evaluation framework and reference set forward across iterations rather than rebuilding each time.
- C. Archive every phase deliverable in long-term storage to preserve a record of what was produced.
- D. Capture lessons learned at the end of each phase and surface them as inputs to the next phase.
- E. Lock decisions made in early phases to prevent revisiting them as later phases begin.

---

### Câu 123 (chọn 1)

You are choosing the documentation set that should accompany a Claude-based deployment at handoff.

Which set is the most complete?

- A. Architecture overview, ADRs, component-level diagrams, runbooks for common operations, an on-call playbook, and a list of known limitations.
- B. Code comments scattered across individual source files with no integrating architecture overview, no ADRs, no runbooks, and no on-call playbook to orient operators or new team members.
- C. A single one-page architecture diagram with no ADRs, no runbooks, no on-call playbook, and no list of known limitations to support operators or future maintainers.
- D. A verbal handover walkthrough conducted on the day of transition, with no written architecture overview, ADRs, runbooks, playbook, or known limitations captured for future reference.

---

### Câu 159 (chọn 1)

A customer support tooling vendor still runs Claude Haiku 3.5 in a legacy component and receives Anthropic's notice that the model is retired outside of Bedrock and Google Cloud. Their engineering stakeholders want to know how this affects their committed timeline.

What is the accurate expectation to set?

- A. Direct API and other non-Bedrock/Vertex-hosted traffic on Haiku 3.5 must migrate to a supported model before retirement, while deployments specifically on Bedrock or Google Cloud can keep running it under those platforms' own timelines
- B. The retirement notice only affects new customers who sign up after the announcement date, so the vendor's existing production traffic is permanently exempt regardless of hosting platform
- C. Retirement notices apply uniformly across every hosting platform including Bedrock and Google Cloud, so all deployments of Haiku 3.5 everywhere must migrate by the same date
- D. Model retirement only restricts access to the Console UI for prompting Haiku 3.5, while direct Messages API traffic on any platform continues indefinitely unaffected

---

## Đáp án

### Câu 12

**Đáp án: D**

Correct answer from the source:
D. Lead with the architectural decision, then address each stakeholder's primary concerns directly.

The strongest approach is to state the recommendation clearly at the beginning and then address the key concerns of each stakeholder. For example, the CFO may focus on cost and ROI, the General Counsel on legal risk and compliance, and the CIO on architecture, security, integration, and operational considerations.
This structure makes the recommendation decision-oriented, concise, and relevant to the entire steering committee.

_Giải thích từng phương án:_
- **a**: Cost is highly relevant to the CFO, but leading exclusively with detailed financial projections may not address the legal, technical, and strategic concerns of the other stakeholders.
- **b**: The technical architecture is particularly important to the CIO, but beginning with a detailed component list may overwhelm stakeholders who primarily need to understand the decision, rationale, risks, and business impact.
- **c**: Different stakeholders have different responsibilities and concerns. A one-size-fits-all narrative may fail to address the specific information each decision-maker needs.
- **d**: The strongest approach is to state the recommendation clearly at the beginning and then address the key concerns of each stakeholder. For example, the CFO may focus on cost and ROI, the General Counsel on legal risk and compliance, and the CIO on architecture, security, integration, and operational considerations. This structure makes the recommendation decision-oriented, concise, and relevant to the entire steering committee.

---

### Câu 14

**Đáp án: C, D**

Correct answers from the source:
C. Identify the audience and the questions the guide must answer for that audience.
D. Outline the guide sections covering the overview, components, contracts, flows, runbooks, and limitations.

C. Before writing, you should understand the intended audience and their information needs. This ensures that each section is written at the appropriate technical level and addresses the questions stakeholders actually need answered.

D. Creating an outline establishes the guide's structure and scope before detailed writing begins. It helps ensure important architecture topics are covered systematically and prevents unnecessary duplication or omissions.

_Giải thích từng phương án:_
- **a**: Translation is a later-stage activity. Before drafting, the priority is to establish who the guide is for and what information it needs to contain.
- **b**: Version control, review cadence, and approval processes are valuable for document governance, but they are not the primary content-planning steps required before drafting the sections.
- **c**: Before writing, you should understand the intended audience and their information needs. This ensures that each section is written at the appropriate technical level and addresses the questions stakeholders actually need answered.
- **d**: Creating an outline establishes the guide's structure and scope before detailed writing begins. It helps ensure important architecture topics are covered systematically and prevents unnecessary duplication or omissions.
- **e**: Validation with the implementation team is an important review and refinement step, but it happens after the relevant content has been drafted rather than before drafting each section.

---

### Câu 17

**Đáp án: C**

Correct answer from the source:
C. Lead with the decision, the business outcomes it serves, and the trade-offs accepted; follow with the technical rationale, alternatives, and implementation implications for the engineering audience.

This structure serves both audiences effectively. Executives get the decision, business value, and key trade-offs early, while engineering leads receive the technical rationale, alternatives, and implementation details needed to execute the decision.

_Giải thích từng phương án:_
- **a**: This approach focuses almost entirely on the engineering audience and fails to address the executive sponsor's need to understand business outcomes, strategic rationale, risks, and trade-offs.
- **b**: Simply announcing the decision does not provide enough context. Both audiences need to understand why the decision was made, what alternatives were considered, and what trade-offs were accepted.
- **c**: This structure serves both audiences effectively. Executives get the decision, business value, and key trade-offs early, while engineering leads receive the technical rationale, alternatives, and implementation details needed to execute the decision.
- **d**: Different stakeholders have different information needs. Giving every section equal technical and business depth can make the presentation less focused and less useful for both audiences.

---

### Câu 20

**Đáp án: C, D**

Correct answers from the source:
C. Present measured p50 and p95 latency baselines against the agreed SLA thresholds so stakeholders have accurate data.
D. Revise the SLA definition collaboratively with stakeholders if current targets are not achievable given production constraints.

C. Providing objective performance measurements gives stakeholders a clear understanding of the current state. Comparing p50 and p95 latency with the agreed SLA helps distinguish actual performance gaps from perception and supports informed decisions.

D. If the original SLA is unrealistic given validated production constraints, the appropriate approach is to review and revise it collaboratively with stakeholders. This creates shared expectations rather than silently accepting an unachievable target.

C = Establish objective latency baselines against the SLA
D = Collaboratively revise the SLA when justified by production constraints

_Giải thích từng phương án:_
- **a**: Replacing the model without proper evaluation does not address stakeholder alignment. It could introduce new quality, security, compatibility, or performance risks. Model changes should be based on measured requirements and controlled evaluation.
- **b**: This is a broad project-management decision rather than a direct stakeholder-alignment action. It may also unnecessarily disrupt other development priorities without first establishing the actual performance gap.
- **c**: Providing objective performance measurements gives stakeholders a clear understanding of the current state. Comparing p50 and p95 latency with the agreed SLA helps distinguish actual performance gaps from perception and supports informed decisions.
- **d**: If the original SLA is unrealistic given validated production constraints, the appropriate approach is to review and revise it collaboratively with stakeholders. This creates shared expectations rather than silently accepting an unachievable target.
- **e**: This approach dismisses stakeholder concerns instead of addressing them. Architecture teams should provide measured evidence, options, and trade-offs rather than treating performance as completely outside their responsibility.

---

### Câu 22

**Đáp án: B**

Correct answer from the source:
B. Common alerts and their triage steps, escalation paths, rollback procedures, and references to the relevant dashboards and logs.

A strong operational runbook should provide actionable guidance for incident response. It should explain common alerts, initial triage, escalation procedures, rollback or recovery steps, and where to find the relevant monitoring information.

_Giải thích từng phương án:_
- **a**: Dashboards and logs are useful, but references alone do not tell the on-call engineer what the alert means, how to investigate it, who to contact, or how to recover the service.
- **b**: A strong operational runbook should provide actionable guidance for incident response. It should explain common alerts, initial triage, escalation procedures, rollback or recovery steps, and where to find the relevant monitoring information.
- **c**: Alert definitions and triage are important, but they are incomplete without escalation paths, recovery procedures, and monitoring references.
- **d**: Rollback and escalation procedures are valuable, but the on-call engineer also needs to know how to recognize and investigate the incident before escalating or rolling back.

---

### Câu 26

**Đáp án: C**

Correct answer from the source:
C. Threat model, control mappings, residual-risk acceptance criteria, and audit traceability.

This content directly addresses the primary concerns of security and compliance reviewers. They need to understand the threats being considered, which controls mitigate those threats, what residual risks remain, who accepts those risks, and how the decisions can be demonstrated during an audit.

_Giải thích từng phương án:_
- **a**: This information is primarily relevant to a product manager. While delivery timelines and scope can matter to security teams, they do not directly address the reviewer's main concerns around security controls, threats, compliance, and auditability.
- **b**: These details are mainly intended for the engineering implementation team. They explain how the system will be built and deployed but do not provide sufficient evidence about security risks and compliance controls.
- **c**: This content directly addresses the primary concerns of security and compliance reviewers. They need to understand the threats being considered, which controls mitigate those threats, what residual risks remain, who accepts those risks, and how the decisions can be demonstrated during an audit.
- **d**: These elements are more appropriate for an executive audience. Executives generally need the decision, business value, and high-level risks rather than detailed control mappings and audit evidence.

---

### Câu 28

**Đáp án: D**

Correct answer from the source:
D. The system's current architecture cannot meet the new requirements without changes to component responsibilities or core contracts.

This is the clearest signal that the system needs to re-enter the design cycle. Changes to component responsibilities or core contracts affect fundamental architectural decisions and should be evaluated through a new design process rather than handled as routine iteration.

_Giải thích từng phương án:_
- **a**: This is a documentation-level change. It does not alter the system's architecture, component responsibilities, or contracts, so a new design cycle is unnecessary.
- **b**: A small alert-threshold adjustment is an operational tuning change. It can be made without revisiting the underlying architecture.
- **c**: A copy change is a localized content modification and does not require architectural redesign when the existing components and contracts remain unchanged.
- **d**: This is the clearest signal that the system needs to re-enter the design cycle. Changes to component responsibilities or core contracts affect fundamental architectural decisions and should be evaluated through a new design process rather than handled as routine iteration.

---

### Câu 36

**Đáp án: B**

Correct answer from the source:
B. Define a focused agenda, share the artifacts in advance, capture decisions and follow-ups in writing, and confirm action owners and dates.

This creates a structured and accountable feedback process. Sharing materials beforehand gives stakeholders time to prepare, while documenting decisions, owners, and deadlines ensures that feedback turns into clear, trackable actions.

B = Focused agenda + advance artifacts + documented decisions + clear owners and dates.

_Giải thích từng phương án:_
- **a**: An unstructured meeting makes it difficult to keep the discussion focused and can lead to unclear decisions and missing follow-up actions. Relying on memory also increases the chance that important commitments will be lost.
- **b**: This creates a structured and accountable feedback process. Sharing materials beforehand gives stakeholders time to prepare, while documenting decisions, owners, and deadlines ensures that feedback turns into clear, trackable actions.
- **c**: Providing materials only at the start leaves stakeholders with insufficient preparation time. This can reduce the quality of discussion and make it harder to reach informed decisions efficiently.
- **d**: Without written decisions and assigned owners and dates, accountability becomes unclear. Effective stakeholder feedback should produce documented, actionable outcomes.

---

### Câu 38

**Đáp án: D**

Correct answer from the source:
D. Review production telemetry, sampled output evaluations, and stakeholder feedback to identify the highest-impact change for the next cycle, then plan the change against the evaluation framework.

This directly reflects an evidence-driven iteration cycle. Production telemetry, output evaluations, and stakeholder feedback reveal where improvements are most valuable. The proposed change can then be evaluated against the existing framework to measure its impact.

D = Use production telemetry, evaluations, and stakeholder feedback to identify and plan the highest-impact improvement.

_Giải thích từng phương án:_
- **a**: Iteration does not mean rebuilding the entire system every cycle. Changes should be evidence-driven, based on production results, evaluations, and stakeholder feedback.
- **b**: Deployment is not the end of evaluation. Production monitoring and ongoing evaluation are essential for identifying performance issues, quality changes, and opportunities for improvement.
- **c**: The evaluation framework and reference set provide a consistent baseline for measuring whether changes improve or degrade the system. They should be maintained throughout iteration.
- **d**: This directly reflects an evidence-driven iteration cycle. Production telemetry, output evaluations, and stakeholder feedback reveal where improvements are most valuable. The proposed change can then be evaluated against the existing framework to measure its impact.

---

### Câu 41

**Đáp án: D**

Correct answer from the source:
D. The system must respond at p95 latency under 800 milliseconds at the expected request volume.

This defines a performance constraint rather than a specific business function. Latency, throughput, scalability, reliability, and similar characteristics are typically non-functional requirements.

D = The system must meet a p95 latency requirement of under 800 milliseconds.

_Giải thích từng phương án:_
- **a**: This describes what the system must do: extract specific invoice fields and populate another record. That is a functional requirement.
- **b**: This specifies a system capability or behavior: generating an editable draft for human review. Therefore, it is a functional requirement.
- **c**: Ticket classification describes what the system is required to perform, making it a functional requirement.
- **d**: This defines a performance constraint rather than a specific business function. Latency, throughput, scalability, reliability, and similar characteristics are typically non-functional requirements.

---

### Câu 50

**Đáp án: C**

Correct answer from the source:
C. Acknowledge the request, describe the scope and timeline implications transparently, and propose options-defer it, descope something else, or extend the timeline-for the stakeholder to choose.

This approach combines transparency, expectation management, and stakeholder alignment. It makes the trade-offs explicit while allowing the stakeholder to choose how the underlying need should be addressed.

C = Acknowledge the need, explain the trade-offs, and offer clear options for the stakeholder to choose.

_Giải thích từng phương án:_
- **a**: Hiding scope changes creates a transparency and planning problem. The delivery team needs visibility into changes that could affect timelines, resources, and commitments.
- **b**: Simply rejecting the request does not address the stakeholder's underlying business need. Effective stakeholder management should acknowledge the need and explore practical alternatives.
- **c**: This approach combines transparency, expectation management, and stakeholder alignment. It makes the trade-offs explicit while allowing the stakeholder to choose how the underlying need should be addressed.
- **d**: Accepting additional scope without discussing its impact creates unmanaged scope creep and can lead to missed deadlines and unrealistic stakeholder expectations.

---

### Câu 52

**Đáp án: B**

Correct answer from the source:
B. A measurable target with a defined metric, threshold, evaluation window, and consequence for breach- for example,"p95 per-request latency under 800 ms over a 28-day window."

This is a strong SLA because it clearly defines:

• Metric: p95 per-request latency

• Threshold: under 800 ms

• Evaluation window: 28 days

• Breach condition/consequence: a defined response when the target is not met

This makes the SLA objective, measurable, and operationally actionable.

B = Define a measurable metric, threshold, evaluation window, and breach consequence.

_Giải thích từng phương án:_
- **a**: An SLA should be objective and measurable. Stakeholder sentiment alone does not provide a precise metric, threshold, or defined method for determining whether the SLA has been breached.
- **b**: This is a strong SLA because it clearly defines:  • Metric: p95 per-request latency  • Threshold: under 800 ms  • Evaluation window: 28 days  • Breach condition/consequence: a defined response when the target is not met  This makes the SLA objective, measurable, and operationally actionable.
- **c**: “Fast and reliable” is too vague to function as an operational SLA. There is no measurable definition of how fast, how reliable, or over what period performance should be evaluated.
- **d**: Without measurable criteria and a defined evaluation period, stakeholders cannot objectively determine whether the service has met or breached the SLA.

---

### Câu 53

**Đáp án: C**

Correct answer from the source:
C. Architecture overview, ADRs, component contracts, evaluation framework with reference set, runbooks, on-call playbook, and known limitations.

This provides the implementation team with the technical, evaluation, and operational information required for a smooth transition.
It includes:

• Architecture overview for understanding the overall system

• ADRs for understanding important architectural decisions

• Component contracts for integration boundaries

• Evaluation framework and reference set for validating behavior

• Runbooks and on-call playbook for operational support

• Known limitations for understanding risks and constraints

C = Architecture overview + ADRs + component contracts + evaluation framework + runbooks + on-call playbook + known limitations.

_Giải thích từng phương án:_
- **a**: Presentation slides alone rarely provide enough implementation detail. The delivery team needs architecture details, contracts, evaluation criteria, operational procedures, and known limitations to implement and operate the system correctly.
- **b**: A verbal walkthrough can supplement documentation, but it should not replace it. Without written artifacts, important decisions and operational knowledge can be lost or interpreted inconsistently.
- **c**: This provides the implementation team with the technical, evaluation, and operational information required for a smooth transition. It includes:  • Architecture overview for understanding the overall system  • ADRs for understanding important architectural decisions  • Component contracts for integration boundaries  • Evaluation framework and reference set for validating behavior  • Runbooks and on-call playbook for operational support  • Known limitations for understanding risks and constraints
- **d**: Source code does not provide the complete architectural and operational context needed for a clean handoff. The implementation team also needs documentation explaining decisions, interfaces, evaluation, operations, and limitations.

---

### Câu 57

**Đáp án: A, D**

Correct answers from the source:
A. Facilitating stakeholder workshops to surface latency, accuracy, and compliance constraints before scoping begins.
D. Documenting explicit success criteria and failure thresholds that will gate production deployment.

A. Structured discovery begins by understanding the stakeholders, business needs, constraints, and expectations. Workshops can identify important requirements such as latency, accuracy, compliance, security, and operational constraints before architectural decisions are made.

D. Clearly defined success criteria and failure thresholds turn stakeholder expectations into measurable requirements. They also provide objective criteria for determining whether the solution is ready for production.

A = Facilitate stakeholder workshops to identify requirements and constraints.
D = Document measurable success criteria and failure thresholds for production readiness.

_Giải thích từng phương án:_
- **a**: Structured discovery begins by understanding the stakeholders, business needs, constraints, and expectations. Workshops can identify important requirements such as latency, accuracy, compliance, security, and operational constraints before architectural decisions are made.
- **b**: Model selection should be driven by requirements and evidence, not simply by prior experience. Choosing a model before understanding stakeholder needs can result in an inappropriate architecture or unnecessary cost.
- **c**: Prototyping can be valuable, but relying primarily on user reactions without documented requirements and success criteria does not represent structured discovery.
- **d**: Clearly defined success criteria and failure thresholds turn stakeholder expectations into measurable requirements. They also provide objective criteria for determining whether the solution is ready for production.
- **e**: Constraints should be identified and documented during discovery. Delaying them can cause major architectural changes later and increase delivery risk.

---

### Câu 94

**Đáp án: A, D**

Correct answers from the source:
A. Ownership and review cadence for revisiting the decision when conditions or assumptions change.
D. Alternatives considered along with the criteria that were used to evaluate each alternative.

Strong architectural decision records communicate both accountability and rationale. Ownership with a review cadence keeps a decision maintainable as its assumptions or conditions change, while documenting considered alternatives and their evaluation criteria makes the trade-offs and justification understandable to current and future stakeholders. Official ADR guidance calls for ownership and for recording the context, including possible solutions considered and the decision’s consequences.

Learn more

---

### Câu 95

**Đáp án: A, B**

Correct answers from the source:
A. The document specifies integration contracts, configuration schemas, and expected input/output shapes for each component.
B. The document includes a decision log that records the rationale for key architectural choices and the alternatives rejected.

Implementation teams need explicit integration contracts, configuration schemas, and expected input/output shapes to build and connect components correctly. A decision log also preserves the rationale for key architectural choices and rejected alternatives, allowing the team to apply the intended trade-offs without relying on the architect.

---

### Câu 97

**Đáp án: B**

Correct answer from the source:
B. Ask the author to add the alternatives considered and the trade-offs accepted before publishing the ADR.

An ADR should document not only the decision, but also the alternatives evaluated and the consequences or trade-offs accepted. This preserves the rationale needed for future review, maintenance, audits, and onboarding.

---

### Câu 100

**Đáp án: C, D**

Correct answers from the source:
C. Package 1 security and compliance reviewer
D. Package 2 product manager owning the roadmap

A threat model, residual-risk register, and control-mapping table support security assurance, risk acceptance, and compliance evaluation, so Package 1 is suited to a security and compliance reviewer. Delivered capabilities and feature-level roadmap dependencies support product planning and prioritization, so Package 2 is suited to the product manager who owns the roadmap.

---

### Câu 101

**Đáp án: D, E**

Correct answers from the source:
D. Set a regular cadence for revisiting expectations and assumptions as conditions evolve over time.
E. Reconcile divergent stakeholder positions explicitly rather than papering over them in the moment.

A regular cadence for reassessing expectations and assumptions keeps stakeholder alignment current as deployment conditions change. Explicitly reconciling differing stakeholder positions resolves substantive conflicts instead of leaving them hidden, creating durable alignment.

---

### Câu 108

**Đáp án: A**

Correct answer from the source:
A. Component responsibilities, contracts between components, sequence diagrams of the dominant flows, configuration parameters with defaults, and operational runbooks.

A delivery team needs implementation-level guidance covering component responsibilities, contracts between components, dominant-flow sequences, configuration parameters and defaults, and operational procedures. Together, these artifacts support building, integrating, configuring, and operating the deployment.

---

### Câu 110

**Đáp án: C**

Correct answer from the source:
C. An Architecture Decision Record that states the context, the decision, the alternatives considered, the consequences, and the date and authors.

An Architecture Decision Record preserves the context and rationale for an architectural choice, including alternatives, decision outcome, and consequences. Its written, attributable record supports later audits and helps new team members understand why the architecture took its current form.

Learn more

---

### Câu 111

**Đáp án: D**

Correct answer from the source:
D. Facilitate a structured discovery to define the failing decision and the target metric.

A structured discovery session establishes the specific failing decision, the affected customer journey, and a measurable target outcome before solution design begins. These definitions provide the problem scope and success criteria needed to determine whether AI is appropriate and what it should support.

---

### Câu 114

**Đáp án: B**

Correct answer from the source:
B. Business outcomes achieved, trade-offs accepted, and high-level risks acknowledged.

Executive-level architectural communication should focus on the business outcomes enabled by the decision, the significant trade-offs involved, and the high-level risks that require awareness or sponsorship.

---

### Câu 116

**Đáp án: B**

Correct answer from the source:
B. Decompose the request by asking targeted questions about who escalates, what triggers escalation, what good resolution looks like, and which constraints—latency, cost, audit, and data sensitivity—apply.

Actionable requirements require clarifying the people involved, the events that initiate escalation, the desired definition of successful resolution, and applicable nonfunctional constraints such as latency, cost, auditability, and data sensitivity. These details turn a vague solution request into scoping and design requirements.

---

### Câu 119

**Đáp án: B, E**

Correct answers from the source:
B. Capture the business goals, success criteria, and the in-scope user population for the engagement.
E. Identify the non-functional constraints covering latency, cost, audit, data sensitivity, and regulatory needs.

Business goals, measurable success criteria, scope, and the intended user population define the outcome the capability must serve. Non-functional constraints such as latency, cost, auditability, data sensitivity, and regulatory obligations bound which solutions are acceptable. These inputs must be elicited before stakeholders can meaningfully validate the requirements.

Learn more

---

### Câu 122

**Đáp án: B, D**

Correct answers from the source:
B. Carry the evaluation framework and reference set forward across iterations rather than rebuilding each time.
D. Capture lessons learned at the end of each phase and surface them as inputs to the next phase.

A continuous deployment lifecycle uses a persistent evaluation framework and reference set so results remain comparable across iterations and regressions can be detected. It also incorporates lessons learned from each phase into the next phase, enabling systematic improvement. Microsoft guidance describes continuously operationalized evaluation and recommends postmortems to capture deployment lessons.

Learn more

---

### Câu 123

**Đáp án: A**

Correct answer from the source:
A. Architecture overview, ADRs, component-level diagrams, runbooks for common operations, an on-call playbook, and a list of known limitations.

A complete deployment handoff package documents the overall architecture and component design, records architectural decisions, provides runbooks for routine operations and an on-call playbook for support, and identifies known limitations for operators and future maintainers.

---

### Câu 159

**Đáp án: A**

Correct answer from the source:
A. Direct API and other non-Bedrock/Vertex-hosted traffic on Haiku 3.5 must migrate to a supported model before retirement, while deployments specifically on Bedrock or Google Cloud can keep running it under those platforms' own timelines

Correct. Haiku 3.5 is documented as retired except on Bedrock and Google Cloud, meaning direct API usage elsewhere must migrate while those two platforms retain their own continuation timelines.

_Giải thích từng phương án:_
- **a**: Correct. Haiku 3.5 is documented as retired except on Bedrock and Google Cloud, meaning direct API usage elsewhere must migrate while those two platforms retain their own continuation timelines.
- **b**: Incorrect. Retirement affects existing production traffic on the direct API, not just new signups; there is no blanket exemption tied to account age.
- **c**: Incorrect. This contradicts the documented exception carved out for Bedrock and Google Cloud, which are explicitly excluded from the retirement on the same schedule.
- **d**: Incorrect. Retirement affects the model's availability for actual inference, not merely a Console UI restriction; direct Messages API traffic on the retired platforms is the traffic that must migrate.

---
