---
title: "CCAR-P · D7 · 29 câu để làm (từ T-Study)"
exams: [CCAR-P]
---

# CCAR-P · D7 Claude Code cho đội · 29 câu để làm

Trích từ bộ 166 câu ([cau-hoi-t-study-166-cau.md](cau-hoi-t-study-166-cau.md)). Nguồn không gắn domain, nên mình phân loại các câu D7 theo nội dung, đối chiếu phạm vi D7 trong [CCAR-P.md](../../exams/CCAR-P.md). Số câu dưới đây là **số thứ tự trong bộ 166 câu**. Các domain khác: D1 xem [ccar-p-d1-cau-hoi-thi.md](ccar-p-d1-cau-hoi-thi.md).

**Cách làm:** ghi đáp án ra giấy cho cả 29 câu, rồi mới kéo xuống phần **Đáp án**. Câu chọn nhiều chỉ tính đúng khi chọn đủ và đúng.

---

### Câu 4 (chọn 2)

You are compiling team-setup practices for a Claude Code rollout across an engineering organization.
Which two practices belong on the list? (Select two.)
Each correct answer presents a complete solution.

- A. Use project scope for personal editor preferences so the preferences apply consistently within the project.
- B. Apply managed configuration centrally for security-critical settings that must not be overridden by individual engineers.
- C. Use local scope for security-critical permission rules so each engineer can adapt them to ongoing work.
- D. Use user scope for team-shared MCP servers so every engineer on the team has consistent access.
- E. Use project scope for team-shared Model Context Protocol (MCP) servers and permission rules under version control.

---

### Câu 6 (chọn 1)

You are supporting an engineer whose Claude Code session reports a permission denial when the engineer expected the action to be allowed.
Which resolution step is most appropriate?

- A. Inspect the active permission rules across all scopes-managed, command-line, local, project, and user-to identify which rule is denying the action and confirm whether it should be amended or remain denied.
- B. Tell the engineer to retry the denied action verbatim repeatedly until the denial stops appearing, without inspecting the active permission rules to determine whether the denial is intentional.
- C. Disable the permission system entirely across all scopes to remove the denial, eliminating all tool-pattern and deny-rule controls rather than identifying and amending the specific rule.
- D. Grant the engineer unrestricted Bash access to bypass the specific rule causing the denial, removing all tool-pattern constraints rather than amending only the rule in

---

### Câu 9 (chọn 2)

A Claude architect is auditing configuration scope assignments.
Which two statements correctly identify an appropriate use of user-scope configuration versus other scopes?
(Select two.)

- A. Defining MCP server endpoints shared by all contributors to a specific repository.
- B. Storing API authentication keys so they are not committed to version control.
- C. Enforcing a company-wide policy that disables a feature for all engineers.
- D. Persisting personal editor theme preferences that follow an engineer across projects.
- E. Saving a preferred Claude response language that applies to all repositories the engineer uses.

---

### Câu 13 (chọn 1)

You are investigating an MCP server that fails on first launch but succeeds on subsequent runs. System permission dialogs appeared during the first launch.
Which response is most appropriate?

- A. Treat the first-run failure as a permanent fault, replace the MCP server, and do not verify whether subsequent runs succeed.
- B. Reinstall the operating system to clear all permission state without first confirming whether the one- time permission grant caused the failure.
- C. Recognize the first-run permission grant as the cause, document the expected behavior in onboarding guidance, and confirm that subsequent runs succeed.
- D. Disable operating-system permission dialogs entirely, accept the resulting security implications, and proceed without confirming whether the failure recurs.

---

### Câu 27 (chọn 1)

You are integrating Claude Code into a workflow that runs against a production database.
Which guardrail design most directly preserves safety on data-modifying operations?

- A. Allow Claude Code to write directly to the production database without subagent scoping, read-only credential defaults, or human confirmation gates on data-modifying operations.
- B. Configure the database MCP server with a fully privileged credential that can perform any read or write operation, and allow all operations to proceed without explicit human confirmation.
- C. Disable all logging and auditing on database operations through the MCP server to reduce alert noise, removing the observability needed to detect unintended data modifications.
- D. Configure the database MCP server with a read-only credential by default, restrict the subagent's tool list to read-only operations, and require explicit human confirmation on any operation that would modify data.

---

### Câu 29 (chọn 1)

You are reviewing a peer's Claude Code permission rules for an enterprise rollout. The rules grant unrestricted
Bash access to all projects across all developers.
Which response is most appropriate?

- A. Add unrestricted access to additional tool categories as well, so that Bash is not asymmetrically more permissive than other tools, expanding the attack surface further in the name of consistency.
- B. Approve the unrestricted Bash access as written on the grounds that narrowing the rules would add nfiguration complexity, accepting the full attack surface for all engineers across all projects.
- C. Replace unrestricted Bash with narrowly scoped tool patterns that allow only the specific commands the workflows require, and add explicit deny rules for sensitive operations.
- D. Disable all permission rules for the enterprise rollout so every command across every project runs without any tool-pattern scoping or explicit deny rules for sensitive operations.

---

### Câu 32 (chọn 2)

You are compiling a diagnostic toolkit for Claude Code operational issues.
Which two diagnostic actions belong in the toolkit? (Select two.)
Each correct answer presents a complete solution.

- A. Increase the model sampling temperature so that intermittent issues surface more frequently for analysis.
- B. File a support ticket with vendor support before any local reproduction or evidence collection.
- C. Reproduce the issue with a minimal reproduction case that isolates one variable at a time.
- D. Roll back to the previous Claude Code version immediately to confirm whether the issue is version specific.
- E. List the configured Model Context Protocol (MCP) servers and inspect server status to identify connection failures.

---

### Câu 39 (chọn 1)

You are explaining the precedence of Claude Code configuration scopes to the team.
Which precedence ordering, from highest to lowest, is correct?

- A. Local # managed # user # command-line arguments # project
- B. Project # user # managed # local # command-line arguments
- C. Managed # command-line arguments # local # project # user
- D. User # project # local # command-line arguments # managed

