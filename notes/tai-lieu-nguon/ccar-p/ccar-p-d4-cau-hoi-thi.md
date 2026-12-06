---
title: "CCAR-P · D4 · 19 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D4 Đánh giá và tối ưu · 19 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình phân loại các câu D4 theo nội dung, đối chiếu phạm vi D4 trong [CCAR-P.md](../../exams/CCAR-P.md). Số câu dưới đây là **số thứ tự trong bộ 166 câu**. Các domain khác: D1 xem [ccar-p-d1-cau-hoi-thi.md](ccar-p-d1-cau-hoi-thi.md).

**Cách làm:** ghi đáp án ra giấy cho cả 19 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 18 (chọn 2)

You are designing a test strategy for a Claude-based pipeline that handles sensitive financial data. hich two test types should be prioritized to cover both safety under attack and cross-component correctness?
(Select two.)

- A. Integration tests that verify end-to-end pipeline behavior across all components.
- B. Smoke tests that verify core paths after each deployment.
- C. Unit tests targeting only individual prompt-template rendering logic.
- D. Regression tests against a stable reference set of previously known-good outputs.
- E. Adversarial tests using prompt-injection and malformed-input cases.

---

### Câu 24 (chọn 2)

You are rolling out monitoring for a Claude-based deployment and must complete the specification steps efore instrumenting the deployment.
Which two steps must be completed BEFORE instrumenting the deployment to emit metrics and traces?
(Select two.)
Each correct answer presents part of the solution.

- A. Define the metrics and the slices the deployment will monitor across normal and adversarial traffic.
- B. Tune the alert thresholds based on observed normal-state distributions to reduce false positives.
- C. Define the service-level objectives (SLOs) and the error budgets the deployment will be held to.
- D. Build the dashboards that surface metrics across slices at the cadence the team operates on.
- E. Document the dashboards, alerts, and runbooks for the on-call rotation that will respond.

---

### Câu 31 (chọn 2)

An operations engineer reports that a Claude-based pipeline began returning malformed JSON responses after a scheduled maintenance window, causing downstream processing failures.
Which two investigative steps most directly isolate the root cause? (Select two.)

- A. Clear the prompt cache and resubmit all pending requests to eliminate stale cached prefixes.
- B. Compare the current system prompt and output schema configuration against the last known good version from before the maintenance window.
- C. Switch to a different Claude model tier to rule out provider-side changes as a contributing factor.
- D. Increase the max_tokens limit to determine whether output truncation is causing incomplete JSON structures.
- E. Replay a set of premaintenance requests against the current configuration and inspect the raw model output before downstream parsing.

---

### Câu 34 (chọn 1)

After a prompt-template update, several previously passing test cases now produce unexpected outputs.
Which test type is specifically designed to detect this category of failure?

- A. Integration tests that validate cross-component pipeline behavior.
- B. Adversarial tests that probe for prompt-injection vulnerabilities.
- C. Regression tests scored against a stable reference set of known-good behavior.
- D. Smoke tests that confirm high-level system availability after the change.

---

### Câu 35 (chọn 1)

You are identifying the highest-impact optimization for a deployment whose token cost is dominated by a long, repeated system prompt and a large retrieved context per request.
Which optimization most directly targets the dominant cost driver?

- A. Increase retrieval depth on every request to maximize recall, worsening the dominant cost driver by adding more retrieved tokens per request rather than reducing them.
- B. Add additional repeated content to the system prompt to give the model more guidance.
- C. Move the long, repeated system prompt into a cacheable prefix and trim retrieved context to the spans relevant to each query.
- D. Switch every request to the heaviest available model to maximize output quality, accepting that higher per-request inference cost compounds rather than addresses the dominant cost driver.

---

### Câu 43 (chọn 2)

A revenue projection assistant has missed its monthly cost target by 38 percent. Profiling shows three contributors: a 6,000-token policy preamble repeated on every call (45 percent of cost), retrieval of historical sales chunks averaging 3,000 tokens per call (30 percent), and inference on a flagship-tier model (25 percent).
Stakeholders require that projection accuracy remain unchanged.
Which two optimizations should you sequence first to reduce cost without affecting accuracy? (Select two.)
Each correct answer presents part of the solution.

- A. Reduce the number of historical sales chunks retrieved across each query run.
- B. Truncate the policy preamble to remove non-essential clauses from the prompt.
- C. Enable prompt caching on the static policy preamble across the recurring calls.
- D. Switch the workload to a smaller, faster Claude model tier across all queries.
- E. Cache common retrieved sales chunks accessed across many of the daily queries.