---

### Câu 42 (chọn 1)

You are integrating Claude Code into the team's pull-request workflow. The team wants Al-assisted review without removing human approval.
Which integration design best fits this requirement?

- A. Claude Code reviews the pull request and posts a structured analysis as a comment, while a human reviewer etains the approval decision under the existing branch-protection rules
- B. Claude Code merges every pull request automatically after completing its analysis, bypassing human approval and the existing branch-protection rules.
- C. Claude Code disables all existing branch-protection rules to streamline the merge process, removing human approval as a required gate.
- D. Claude Code silently deletes pull requests it assesses as low quality without posting a comment or notifying the author.

---

### Câu 47 (chọn 1)

You are defining when to introduce a project subagent versus relying on Claude Code's general capabilities.
Which scenario most directly justifies a dedicated subagent?

- A. The team has a recurring specialized task, such as database schema review, that requires a focused system prompt, narrow tool permissions, and a specific model selection across many sessions.
- B. The team has a one-time ad hoc question that will not recur and does not require a focused system prompt, narrow tool permissions, or dedicated model selection.
- C. The team has no recurring specialized tasks and uses Claude Code only for isolated general-purpose work that does not justify a dedicated system prompt or tool scope.
- D. The team wants every Claude Code interaction to use the same generic system prompt with no task- specific specialization, narrow tool permissions, or dedicated model selection.

---

### Câu 58 (chọn 1)

You are identifying inefficiency in a Claude Code workflow where each engineer manually re-explains the project's conventions and architecture in every session.
Which adjustment most directly removes this inefficiency?

- A. Forbid the use of Claude Code on the project entirely to avoid the session-initialization overhead, accepting that the team loses all Al-assisted development productivity for this codebase.
- B. Capture the project's conventions and architecture in a project-scoped CLAUDE.md (or equivalent persistent project-context file) committed to the repository, so each session loads it automatically.
- C. Tell each engineer to retype the project conventions and architecture context more quickly at the start of eachsession, reducing time lost without eliminating the repeated manual effort.
- D. Remove all documented project conventions and architectural standards so engineers have nothing to re-explain at session start, accepting the loss of consistency and shared coding standards.

---

### Câu 59 (chọn 1)

You are integrating Al-assisted tooling into the team's documentation workflow. The team wants generated documentation that stays grounded in the actual code.
Which integration approach best fits this requirement?

- A. Generate documentation from the model's training-data recall without reading any of the actual repository code, cepting that the output will not reflect the current implementation.
- B. Have the subagents publish generated documentation directly to the public-facing site without passing through the team's normal review workflow or any human approval step.
- C. Configure subagents that read the relevant code files via filesystem and code-search tools, generate the documentation, and emit changes through the team's normal review workflow.
- D. Disable all filesystem and code-search tools so the subagents cannot read any repository code, accepting that cumentation generation will be entirely disconnected from the actual implementation.

---

### Câu 73 (chọn 1)

An engineer accidentally commits an API key to the repository by placing it in .claude/settings.json.

Which configuration design principle was breached?

- A. Project-scope configuration should always override user-scope configuration.
- B. Managed configuration must be applied before project-scope configuration is read.
- C. Credentials must be resolved at runtime from a secret store and never stored in version-controlled files.
- D. MCP server definitions must reside in environment variables to prevent scope conflicts.

---

### Câu 92 (chọn 1)

You are troubleshooting a Claude Code session in which its subagent uses 50,000 context tokens before the engineer types even a single message.

Which root cause is most likely?

- A. The developer's keyboard layout or input-method configuration is the cause of the elevated context consumption, introducing extra tokens before the engineer types any message.
- B. Many MCP servers are configured, each contributing tool definitions to the context budget; Tool Search is not enabled, so all definitions load upfront.
- C. The model has internal personal preferences or default behaviors that silently consume large portions of context budget before any user message is processed, independent of tool configuration.
- D. The font rendering or display-scaling settings of the IDE are converting visual output into additional context tokens, causing the high pre-session context consumption.

---

### Câu 93 (chọn 1)

You are assisting an engineer whose newly added MCP server is not appearing in their Claude Code session.

Which diagnostic step should be attempted first?

- A. Disable every MCP server in the configuration to isolate the issue, removing all tool access rather than confirming whether the new server is registered.
- B. Switch the team to a different Claude product family unrelated to the existing workflow, abandoning the current configuration rather than diagnosing the registration issue.
- C. Verify the MCP server is registered using the listing command, then reconnect the session if needed, since configuration changes typically require a restart to take effect.
- D. Reinstall the developer’s operating system from scratch, discarding all local configuration and tool state before attempting any targeted diagnostic steps.

---

### Câu 96 (chọn 2)

The engineering lead at Trenova Systems, Inc. is assessing two proposals to improve developer workflows with Claude-assisted tooling. Proposal A integrates Claude Code into the IDE for inline code generation and review. Proposal B sends all code-generation requests through a shared Slack bot with no IDE integration.

Which two observations most accurately assess these proposals against workflow-improvement objectives? (Select two.)

Choose two

- A. Proposal B is superior because centralizing requests in Slack creates an auditable log of all code-generation activity.
- B. Proposal B introduces workflow friction by requiring developers to leave the IDE, undermining the productivity objective.
- C. Proposal A reduces context switching by providing AI assistance at the point of development without requiring a separate tool.
- D. Proposal B improves workflow velocity because Slack notifications create an asynchronous review queue.
- E. Both proposals are equivalent because the model capabilities are identical regardless of the integration point.

---

### Câu 98 (chọn 2)

A Claude architect is setting up a shared Claude Code environment for a 12-person development team.

Which two configuration choices most directly create a consistent, secure team environment? (Select two.)

Choose two