---

### Câu 45 (chọn 2)

A Claude architect at a health services organization is defining evaluation metrics for a clinical-summary pipeline. The pipeline must remain within a per-query cost ceiling and must never surface patient data to unauthorized roles.
Which two metrics directly address these requirements? (Select two.)

- A. BLEU score computed against a human-annotated reference summary set
- B. Role-based access-control enforcement rate measured on a red-team dataset
- C. Throughput measured as successful requests processed per minute
- D. Per-query token cost measured against the defined cost ceiling
- E. Response latency at the 95th percentile across a one-week sample window

---

### Câu 48 (chọn 1)

You are evaluating an evaluation set used to score a Claude-based hiring-support tool. The set is drawn from one geographic region and one tenure band.
Which response is most appropriate?

- A. Discard all quantitative evaluation and replace it with qualitative impressions collected from a small, convenience-selected group that may not represent the tool's full user population.
- B. Expand the evaluation set to cover the geographic regions and tenure bands the tool will serve, and rescore the system on the expanded set before broader release.
- C. Reduce the evaluation set further to a single demographic subgroup to simplify score interpretation, narrowing coverage rather than expanding it to match the intended user population.
- D. Continue using the narrow evaluation set drawn from one region and one tenure band because the existing benchmark scores are already high on that subset.

---

### Câu 61 (chọn 1)

You are assessing a Claude-based system whose dominant risk is silent quality drift on safety-relevant outputs
after a model-version upgrade.
Which assessment activity most directly addresses this risk?

- A. Disable adversarial evaluation entirely during model-version upgrade cycles to reduce evaluation cost, accepting that safety drift will go undetected until it appears in production.
- B. Rotate adversarial inputs randomly so no two upgrades are scored on the same set.
- C. Skip evaluation on each model-version upgrade and rely on user-submitted complaints to surface safety drift after the upgraded model has already served production traffic.
- D. Maintain an adversarial evaluation set with version-attributed scoring so each upgrade is measured against the same set before promotion.

---

### Câu 63 (chọn 2)

You are running a controlled experiment to compare two prompts and must complete the design steps before executing the experiment.
Which two steps must be completed BEFORE running the experiment with random assignment? (Select two.)
Each correct answer presents part of the solution.

- A. Determine the minimum detectable effect size and the sample size needed for power.
- B. Decide whether to promote, reject, or iterate the candidate based on the analysis.
- C. Define the hypothesis and the primary success metric for the comparison.
- D. Analyze the results against the predefined success metric and significance threshold.
- E. Document the recommendation, the trade-offs accepted, and the alternatives considered.

---

### Câu 77 (chọn 2)

You are building an evaluation pipeline for a Claude-based deployment and must finish the specification steps before running the deployment against the dataset.

Which two steps must be completed BEFORE running the deployment against the evaluation dataset? Each correct answer represents part of the solution. (Select two.)

Choose two

- A. Publish the aggregated metrics to a dashboard and gate releases on threshold checks.
- B. Curate and label the evaluation dataset to match the defined slices.
- C. Review failure cases with subject matter experts to refine the scoring rubric.
- D. Define the metrics and slices the framework will report across representative, edge, and adversarial cases.
- E. Score the deployment outputs against the reference labels and aggregate the metrics.

---

### Câu 83 (chọn 2)

A Claude-based research assistant starts generating responses that confidently contradict its retrieved source documents, even though the retrieval pipeline has not changed.

Which two diagnostic actions most directly identify the root cause of this behavior? (Select two.)

Choose two

- A. Increase the context-window size to allow more retrieved chunks per query.
- B. Switch the retrieval index to a denser embedding model to improve chunk-relevance scores.
- C. Determine whether the failure reproduces on the previous model version to test for a model mismatch.
- D. Reduce the temperature setting to lower response variance across all query types.
- E. Inspect the system-prompt grounding instructions to determine whether citation constraints remain intact.

---

### Câu 90 (chọn 2)

The platform team at Trenova Systems, Inc. must lower per-query cost and p95 latency for a high-volume Claude pipeline without reducing output quality for the core use case.

Which two optimizations directly address both cost and latency at the same time? (Select two.)

Choose two

- A. Enable prompt caching on the static system-prompt prefix to reduce billable input tokens on repeated calls.
- B. Route straightforward query types to a smaller, faster Claude model and reserve the full model for complex cases.
- C. Increase max_tokens to reduce the frequency of truncated responses requiring follow-up calls.
- D. Add a retrieval step that fetches the full source corpus into the context window before generation.
- E. Expand the system prompt to include additional few-shot examples on every request.

---

### Câu 130 (chọn 1)

A RAG system suddenly returns confident but incorrect answers after a document refresh, while latency and model version are unchanged. What is the most likely first place to investigate?

- A. The model weights have silently changed.
- B. The retrieval/indexing step is returning irrelevant or stale chunks.
- C. The temperature setting is too low.
- D. The context window has shrunk.

---

### Câu 147 (chọn 1)

A team is defining the success criteria for a new claims-summarization feature before building the evaluation dataset.

The current draft criterion reads: "the summaries should be concise and helpful." Which revised criterion best follows the SMART framework for evaluation design?

- A. Require summaries to average at least 4 out of 5 on a completeness rubric across a 500-claim sample
- B. Require summaries to earn a perfect 5 out of 5 completeness score from every adjuster in the sample
- C. Require summaries to sound less robotic and read more naturally to the adjusters who review them
- D. Require every summary to be signed off by a senior adjuster before it counts as acceptable

---

### Câu 151 (chọn 1)

Ahead of launch, a product manager sets a success criterion requiring the model to achieve 100% accuracy on an open-ended reasoning task, with zero tolerance for any incorrect or incomplete answer, matching or exceeding what a domain expert could produce.

What is the main problem with this success criterion, and how should it be revised?

- A. The target is unachievable because it exceeds realistic frontier-model capability. It should instead be grounded in benchmark results, prior experiments, or comparable industry performance.
- B. The target is not specific enough because it does not name a single numeric metric, so it should be replaced with a quantifiable percentage like a 95% accuracy score, regardless of feasibility.
- C. The target is not relevant because reasoning tasks should never have accuracy targets; instead, the criterion should specify maximum latency and cost, which are the only meaningful production metrics.
- D. The target is not measurable because open-ended tasks cannot be scored automatically under any circumstances, so the criterion should rely on subjective human ratings with no automated evaluation.

---

### Câu 152 (chọn 1)

A team has been iterating on a claims-processing prompt using the same 200-example development set for every round of refinement. They now want to declare a final winning version before shipping.

What should they do before making that final decision?

- A. Evaluate the leading prompt candidate on a separate held-out test set not used during iteration to confirm that improvements generalize beyond the development set.
- B. Run one more round of refinement on the same 200-example development set, perhaps switching to a different model or adding few-shot examples, to maximize the score before finalizing the prompt.
- C. Reduce the development set to only the examples that the current prompt candidate already passes, then present the accuracy on that subset as the final metric to make the score appear higher.
- D. Ship the candidate that achieves the highest score on the 200-example development set right away, as iteratively refining on that same set already demonstrates its production readiness.

---

### Câu 153 (chọn 3)

A team currently runs a moderately complex data-extraction workflow on Claude Haiku 4.5. Which of the following observations would be valid evidence that the workflow has a model-capability mismatch and should be evaluated on a more capable model like Claude Opus 4.8? (Select all that apply.)

- A. On a use-case benchmark, accuracy on multi-step reasoning subtasks stays below threshold even after prompt revisions.
- B. The workflow needs nuanced understanding across long chains of interdependent steps where partial errors compound.
- C. Manual review shows the extraction errors resemble genuine reasoning mistakes rather than missing or truncated input.
- D. The team's monthly API spend for the workflow is higher than they originally budgeted for the project.
- E. The workflow occasionally times out because of ordinary network latency between the client and the API.
- F. The workflow's prompt was designed for an older model and has not been adapted to the current model's capabilities.

---

### Câu 160 (chọn 1)

Two months after a customer support assistant goes live, the operations team notices their monthly Claude spend has grown faster than ticket volume and wants to identify which workspace and model combination is driving the increase.

Which monitoring approach addresses this?

- A. Query the Usage and Cost Admin API grouped by workspace and model to reconcile spend against token consumption
- B. Re-run the original evaluation set from the design phase to check whether output quality has regressed
- C. Increase the agent's allowed_tools scope so it can investigate its own billing records directly
- D. Ask the support team to manually count tickets handled per day and compare that figure to the invoice total

---

## Đáp án

### Câu 18

**Đáp án: A, E**

Correct answers from the source:
A. Integration tests that verify end-to-end pipeline behavior across all components.
E. Adversarial tests using prompt-injection and malformed-input cases.

A. Integration tests verify that the different components of the pipeline work correctly together. For a sensitive financial-data workflow, this is important because failures can occur at the boundaries between components even when individual components work correctly in isolation.