- A. Commit shared MCP server definitions and tool permissions in project-scope configuration files alongside the repository.
- B. Apply managed configuration to enforce non-overridable security and compliance policies across all team members.
- C. Set editor theme and display preferences at the project scope so they are uniform across workstations.
- D. Instruct each engineer to configure their preferred Claude model in personal user-scope settings.
- E. Store the team’s shared API key in the project-scope settings.json so all engineers use the same credential.

---

### Câu 99 (chọn 1)

A team manager needs every engineer working in the same repository to use identical MCP server definitions, without manually keeping them in sync.

Which configuration approach meets this requirement?

- A. managed configuration pushed to all endpoints by the administrator
- B. environment variables set at the operating-system level on each workstation
- C. project-scope .claude/settings.json and .mcp.json files committed to the repository
- D. each engineer maintains a personal ~/.claude/settings.json with the shared definitions

---

### Câu 105 (chọn 2)

You are deploying a standardized Claude Code configuration to an engineering team and need to complete the planning activities before piloting the configuration.

Which two steps must be completed BEFORE piloting the configuration with a small group of engineers? Each correct answer represents part of the solution. (Select two.)

Choose two

- A. Define the project-scope baseline covering Model Context Protocol (MCP) servers, permission rules, and subagents.
- B. Onboard every engineer in the organization to the new configuration through mandatory training sessions.
- C. Roll out the stabilized configuration to additional teams with documentation and a defined support channel.
- D. Identify the team workflows, security boundaries, and which decisions belong to managed configuration versus project scope.
- E. Iterate the configuration based on the pilot findings and stabilize the baseline before broader rollout.

---

### Câu 109 (chọn 2)

You are incorporating Claude Code into a team workflow and must complete the design and configuration steps before piloting the integrated workflow with a small group.

Which two steps must be completed BEFORE piloting the integrated workflow? Each correct answer represents part of the solution. (Select two.)

Choose two

- A. Document the integrated workflow with handoff criteria, permission boundaries, and on-call runbooks.
- B. Identify the workflow steps where AI-assisted tooling adds value and where human authority must remain.
- C. Negotiate the workflow change with affected teams and obtain formal sign-off from each manager.
- D. Iterate the integrated workflow based on pilot findings before broader rollout to the team.
- E. Configure the project-scope MCP servers, permissions, subagents, and persistent project context.

---

### Câu 112 (chọn 1)

A Claude architect must ensure that, once it is set, a security-hardening flag cannot be disabled by any individual engineer.

Which configuration scope correctly enforces this requirement?

- A. User scope (~/.claude/settings.json) on each engineer’s machine
- B. Environment variable defined in the CI/CD pipeline only
- C. Managed configuration applied centrally and marked as non-overridable
- D. Project scope (.claude/settings.json) committed to the repository

---

### Câu 115 (ghép Yes/No cho từng mệnh đề)

You are setting up Claude Code for a team that requires every engineer to use the same MCP server set, permission rules, and project context throughout the engineering monorepo.

Which configuration scope best meets this requirement?

- **row1.** Select the answer that correctly completes the sentence.

Chọn: User scope / Project scope / Local scope cho từng mệnh đề.

---

### Câu 121 (chọn 1)

Engineering leadership plans to deploy Claude Skills to 280 developers across 14 teams. The Skills will capture internal coding standards, code-review checklists, and incident-postmortem templates. Leadership has asked how Skill authorship should be governed so that Skills stay trustworthy without creating a bottleneck around one central team.

Which governance model should you recommend?

- A. Per-developer authorship across the 280 engineers with no team-level coordination required.
- B. Centralized authorship by a single platform team responsible for every Skill produced.
- C. Fully decentralized authorship across the 14 teams with no review before publication.
- D. Federated authorship across the 14 teams with a central review and publication gate.

---

### Câu 131 (chọn 1)

You are configuring Claude Code for a team that needs every engineer to share the same MCP server set, permission rules, and project context across the engineering monorepo.

Which configuration scope best supports this requirement?

- A. User scope, with the MCP server definitions and permission rules placed in each engineer's ~/.claude/settings.json and synchronized manually through a shared setup script outside version control.
- B. Local scope configured only on the lead architect's machine, with no configuration present on other engineers' machines and no mechanism to distribute MCP servers or permission rules.
- C. Project scope, with the configuration committed to the repository so every engineer working in the project receives the same MCP servers, permissions, and context.
- D. User scope configured individually on each engineer's machine, with no shared configuration committed to the repository and no guarantee of consistency across the team.

---

### Câu 148 (chọn 1)

A platform engineer sets CLAUDE_CODE_ENABLE_TELEMETRY=1 on every CI runner but the team's OTLP collector never receives any spans, metrics, or logs from Claude Code jobs. No other telemetry variables were configured.

What is the most likely cause of the missing data?

- A. The collector rejects every signal until CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1 is also set, regardless of which exporters are chosen
- B. Telemetry is enabled but no exporter was selected, so OTEL_METRICS_EXPORTER and OTEL_LOGS_EXPORTER default to producing no export at all
- C. The CLI only emits telemetry once the console exporter has been configured first as a required local fallback
- D. The organization's Admin API key must be exported through OTEL_EXPORTER_OTLP_HEADERS before the CLI will emit any signal

---

### Câu 163 (chọn 3)

A solutions architect is designing the initial rollout of Claude Code for a mid-size company with no existing device management. The company has developers on unmanaged laptops, wants centralized visibility into token spend, and needs org-wide policy to reach both local sessions and Claude Code on the web. Which set of decisions correctly matches each requirement to the right mechanism? (Select 3)

- A. Choose Claude for Teams or Enterprise as the API provider so Claude Code and claude.ai share one per-seat subscription with no infrastructure to run
- B. Use server-managed settings delivered from the claude.ai admin console, since it reaches both local and web sessions without requiring MDM
- C. Use the usage dashboard at claude.ai/analytics/claude-code for centralized spend visibility, available on Claude for Teams and Enterprise plans
- D. Deploy a plist-based managed-settings policy through macOS MDM as the primary policy channel, since it is the strongest enforcement mechanism available
- E. Rely exclusively on project-level .claude/settings.json files committed to each repository to establish organization-wide policy
- F. Configure Amazon Bedrock as the API provider so the company can use server-managed settings for centralized policy delivery

---

### Câu 164 (chọn 1)

A platform team is wiring Claude Code into a locked-down CI pipeline where no human is available to approve prompts, and only a pre-approved set of tools defined in permission rules should ever run.

Which permission mode fits this pipeline?

- A. dontAsk mode, which auto-denies anything not covered by an explicit allow rule
- B. acceptEdits mode, which auto-approves file edits and common filesystem commands
- C. plan mode, which restricts Claude to reads and a proposed plan with no execution
- D. auto mode, which relies on a classifier to approve most actions in real time

---

### Câu 165 (chọn 1)

During a long debugging session, Claude Code raises "Autocompact is thrashing: the context refilled to the limit..." immediately after automatic compaction completes, and it stops retrying. The team was asking Claude to read an entire 40,000-line production log file to find the root cause of an outage.

What is the most effective way to recover and continue the investigation?

- A. Raise CLAUDE_CODE_MAX_RETRIES so Claude Code keeps retrying compaction until the log file finishes loading successfully.
- B. Ask Claude to read the log file in smaller chunks, such as a specific line range, or delegate the analysis to a subagent instead.
- C. Set DISABLE_AUTO_COMPACT so Claude Code stops summarizing history and keeps the entire log output available for reference.
- D. Run /clear to discard the conversation, then paste only the final error line from the log file into a fresh session.

---

### Câu 166 (chọn 1)

A team's project relies on an internal MCP server for ticket lookups. Running /mcp shows the server status as connected, but Claude reports it has no tools available from that server and cannot look up tickets.

What is the correct next step to diagnose the failure?

- A. Select Reconnect for the server from /mcp, and if the tool count stays at zero, run claude --debug mcp to see the server's stderr output.
- B. Edit .mcp.json to change the server's command from a relative path to an absolute path, since a relative path always prevents any tools from loading.
- C. Approve the server from /mcp again, since project-scoped MCP servers silently stop returning tools after the one-time approval expires.
- D. Restart Claude Code with claude --safe-mode, since a server that reports zero tools while connected is always disabled under safe mode.

---

## Đáp án

### Câu 4

**Đáp án: B, E**

Correct answers from the source:
B. Apply managed configuration centrally for security-critical settings that must not be overridden by individual engineers.
E. Use project scope for team-shared Model Context Protocol (MCP) servers and permission rules under version control.

B. Managed configuration is appropriate for security-critical controls that need consistent enforcement across the organization. Central management prevents individual engineers from overriding important security policies.

E. Project scope is appropriate for team-shared configuration. Keeping MCP server settings and permission rules under version control improves consistency, reviewability, and change tracking across the engineering organization.

_Giải thích từng phương án:_
- **a**: Project scope is intended for team-shared configuration, not personal preferences. Personal editor preferences should generally remain at the user or local scope so they do not affect other engineers working on the project.
- **b**: Managed configuration is appropriate for security-critical controls that need consistent enforcement across the organization. Central management prevents individual engineers from overriding important security policies.
- **c**: Security-critical permission rules should not be individually adjustable when organizational consistency is required. Local configuration could allow engineers to weaken or bypass important security controls.
- **d**: User scope applies to an individual engineer, not the entire project team. Team-shared MCP servers should be configured at a shared project or managed organizational level.
- **e**: Project scope is appropriate for team-shared configuration. Keeping MCP server settings and permission rules under version control improves consistency, reviewability, and change tracking across the engineering organization.

---

### Câu 6

**Đáp án: A**

Correct answer from the source:
A. Inspect the active permission rules across all scopes-managed, command-line, local, project, and user-to identify which rule is denying the action and confirm whether it should be amended or remain denied.

The appropriate approach is to diagnose the active permission configuration rather than bypassing the security controls. Reviewing the applicable rules across scopes helps identify the exact rule responsible for the denial and determine whether the rule is intentional or needs to be changed.

_Giải thích từng phương án:_
- **a**: The appropriate approach is to diagnose the active permission configuration rather than bypassing the security controls. Reviewing the applicable rules across scopes helps identify the exact rule responsible for the denial and determine whether the rule is intentional or needs to be changed.
- **b**: Repeated retries do not address the underlying permission configuration. The denial may be intentional, so the correct approach is to inspect and understand the active rules first.
- **c**: Disabling the permission system removes important security controls and violates the principle of least privilege. Only the specific rule that is incorrectly denying the required action should be considered for amendment.
- **d**: Unrestricted Bash access creates an unnecessarily broad security exposure. The appropriate solution is to identify and adjust the specific permission rule if necessary, rather than granting unrestricted capabilities.

---

### Câu 9

**Đáp án: D, E**

Correct answers from the source:
D. Persisting personal editor theme preferences that follow an engineer across projects.
E. Saving a preferred Claude response language that applies to all repositories the engineer uses.

D. User scope is appropriate for personal preferences that should follow an individual engineer across different projects. An editor theme is a good example because it does not need to be shared with the entire team.

E. A preferred response language is also an individual user preference. User scope allows the preference to persist across the engineer's different repositories and projects without imposing it on other team members.

_Giải thích từng phương án:_
- **a**: MCP servers shared by contributors to a particular repository are better suited to project scope, because project-level configuration can be shared and maintained with the project rather than tied to one individual engineer.
- **b**: Authentication keys and other secrets require secure secret-management practices. Simply placing them in user-scope configuration is not the appropriate general solution for protecting sensitive credentials.
- **c**: Company-wide security or policy requirements should be enforced through managed/organizational configuration, rather than user scope. Individual engineers should not be able to override centrally required controls.
- **d**: User scope is appropriate for personal preferences that should follow an individual engineer across different projects. An editor theme is a good example because it does not need to be shared with the entire team.
- **e**: A preferred response language is also an individual user preference. User scope allows the preference to persist across the engineer's different repositories and projects without imposing it on other team members.