E. Adversarial testing directly evaluates how the system behaves under malicious, unexpected, or malformed inputs. For a financial-data pipeline, this helps identify safety weaknesses and potential ways attackers could manipulate the system.

A = Cross-component correctness
E = Safety under attack

_Giải thích từng phương án:_
- **a**: Integration tests verify that the different components of the pipeline work correctly together. For a sensitive financial-data workflow, this is important because failures can occur at the boundaries between components even when individual components work correctly in isolation.
- **b**: Smoke tests are useful for quickly checking whether the system's basic functionality works after deployment, but they do not provide sufficient coverage for adversarial safety or detailed cross-component correctness.
- **c**: Unit tests are valuable for testing isolated logic, but testing only prompt-template rendering does not adequately cover the end-to-end pipeline or attacks such as prompt injection and malformed inputs.
- **d**: Regression testing is useful for detecting unexpected changes in output behavior, but it does not directly provide targeted coverage for adversarial attacks or verify all cross-component interactions.
- **e**: Adversarial testing directly evaluates how the system behaves under malicious, unexpected, or malformed inputs. For a financial-data pipeline, this helps identify safety weaknesses and potential ways attackers could manipulate the system.

---

### Câu 24

**Đáp án: A, C**

Correct answers from the source:
A. Define the metrics and the slices the deployment will monitor across normal and adversarial traffic.
C. Define the service-level objectives (SLOs) and the error budgets the deployment will be held to.

A. Before instrumentation, you need to determine what you are going to measure. Defining the metrics and relevant slices establishes the observability requirements and ensures the deployment collects meaningful data for both normal and adversarial traffic.

C. SLOs establish the target level of service performance and reliability. Defining them before instrumentation ensures the metrics and telemetry collected can be evaluated against meaningful objectives and error budgets.

A = Define what to measure and how to slice the data
C = Define SLOs and error budgets

_Giải thích từng phương án:_
- **a**: Before instrumentation, you need to determine what you are going to measure. Defining the metrics and relevant slices establishes the observability requirements and ensures the deployment collects meaningful data for both normal and adversarial traffic.
- **b**: Threshold tuning requires observed operational data. That data generally becomes available only after instrumentation has been implemented and the system has produced baseline measurements.
- **c**: SLOs establish the target level of service performance and reliability. Defining them before instrumentation ensures the metrics and telemetry collected can be evaluated against meaningful objectives and error budgets.
- **d**: Dashboards depend on the metrics and telemetry being available. While dashboard requirements can be planned early, building the operational dashboards is normally part of the implementation after the monitoring specifications have been defined.
- **e**: Runbooks and operational documentation are important, but they should be developed after the monitoring requirements, instrumentation, dashboards, and alerting behavior have been established.

---

### Câu 31

**Đáp án: B, E**

Correct answers from the source:
B. Compare the current system prompt and output schema configuration against the last known good version from before the maintenance window.
E. Replay a set of premaintenance requests against the current configuration and inspect the raw model output before downstream parsing.

B. The problem started immediately after a maintenance window, so comparing the current configuration with the last known good configuration is an effective way to identify changes that may have introduced the malformed JSON behavior.

E. Replaying known premaintenance requests provides a controlled way to compare behavior. Inspecting the raw model output before downstream parsing helps determine whether Claude is producing malformed JSON or whether the problem occurs later in the pipeline.

B = Compare current and last known-good configuration
E = Replay known requests and inspect raw output before parsing

_Giải thích từng phương án:_
- **a**: There is no evidence that stale cached prefixes caused the problem. Clearing the cache before establishing a baseline could introduce unnecessary changes and make the investigation harder to isolate.
- **b**: The problem started immediately after a maintenance window, so comparing the current configuration with the last known good configuration is an effective way to identify changes that may have introduced the malformed JSON behavior.
- **c**: Changing the model introduces another variable into the investigation. The existing configuration should first be examined to determine whether a maintenance-related configuration change caused the issue.
- **d**: Output truncation can cause malformed JSON, but there is no evidence that token limits are the cause here. Increasing max_tokens would be a configuration change before the underlying cause is established.
- **e**: Replaying known premaintenance requests provides a controlled way to compare behavior. Inspecting the raw model output before downstream parsing helps determine whether Claude is producing malformed JSON or whether the problem occurs later in the pipeline.

---

### Câu 34

**Đáp án: C**

Correct answer from the source:
C. Regression tests scored against a stable reference set of known-good behavior.

Regression testing compares the current behavior against a stable set of previously validated results. If a prompt-template update causes previously passing test cases to produce unexpected outputs, regression tests can identify those unintended changes.