---

### Câu 13

**Đáp án: C**

Correct answer from the source:
C. Recognize the first-run permission grant as the cause, document the expected behavior in onboarding guidance, and confirm that subsequent runs succeed.

The appearance of system permission dialogs during the first launch is a strong indication that the initial failure was related to one-time operating-system authorization. The appropriate response is to document this expected first-run behavior and verify that the MCP server works normally afterward.

_Giải thích từng phương án:_
- **a**: The fact that the MCP server succeeds on subsequent runs strongly suggests that the initial failure may be related to first-run permissions or authorization. Replacing the server without investigating would be unnecessary and could fail to address the actual cause.
- **b**: Reinstalling the operating system is an extreme and unnecessary troubleshooting step. The permission dialogs provide a much more relevant clue that should be investigated first.
- **c**: The appearance of system permission dialogs during the first launch is a strong indication that the initial failure was related to one-time operating-system authorization. The appropriate response is to document this expected first-run behavior and verify that the MCP server works normally afterward.
- **d**: Disabling operating-system permission controls unnecessarily weakens security protections. The better approach is to understand the permission requirement, document it, and verify successful subsequent operation.

---

### Câu 27

**Đáp án: D**

Correct answer from the source:
D. Configure the database MCP server with a read-only credential by default, restrict the subagent's tool list to read-only operations, and require explicit human confirmation on any operation that would modify data.

This provides defense in depth. Read-only credentials establish a safe default, tool scoping limits what the subagent can access, and explicit human confirmation creates an additional control before potentially destructive or consequential operations are performed.

_Giải thích từng phương án:_
- **a**: This design provides excessive privileges and removes important safety controls. A production database should not be exposed to unrestricted automated write operations because an unintended action could modify or delete critical data.
- **b**: A fully privileged credential violates the principle of least privilege. Removing confirmation for write operations also eliminates an important human control over potentially irreversible changes.
- **c**: Disabling logging removes valuable auditability and observability. Production database operations should generally be traceable so unexpected or unauthorized changes can be investigated.
- **d**: This provides defense in depth. Read-only credentials establish a safe default, tool scoping limits what the subagent can access, and explicit human confirmation creates an additional control before potentially destructive or consequential operations are performed.

---

### Câu 29

**Đáp án: C**

Correct answer from the source:
C. Replace unrestricted Bash with narrowly scoped tool patterns that allow only the specific commands the workflows require, and add explicit deny rules for sensitive operations.

This is the safest approach. Narrowly scoped permissions ensure Claude Code can perform the required operations without unnecessary privileges. Explicit deny rules provide an additional layer of protection for sensitive commands and operations.

_Giải thích từng phương án:_
- **a**: Expanding unrestricted access does not solve the security problem. It would increase the attack surface and give developers broader capabilities than their workflows require.
- **b**: Enterprise permissions should follow the principle of least privilege. Configuration complexity is not a sufficient reason to accept unrestricted access to potentially powerful commands.
- **c**: This is the safest approach. Narrowly scoped permissions ensure Claude Code can perform the required operations without unnecessary privileges. Explicit deny rules provide an additional layer of protection for sensitive commands and operations.
- **d**: Disabling permissions entirely removes the security boundary and creates an unnecessarily large attack surface. Enterprise deployments require controlled and auditable access.

---

### Câu 32

**Đáp án: C, E**

Correct answers from the source:
C. Reproduce the issue with a minimal reproduction case that isolates one variable at a time.
E. List the configured Model Context Protocol (MCP) servers and inspect server status to identify connection failures.

C. A minimal reproduction case is a fundamental troubleshooting technique. By reducing the workflow and changing one variable at a time, you can determine which component or configuration is responsible for the failure.

E. MCP servers are important dependencies in Claude Code workflows. Checking the configured servers and their status can quickly identify connection, availability, or configuration problems that may be causing the operational issue.

C = Reproduce the issue using a minimal reproduction case.
E = Inspect configured MCP servers and their connection status.

_Giải thích từng phương án:_
- **a**: Changing the sampling temperature introduces another variable and can make the system's behavior less consistent. It is not a reliable first-line diagnostic technique for isolating Claude Code operational issues.
- **b**: Support escalation can be appropriate when internal investigation is insufficient, but you should first reproduce the issue and collect relevant evidence whenever possible. This gives the support team useful diagnostic information.
- **c**: A minimal reproduction case is a fundamental troubleshooting technique. By reducing the workflow and changing one variable at a time, you can determine which component or configuration is responsible for the failure.
- **d**: An immediate rollback changes the environment before the issue has been properly characterized. Version comparison can be useful later, but first you should collect evidence and isolate the problem.
- **e**: MCP servers are important dependencies in Claude Code workflows. Checking the configured servers and their status can quickly identify connection, availability, or configuration problems that may be causing the operational issue.

---

### Câu 39

**Đáp án: C**

Correct answer from the source:
C. Managed # command-line arguments # local # project # user

This ordering correctly places the scopes from highest to lowest precedence:
Managed → Command-line arguments → Local → Project → User
This precedence determines which configuration takes effect when settings from multiple scopes apply to the same behavior.

C = Managed → Command-line arguments → Local → Project → User

_Giải thích từng phương án:_
- **a**: This ordering places local configuration above managed and command-line settings. It does not reflect the intended precedence hierarchy for Claude Code configuration.
- **b**: Project configuration is not the highest-precedence scope in this ordering. This option also places command-line arguments too low.
- **c**: This ordering correctly places the scopes from highest to lowest precedence: Managed → Command-line arguments → Local → Project → User This precedence determines which configuration takes effect when settings from multiple scopes apply to the same behavior.
- **d**: This reverses the hierarchy by placing user scope above managed configuration and puts managed configuration at the lowest level.

---

### Câu 42

**Đáp án: A**

Correct answer from the source:
A. Claude Code reviews the pull request and posts a structured analysis as a comment, while a human reviewer etains the approval decision under the existing branch-protection rules

This design keeps Claude Code in an assistive role while preserving human accountability. Claude can analyze the pull request and provide useful feedback, but the human reviewer remains responsible for the final approval decision. Existing branch-protection rules also maintain an important safety and governance control.

A = Claude provides structured AI-assisted review while human reviewers retain the final approval decision.

_Giải thích từng phương án:_
- **a**: This design keeps Claude Code in an assistive role while preserving human accountability. Claude can analyze the pull request and provide useful feedback, but the human reviewer remains responsible for the final approval decision. Existing branch-protection rules also maintain an important safety and governance control.
- **b**: Automatic merging removes the required human approval gate and bypasses established branch protections. This does not meet the team's requirement for AI assistance while retaining human oversight.
- **c**: Disabling branch protection weakens the team's existing security and governance controls. It also directly conflicts with the requirement to retain human approval.
- **d**: Deleting pull requests without human review or notification creates an unaccountable and potentially destructive workflow. Claude should assist reviewers rather than independently take irreversible actions.

---

### Câu 47

**Đáp án: A**

Correct answer from the source:
A. The team has a recurring specialized task, such as database schema review, that requires a focused system prompt, narrow tool permissions, and a specific model selection across many sessions.

A dedicated subagent is appropriate when a task is recurring, specialized, and requires consistent configuration. A focused system prompt, restricted tool permissions, and task-appropriate model selection allow the subagent to operate within a clearly defined scope while reducing unnecessary access.

A = Use a dedicated subagent for recurring specialized work that benefits from focused instructions, narrow permissions, and task-specific model selection.

_Giải thích từng phương án:_
- **a**: A dedicated subagent is appropriate when a task is recurring, specialized, and requires consistent configuration. A focused system prompt, restricted tool permissions, and task-appropriate model selection allow the subagent to operate within a clearly defined scope while reducing unnecessary access.
- **b**: A one-time, general-purpose task does not justify the additional configuration and maintenance overhead of a dedicated subagent. Claude Code's general capabilities are sufficient.
- **c**: Without a recurring specialized workload, there is little reason to create a dedicated subagent. The general Claude Code environment is more appropriate.
- **d**: A generic configuration without task specialization does not provide the main benefits of a subagent. Dedicated subagents are valuable precisely when they can provide focused instructions, scoped permissions, and task-specific behavior.

---

### Câu 58

**Đáp án: B**

Correct answer from the source:
B. Capture the project's conventions and architecture in a project-scoped CLAUDE.md (or equivalent persistent project-context file) committed to the repository, so each session loads it automatically.

A project-scoped CLAUDE.md provides persistent project context that can be reused across sessions. This eliminates the need for engineers to repeatedly explain the same architecture, conventions, and project instructions, while keeping the information version-controlled and shared with the team.

B = Store project conventions and architecture in a project-scoped CLAUDE.md so every Claude Code session can load the shared context automatically.

_Giải thích từng phương án:_
- **a**: This eliminates the inefficiency by eliminating Claude Code itself, but it also removes the team's AI-assisted development capability. It is not an effective solution to the underlying context-management problem.
- **b**: A project-scoped CLAUDE.md provides persistent project context that can be reused across sessions. This eliminates the need for engineers to repeatedly explain the same architecture, conventions, and project instructions, while keeping the information version-controlled and shared with the team.
- **c**: This only makes the existing inefficient process faster. It does not eliminate the repeated manual work or provide consistent persistent context.
- **d**: Removing project standards sacrifices consistency and governance rather than solving the context problem. The correct approach is to preserve the standards in persistent project context.

---

### Câu 59

**Đáp án: C**

Correct answer from the source:
C. Configure subagents that read the relevant code files via filesystem and code-search tools, generate the documentation, and emit changes through the team's normal review workflow.

This approach grounds the documentation in the actual repository implementation. Filesystem and code-search tools allow the subagents to inspect current code, while the normal review workflow provides human oversight and quality control before publication.

C = Have subagents inspect the actual code, generate grounded documentation, and submit changes through the normal review workflow.

_Giải thích từng phương án:_
- **a**: Training-data recall may be outdated or unrelated to the current repository. Without access to the actual code, the generated documentation cannot reliably reflect the current implementation.
- **b**: Direct publication bypasses the team's review and approval process and could allow inaccurate or inappropriate documentation to reach users. AI-generated changes should follow the existing review workflow.
- **c**: This approach grounds the documentation in the actual repository implementation. Filesystem and code-search tools allow the subagents to inspect current code, while the normal review workflow provides human oversight and quality control before publication.
- **d**: Removing access to the repository prevents the system from grounding its documentation in the current codebase, which directly conflicts with the requirement.

---

### Câu 73

**Đáp án: C**

Correct answer from the source:
C. Credentials must be resolved at runtime from a secret store and never stored in version-controlled files.

API keys are credentials and must not be committed to version-controlled configuration files, where repository access and history can expose them. They should be supplied securely at runtime, such as through a secret store or protected environment-based mechanism. Anthropic documents using a key helper that retrieves a key from a Vault secret for dynamic credentials.

Learn more

---

### Câu 92

**Đáp án: B**

Correct answer from the source:
B. Many MCP servers are configured, each contributing tool definitions to the context budget; Tool Search is not enabled, so all definitions load upfront.

When Tool Search is disabled, Claude Code loads all configured MCP tool definitions into the context window at startup. A large collection of MCP servers can therefore consume tens of thousands of tokens before any engineer message is entered.

Learn more

---

### Câu 93

**Đáp án: C**

Correct answer from the source:
C. Verify the MCP server is registered using the listing command, then reconnect the session if needed, since configuration changes typically require a restart to take effect.

claude mcp list confirms whether an MCP server is configured and reports its health status, such as connected, authentication required, or failed to connect. This establishes whether the issue is registration or session connectivity before taking disruptive action; reconnecting the session can refresh the active MCP state when necessary.