C = Regression tests against a stable reference set of known-good behavior.

_Giải thích từng phương án:_
- **a**: Integration tests focus on whether multiple components work correctly together. They are useful for detecting interface and integration problems, but this scenario specifically concerns a change causing previously passing cases to behave differently.
- **b**: Adversarial tests are designed to identify security weaknesses and attack behaviors, such as prompt injection. They are not specifically intended to detect regressions caused by a prompt-template change.
- **c**: Regression testing compares the current behavior against a stable set of previously validated results. If a prompt-template update causes previously passing test cases to produce unexpected outputs, regression tests can identify those unintended changes.
- **d**: Smoke tests primarily verify that the system's basic functionality and availability remain intact after a change. They generally do not provide detailed comparison against previously known-good outputs.

---

### Câu 35

**Đáp án: C**

Correct answer from the source:
C. Move the long, repeated system prompt into a cacheable prefix and trim retrieved context to the spans relevant to each query.

This approach directly addresses both major cost drivers. Caching the repeated system prompt reduces the cost of repeatedly processing identical prefix content, while trimming retrieval to only relevant passages reduces the number of context tokens processed for each request.

C = Cache the repeated prompt prefix and trim retrieved context to query-relevant content.

_Giải thích từng phương án:_
- **a**: Increasing retrieval depth adds even more tokens to each request. Since the current cost is already dominated by large retrieved context, this would increase the primary cost driver rather than optimize it.
- **b**: Adding more repeated content makes the system prompt larger and increases token usage. It directly works against the goal of reducing the dominant prompt-related cost.
- **c**: This approach directly addresses both major cost drivers. Caching the repeated system prompt reduces the cost of repeatedly processing identical prefix content, while trimming retrieval to only relevant passages reduces the number of context tokens processed for each request.
- **d**: Using a heavier model generally increases inference cost and resource consumption. It does not address the repeated system prompt or excessive retrieved context that are causing the current cost problem.

---

### Câu 43

**Đáp án: C, E**

Correct answers from the source:
C. Enable prompt caching on the static policy preamble across the recurring calls.
E. Cache common retrieved sales chunks accessed across many of the daily queries.

C. The policy preamble accounts for 45% of the total cost and is repeated unchanged on every call. Prompt caching directly targets this dominant cost driver while preserving the full policy content, so it can reduce cost without changing the information provided to the model.

E. Frequently reused historical sales content can benefit from caching. This reduces repeated processing of the same context while preserving the underlying sales information, making it a safer cost optimization than reducing retrieval depth.

C = Enable prompt caching for the repeated static policy preamble.
E = Cache frequently reused historical sales chunks.

_Giải thích từng phương án:_
- **a**: Reducing the number of retrieved chunks could lower token usage, but it may remove relevant historical information and therefore affect projection accuracy. Since accuracy must remain unchanged, this is not the safest first optimization.
- **b**: Although removing unnecessary content could reduce token usage, changing the policy preamble may remove information that affects model behavior or compliance. It is therefore less reliable than caching the unchanged content.
- **c**: The policy preamble accounts for 45% of the total cost and is repeated unchanged on every call. Prompt caching directly targets this dominant cost driver while preserving the full policy content, so it can reduce cost without changing the information provided to the model.
- **d**: A smaller model could reduce inference costs, but it could also change the quality and accuracy of revenue projections. Since stakeholders explicitly require unchanged accuracy, changing the model is not the best first optimization.
- **e**: Frequently reused historical sales content can benefit from caching. This reduces repeated processing of the same context while preserving the underlying sales information, making it a safer cost optimization than reducing retrieval depth.

---

### Câu 45

**Đáp án: B, D**

Correct answers from the source:
B. Role-based access-control enforcement rate measured on a red-team dataset
D. Per-query token cost measured against the defined cost ceiling

B. This directly addresses the requirement that unauthorized roles must not receive patient data. Testing role-based access controls with adversarial or red-team cases can measure whether the system consistently prevents unauthorized data exposure.

D. This directly measures whether each query remains within the required cost constraint. Comparing actual token cost against the defined ceiling provides a clear operational metric for cost compliance.

B = Measure role-based access-control enforcement.
D = Measure per-query token cost against the defined ceiling.