Learn more

---

### Câu 96

**Đáp án: B, C**

Correct answers from the source:
B. Proposal B introduces workflow friction by requiring developers to leave the IDE, undermining the productivity objective.
C. Proposal A reduces context switching by providing AI assistance at the point of development without requiring a separate tool.

AI assistance integrated directly into the IDE reduces context switching and supports code generation and review at the point where development work occurs. Requiring developers to submit requests through Slack takes them out of that environment and adds workflow friction, which undermines the productivity objective.

---

### Câu 98

**Đáp án: A, B**

Correct answers from the source:
A. Commit shared MCP server definitions and tool permissions in project-scope configuration files alongside the repository.
B. Apply managed configuration to enforce non-overridable security and compliance policies across all team members.

Project-scoped configuration can be committed with the repository so all contributors receive the same MCP server definitions and tool-permission baseline. Managed configuration takes precedence over user and project settings and cannot be overridden, enabling organization-wide enforcement of security and compliance policies. Credentials should be kept out of committed project settings and supplied through secure credential mechanisms or environment variables.

Learn more

---

### Câu 99

**Đáp án: C**

Correct answer from the source:
C. project-scope .claude/settings.json and .mcp.json files committed to the repository

Project-scope MCP servers are stored in the repository’s .mcp.json and are designed to be committed to version control, allowing all project contributors to share the same MCP server definitions. A committed project settings file can accompany that shared repository configuration.

Learn more

---

### Câu 105

**Đáp án: A, D**

Correct answers from the source:
A. Define the project-scope baseline covering Model Context Protocol (MCP) servers, permission rules, and subagents.
D. Identify the team workflows, security boundaries, and which decisions belong to managed configuration versus project scope.

A controlled pilot requires defining the applicable team workflows and security boundaries, including which controls must be centrally managed and which belong to a project. That decision enables a project-scope baseline for shared MCP servers, permission rules, and subagents. Claude Code distinguishes centrally managed settings from shared project settings, and project-scoped MCP servers are intended for team-shared configuration. Organization-wide training, broader rollout, and post-pilot refinement follow rather than precede the pilot.

Learn more

---

### Câu 109

**Đáp án: B, E**

Correct answers from the source:
B. Identify the workflow steps where AI-assisted tooling adds value and where human authority must remain.
E. Configure the project-scope MCP servers, permissions, subagents, and persistent project context.

A Claude Code pilot needs an explicit division between workflow activities where AI assistance adds value and activities that remain under human authority. It also needs the project’s operational configuration in place: MCP integrations, permission controls, specialized subagents, and persistent project instructions/context. Claude Code documents project-scoped MCP setup, permissions, subagents, and project memory as distinct configuration mechanisms that establish those capabilities and boundaries.

Learn more

---

### Câu 112

**Đáp án: C**

Correct answer from the source:
C. Managed configuration applied centrally and marked as non-overridable

Claude Code applies centrally deployed managed settings above user, project, local, and command-line configuration, preventing an engineer from overriding an enforced security policy. A managed policy is therefore the appropriate scope for an organization-wide non-overridable hardening flag.

Learn more

---

### Câu 115

**Đáp án: row1=B**

Correct answer from the source:
Select the answer that correctly completes the sentence. — Project scope

Project scope stores repository-level configuration that can be version-controlled and shared with all collaborators. User and local scopes are personal or machine-specific, so they cannot reliably enforce a common MCP server set, permissions, and project context across a team.

---

### Câu 121

**Đáp án: D**

Correct answer from the source:
D. Federated authorship across the 14 teams with a central review and publication gate.

Federated authorship enables each team to create and maintain Skills for its own domain, distributing the authoring workload. A central review and publication gate ensures that shared Skills meet organization-wide quality, security, consistency, and trust requirements before they become broadly available.

---

### Câu 131

**Đáp án: C**

Correct answer from the source:
C. Project scope, with the configuration committed to the repository so every engineer working in the project receives the same MCP servers, permissions, and context.

Project scope is designed for configuration that must be shared by everyone working in a repository. Committing the approved configuration provides versioning, review history, repeatable onboarding, and consistent MCP and permission behavior across the monorepo. User scope is intended primarily for individual preferences and personal rules, so independently maintained user files create configuration drift. Local scope affects only one person in one project and is therefore unsuitable for team-wide distribution. A lead architect's local configuration cannot establish a shared environment. Claude Code documentation specifically describes .claude/settings.json as the shared project settings file that teams check into source control. Security-critical policies that must not be overridden should additionally be enforced through managed organizational settings rather than relying exclusively on repository configuration. Claude Code: Settings files and precedence

---

### Câu 148

**Đáp án: B**

Correct answer from the source:
B. Telemetry is enabled but no exporter was selected, so OTEL_METRICS_EXPORTER and OTEL_LOGS_EXPORTER default to producing no export at all

Correct. Enabling telemetry alone does not choose a destination. Each signal has its own exporter switch (OTEL_METRICS_EXPORTER, OTEL_LOGS_EXPORTER, OTEL_TRACES_EXPORTER), and leaving them unset means nothing is exported even though telemetry generation is on.

_Giải thích từng phương án:_
- **a**: Incorrect. The enhanced telemetry beta flag is only required to unlock distributed tracing spans; metrics and log events do not depend on it, and it has no bearing on whether an exporter is configured.
- **b**: Correct. Enabling telemetry alone does not choose a destination. Each signal has its own exporter switch (OTEL_METRICS_EXPORTER, OTEL_LOGS_EXPORTER, OTEL_TRACES_EXPORTER), and leaving them unset means nothing is exported even though telemetry generation is on.
- **c**: Incorrect. The console exporter is one optional choice among several (otlp, prometheus, console, none); it is not a prerequisite the CLI requires before other exporters will function.
- **d**: Incorrect. OTEL_EXPORTER_OTLP_HEADERS carries authentication for the collector endpoint, not an Anthropic Admin API key, and its absence would cause auth failures at the collector, not a total absence of any emitted telemetry.