_Giải thích từng phương án:_
- **a**: BLEU measures text similarity between generated summaries and reference summaries. It can be useful for evaluating output quality, but it does not directly measure access-control enforcement or whether the pipeline stays within its cost ceiling.
- **b**: This directly addresses the requirement that unauthorized roles must not receive patient data. Testing role-based access controls with adversarial or red-team cases can measure whether the system consistently prevents unauthorized data exposure.
- **c**: Throughput measures system capacity and performance. It does not directly indicate whether patient data is protected from unauthorized users or whether individual requests remain within the specified cost ceiling.
- **d**: This directly measures whether each query remains within the required cost constraint. Comparing actual token cost against the defined ceiling provides a clear operational metric for cost compliance.
- **e**: p95 latency is a useful performance metric, but the stated requirements concern cost control and authorization, not response speed.

---

### Câu 48

**Đáp án: B**

Correct answer from the source:
B. Expand the evaluation set to cover the geographic regions and tenure bands the tool will serve, and rescore the system on the expanded set before broader release.

The evaluation set should represent the intended user population. Expanding coverage across relevant geographic regions and tenure bands helps identify potential performance or fairness issues that may be hidden by the narrow original dataset. The system should then be rescored before broader deployment.

B = Expand the evaluation set to represent the intended population and rescore before broader release.

_Giải thích từng phương án:_
- **a**: Replacing quantitative evaluation with a small convenience sample would reduce the reliability and representativeness of the evaluation. The goal should be to improve coverage, not eliminate structured measurement.
- **b**: The evaluation set should represent the intended user population. Expanding coverage across relevant geographic regions and tenure bands helps identify potential performance or fairness issues that may be hidden by the narrow original dataset. The system should then be rescored before broader deployment.
- **c**: Narrowing the evaluation set further makes the evaluation less representative and can hide problems affecting other groups. Simplifying evaluation should not come at the expense of meaningful population coverage.
- **d**: High scores on a narrow subset do not demonstrate that the system will perform reliably across the full intended population. Broader evaluation is necessary before making a wider release decision.

---

### Câu 61

**Đáp án: D**

Correct answer from the source:
D. Maintain an adversarial evaluation set with version-attributed scoring so each upgrade is measured against the same set before promotion.

A stable adversarial evaluation set provides a consistent baseline for comparing model versions. Version-attributed scoring makes it possible to identify quality or safety drift and prevent a problematic version from being promoted.

D = Maintain a stable adversarial evaluation set and compare each model version against it before promotion.

_Giải thích từng phương án:_
- **a**: Disabling adversarial evaluation removes an important mechanism for detecting safety regressions before deployment. This increases the risk that a model-version change introduces undetected problems into production.
- **b**: Changing the evaluation set every time makes it difficult to establish a consistent baseline between model versions. Stable test cases are important for accurately identifying behavioral drift.
- **c**: Waiting for user complaints means the system is being evaluated after exposure to production users. Safety-relevant regressions should be detected before promotion whenever possible.
- **d**: A stable adversarial evaluation set provides a consistent baseline for comparing model versions. Version-attributed scoring makes it possible to identify quality or safety drift and prevent a problematic version from being promoted.

---

### Câu 63

**Đáp án: A, C**

Correct answers from the source:
A. Determine the minimum detectable effect size and the sample size needed for power.
C. Define the hypothesis and the primary success metric for the comparison.

A. Before running the experiment, you should determine the minimum detectable effect (MDE) and the required sample size. This ensures the experiment has enough statistical power to detect a meaningful difference between the two prompts.

C. The hypothesis and primary success metric must be defined before the experiment begins. Predefining them prevents changing the evaluation criteria after seeing the results and helps maintain an objective comparison.

A = Determine the MDE and required sample size for adequate statistical power.
C = Define the hypothesis and primary success metric before random assignment.

_Giải thích từng phương án:_
- **a**: Before running the experiment, you should determine the minimum detectable effect (MDE) and the required sample size. This ensures the experiment has enough statistical power to detect a meaningful difference between the two prompts.
- **b**: This is a post-experiment decision. You can only decide whether to promote, reject, or iterate after collecting and analyzing the experimental results.
- **c**: The hypothesis and primary success metric must be defined before the experiment begins. Predefining them prevents changing the evaluation criteria after seeing the results and helps maintain an objective comparison.
- **d**: Analysis occurs after the experiment has been executed and the required data has been collected.
- **e**: This belongs to the decision and reporting stage after the experiment has been analyzed. It is not a prerequisite for running the experiment.

---

### Câu 77

**Đáp án: B, D**

Correct answers from the source:
B. Curate and label the evaluation dataset to match the defined slices.
D. Define the metrics and slices the framework will report across representative, edge, and adversarial cases.

Evaluation requires predefined, measurable success criteria and an evaluation set that reflects the intended task distribution, including edge cases. Metrics and slices establish what will be measured, while curated reference labels enable the resulting outputs to be scored. Aggregating scores, reviewing failures, and publishing dashboard results occur after the deployment has been run on that dataset.

Learn more

---

### Câu 83

**Đáp án: C, E**

Correct answers from the source:
C. Determine whether the failure reproduces on the previous model version to test for a model mismatch.
E. Inspect the system-prompt grounding instructions to determine whether citation constraints remain intact.

Reproducing the behavior with the previous model version can isolate a model-version or model-routing mismatch when retrieval has remained unchanged. Reviewing the system prompt verifies that the instructions requiring answers to be grounded in retrieved content and constrained by citations have not been removed or weakened. Claude model updates can change instruction-following behavior, so Anthropic recommends testing applications when changing models.

Learn more

---

### Câu 90

**Đáp án: A, B**

Correct answers from the source:
A. Enable prompt caching on the static system-prompt prefix to reduce billable input tokens on repeated calls.
B. Route straightforward query types to a smaller, faster Claude model and reserve the full model for complex cases.

Prompt caching lets repeated calls reuse a static system-prompt prefix, so cached input is billed at a lower rate and avoids reprocessing that prefix. Routing straightforward requests to a smaller, faster model lowers inference cost and response time, while reserving the larger model for complex requests preserves quality where it matters. Increasing output limits, retrieving an entire corpus, or expanding every prompt adds processing or tokens rather than directly reducing both metrics.

Learn more

---

### Câu 130

**Đáp án: B**

Correct answer from the source:
B. The retrieval/indexing step is returning irrelevant or stale chunks.

Confident-but-wrong answers following a document refresh, with model and latency unchanged, point to retrieval feeding the model poor context, for example a broken re-index or mismatched embeddings. The other options would not be triggered specifically by a document refresh.

---

### Câu 147

**Đáp án: A**

Correct answer from the source:
A. Require summaries to average at least 4 out of 5 on a completeness rubric across a 500-claim sample

Correct. This criterion is specific (completeness rubric), measurable (numeric threshold), achievable (a 4/5 average rather than perfection), and relevant (tied directly to summary quality), and it defines a concrete sample size for measurement.

_Giải thích từng phương án:_
- **a**: Correct. This criterion is specific (completeness rubric), measurable (numeric threshold), achievable (a 4/5 average rather than perfection), and relevant (tied directly to summary quality), and it defines a concrete sample size for measurement.
- **b**: Incorrect. Requiring a perfect score from every adjuster is not achievable in practice; SMART criteria should be realistic targets grounded in frontier model capability, not unattainable perfection.
- **c**: Incorrect. "Sound less robotic" and "read more naturally" are not measurable without a defined metric or scale, so this fails the Measurable requirement of SMART criteria.
- **d**: Incorrect. This describes a manual sign-off process, not a measurable success criterion for the model's output quality, so it does not give the evaluation team a quantifiable target.

---

### Câu 151

**Đáp án: A**

Correct answer from the source:
A. The target is unachievable because it exceeds realistic frontier-model capability. It should instead be grounded in benchmark results, prior experiments, or comparable industry performance.

Correct. The target of 100% accuracy with zero tolerance is unachievable because it exceeds realistic frontier-model capability. It should be grounded in benchmark results, prior experiments, or comparable industry performance to ensure the success criterion is realistic and attainable.

_Giải thích từng phương án:_
- **a**: Correct. The target of 100% accuracy with zero tolerance is unachievable because it exceeds realistic frontier-model capability. It should be grounded in benchmark results, prior experiments, or comparable industry performance to ensure the success criterion is realistic and attainable.
- **b**: Incorrect. The target is already specific: 100% accuracy is a single numeric metric. The real problem is that it is unachievable, not that it lacks specificity, so replacing it with an arbitrary percentage like 95% without considering feasibility does not address the core issue.
- **c**: Incorrect. Accuracy targets are relevant and appropriate for reasoning tasks; the problem is the unrealistic threshold, not the use of an accuracy metric. Additionally, latency and cost are not the only meaningful production metrics-accuracy and safety are also critical.
- **d**: Incorrect. Open-ended reasoning tasks can be scored automatically using methods like LLM-based evaluation or rubric-based grading, so measurability is not the main problem. The core issue is that the 100% zero-tolerance target is unachievable and not grounded in realistic performance.

---

### Câu 152

**Đáp án: A**

Correct answer from the source:
A. Evaluate the leading prompt candidate on a separate held-out test set not used during iteration to confirm that improvements generalize beyond the development set.