---

### Câu 163

**Đáp án: A, B, C**

Correct answers from the source:
A. Choose Claude for Teams or Enterprise as the API provider so Claude Code and claude.ai share one per-seat subscription with no infrastructure to run
B. Use server-managed settings delivered from the claude.ai admin console, since it reaches both local and web sessions without requiring MDM
C. Use the usage dashboard at claude.ai/analytics/claude-code for centralized spend visibility, available on Claude for Teams and Enterprise plans

A. Correct. For a company with no infrastructure to run and both Claude Code and claude.ai usage, Claude for Teams or Enterprise as the provider is the default recommendation, combining both products under one per-seat subscription.

B. Correct. Server-managed settings are delivered from the admin console with no device management infrastructure required, and unlike endpoint-managed settings, they also reach Claude Code on the web, matching the requirement to cover both surfaces.

C. Correct. The usage dashboard at claude.ai/analytics/claude-code is included on Claude for Teams and Enterprise plans and provides the centralized spend visibility the architect needs without building custom OpenTelemetry infrastructure.

_Giải thích từng phương án:_
- **a**: Correct. For a company with no infrastructure to run and both Claude Code and claude.ai usage, Claude for Teams or Enterprise as the provider is the default recommendation, combining both products under one per-seat subscription.
- **b**: Correct. Server-managed settings are delivered from the admin console with no device management infrastructure required, and unlike endpoint-managed settings, they also reach Claude Code on the web, matching the requirement to cover both surfaces.
- **c**: Correct. The usage dashboard at claude.ai/analytics/claude-code is included on Claude for Teams and Enterprise plans and provides the centralized spend visibility the architect needs without building custom OpenTelemetry infrastructure.
- **d**: Incorrect. The company has no existing device management, so introducing MDM as the primary channel contradicts the stated constraint; server-managed settings are the appropriate fit for unmanaged devices instead.
- **e**: Incorrect. Project-level settings are the lowest-precedence tier below managed settings and can be freely overridden by local or user settings, so they cannot establish organization-wide, non-overridable policy.
- **f**: Incorrect. Server-managed settings are explicitly not available when using third-party model providers like Amazon Bedrock; choosing Bedrock would require a self-hosted Claude apps gateway instead of native server-managed settings, and it does not unify Claude Code and claude.ai billing as required.

---

### Câu 164

**Đáp án: A**

Correct answer from the source:
A. dontAsk mode, which auto-denies anything not covered by an explicit allow rule

Correct. dontAsk mode only executes actions matching pre-approved allow rules and read-only commands, auto-denying everything else instead of prompting, which makes a session fully non-interactive and safe for a CI pipeline with no human available.

_Giải thích từng phương án:_
- **a**: Correct. dontAsk mode only executes actions matching pre-approved allow rules and read-only commands, auto-denying everything else instead of prompting, which makes a session fully non-interactive and safe for a CI pipeline with no human available.
- **b**: Incorrect. acceptEdits still prompts for Bash commands outside its narrow auto-approved filesystem set, so an unattended CI run could stall waiting on a prompt that no human is present to answer.
- **c**: Incorrect. plan mode prevents any execution at all, including of pre-approved tools, so it cannot let a pipeline actually apply pre-approved fixes or changes.
- **d**: Incorrect. auto mode uses a classifier to approve actions dynamically rather than restricting execution to a fixed, pre-approved allow list, which does not match the requirement that only pre-approved tools ever run.

---

### Câu 165

**Đáp án: B**

Correct answer from the source:
B. Ask Claude to read the log file in smaller chunks, such as a specific line range, or delegate the analysis to a subagent instead.

Correct. Auto-compaction succeeded but the oversized file output immediately refilled the context window several times in a row, so Claude Code stopped retrying to avoid wasted API calls. Reading the file in smaller chunks or moving the work to a subagent's separate context window is the documented recovery path.

_Giải thích từng phương án:_
- **a**: Incorrect. CLAUDE_CODE_MAX_RETRIES governs retries of failed API requests, not the compaction-thrashing loop. Thrashing happens because the file itself refills the context after each compaction, so retrying compaction more times does not solve the underlying problem.
- **b**: Correct. Auto-compaction succeeded but the oversized file output immediately refilled the context window several times in a row, so Claude Code stopped retrying to avoid wasted API calls. Reading the file in smaller chunks or moving the work to a subagent's separate context window is the documented recovery path.
- **c**: Incorrect. Disabling auto-compaction removes the safeguard that prevents the context window from overflowing, so it would make the thrashing problem worse, not better, since the full log would still need to fit in context.
- **d**: Incorrect. This is more drastic than necessary and discards useful investigation context. The documented recovery steps are to chunk the file, use a targeted /compact, or delegate to a subagent, not to abandon the conversation entirely.

---

### Câu 166

**Đáp án: A**

Correct answer from the source:
A. Select Reconnect for the server from /mcp, and if the tool count stays at zero, run claude --debug mcp to see the server's stderr output.

Correct. A server that shows connected but lists zero tools has started but isn't returning a tool list. The documented step is to select Reconnect from /mcp, and if the count stays at zero, run claude --debug mcp to inspect the server's stderr output.

_Giải thích từng phương án:_
- **a**: Correct. A server that shows connected but lists zero tools has started but isn't returning a tool list. The documented step is to select Reconnect from /mcp, and if the count stays at zero, run claude --debug mcp to inspect the server's stderr output.
- **b**: Incorrect. A relative path in command or args typically causes the server to fail to start entirely, which shows as failed in /mcp, not connected with zero tools. That is not the situation described here.
- **c**: Incorrect. Project-scoped approval does not silently expire; once approved, a server stays enabled. This does not explain a connected server returning no tools.
- **d**: Incorrect. Safe mode disables all MCP servers for the session, so the server would not show as connected at all, let alone connected with zero tools. This is not a diagnostic step for this symptom.

---