Correct. Reusing the same development set throughout iterations risks overfitting, so the candidate may not generalize. Testing on a separate held-out set is essential to confirm that improvements extend beyond the development data.

_Giải thích từng phương án:_
- **a**: Correct. Reusing the same development set throughout iterations risks overfitting, so the candidate may not generalize. Testing on a separate held-out set is essential to confirm that improvements extend beyond the development data.
- **b**: Incorrect. Another round of refinement on the same set only deepens overfitting to that specific data, making the prompt less reliable on new examples. Maximizing the development score does not guarantee real-world performance.
- **c**: Incorrect. Discarding failing examples creates an artificially high accuracy that masks the prompt's true weaknesses. This cherry-picking prevents fair assessment and leads to an unreliable final metric.
- **d**: Incorrect. The highest score on the iteratively used development set likely reflects overfitting to that set's specific patterns. Production readiness requires validation on unseen data to ensure the prompt performs well in practice.

---

### Câu 153

**Đáp án: A, B, C**

Correct answers from the source:
A. On a use-case benchmark, accuracy on multi-step reasoning subtasks stays below threshold even after prompt revisions.
B. The workflow needs nuanced understanding across long chains of interdependent steps where partial errors compound.
C. Manual review shows the extraction errors resemble genuine reasoning mistakes rather than missing or truncated input.

A. Correct. Accuracy below threshold on multi-step reasoning subtasks that persists after prompt revisions indicates that the model's inherent reasoning capability is insufficient. This persistent underperformance points to a capability ceiling rather than a prompt engineering issue. Evaluating a more capable model like Claude Opus 4.8 is warranted.

B. Correct. A workflow that requires nuanced understanding across long chains of interdependent steps, where partial errors compound, is inherently complex and exceeds the typical strengths of a lighter model. Such complexity is a direct signal of a model-capability mismatch. A more capable model is better suited to handle this demanding reasoning.

C. Correct. When manual review shows extraction errors are genuine reasoning mistakes rather than issues from missing or truncated input, it highlights a fundamental limitation in the model's reasoning. This suggests the model is failing at logic or understanding, not just input processing. Upgrading the model may address these deep reasoning errors.

_Giải thích từng phương án:_
- **a**: Correct. Accuracy below threshold on multi-step reasoning subtasks that persists after prompt revisions indicates that the model's inherent reasoning capability is insufficient. This persistent underperformance points to a capability ceiling rather than a prompt engineering issue. Evaluating a more capable model like Claude Opus 4.8 is warranted.
- **b**: Correct. A workflow that requires nuanced understanding across long chains of interdependent steps, where partial errors compound, is inherently complex and exceeds the typical strengths of a lighter model. Such complexity is a direct signal of a model-capability mismatch. A more capable model is better suited to handle this demanding reasoning.
- **c**: Correct. When manual review shows extraction errors are genuine reasoning mistakes rather than issues from missing or truncated input, it highlights a fundamental limitation in the model's reasoning. This suggests the model is failing at logic or understanding, not just input processing. Upgrading the model may address these deep reasoning errors.
- **d**: Incorrect. Exceeding the monthly budget is a cost-management concern and does not indicate whether the current model is capable enough for the task. Moving to a more expensive model would likely increase costs, making this observation irrelevant to a capability mismatch.
- **e**: Incorrect. Occasional timeouts due to ordinary network latency are an infrastructure issue external to the model. This type of failure does not reflect the model's reasoning ability and can occur with any model regardless of capability.
- **f**: Incorrect. A prompt designed for an older model may not leverage the current model's strengths and should be adapted and retested before judging capability. Without prompt optimization, poor performance cannot be attributed to a model-capability mismatch.

---

### Câu 160

**Đáp án: A**

Correct answer from the source:
A. Query the Usage and Cost Admin API grouped by workspace and model to reconcile spend against token consumption

Correct - the Usage and Cost Admin API supports grouping by workspace and model, which directly answers where the added spend is coming from.

_Giải thích từng phương án:_
- **a**: Correct - the Usage and Cost Admin API supports grouping by workspace and model, which directly answers where the added spend is coming from.
- **b**: Re-running the evaluation set measures output quality, not which workspace or model is responsible for the cost increase.
- **c**: Expanding the agent's own tool permissions to inspect billing is unnecessary and unrelated to how usage and cost reporting is retrieved.
- **d**: Manually reconciling ticket counts against invoices is far less precise than the granular, per-workspace and per-model data the API already provides.

---
