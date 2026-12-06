---
title: "CCAR-P · Bản mới v1.1 (từ 07/12/2026)"
exams: [CCAR-P]
---

# CCAR-P · Bản mới v1.1 (từ 07/12/2026)

- Nguồn: https://thoinao.vercel.app/study/ccar-p-v11 (bản mới, Exam Guide v1.1). Tiếng Việt do trang viết sẵn.
- Crawl ngày 2026-12-06. 31 câu (bỏ 2 câu thuộc bản cũ).
- Trọng số domain theo blueprint: D1 Solution Design and Architecture (18%); D2 Claude Models, Prompting, and Context Engineering (13%); D3 Integration (21%); D4 Evaluation, Testing, and Optimization (17%); D5 Governance, Safety, and Risk Management (16%); D6 Stakeholder Communication and Lifecycle Management (7%); D7 Developer Productivity and Operational Enablement (8%).
- Câu đánh dấu "mẫu" là câu mẫu trong Exam Guide chính thức.

### Câu 1 (chọn 1) · D1 · mẫu

A financial services firm is designing a Claude-based contract-analysis assistant. Its legal team requires that customer documents and all model inputs remain inside the firm’s existing cloud provider boundary, where the firm already holds its data-residency attestations. The product team wants the assistant to adopt newly released Claude features as soon as they are available, and the platform team would prefer that Anthropic host and scale the agent loop so they do not have to own session state. Which option correctly identifies the constraint that decides the architecture and the trade-off the firm must accept?

> Một công ty dịch vụ tài chính đang thiết kế trợ lý phân tích hợp đồng dựa trên Claude. Nhóm pháp lý yêu cầu tài liệu khách hàng và mọi input của model phải nằm trong ranh giới nhà cung cấp cloud hiện tại của công ty, nơi công ty đã có các chứng nhận về lưu trú dữ liệu. Nhóm sản phẩm muốn trợ lý dùng ngay các tính năng mới của Claude khi chúng ra mắt, còn nhóm platform muốn Anthropic host và mở rộng vòng lặp agent để họ không phải quản lý trạng thái phiên. Phương án nào xác định đúng ràng buộc quyết định kiến trúc và sự đánh đổi công ty phải chấp nhận?

- A. Deploy through the firm’s cloud marketplace surface; the residency constraint is binding, and the firm accepts feature lag and ownership of the agent runtime and its session state.
  - _Triển khai qua kênh marketplace của nhà cung cấp cloud của công ty; ràng buộc lưu trú dữ liệu là bắt buộc, và công ty chấp nhận tính năng mới đến chậm hơn cùng việc tự sở hữu runtime agent và trạng thái phiên._
- B. Deploy on the Anthropic API with a hosted agent runtime; the hosting preference is binding, and residency is addressed by a zero-data-retention arrangement.
  - _Triển khai trên Anthropic API với runtime agent được host sẵn; mong muốn về hosting là bắt buộc, và lưu trú dữ liệu được giải quyết bằng thoả thuận zero-data-retention._
- C. Deploy on the Anthropic API for feature availability and mirror customer documents into the firm’s cloud provider; the feature-availability requirement is binding.
  - _Triển khai trên Anthropic API để có tính năng sớm và sao chép tài liệu khách hàng vào nhà cung cấp cloud của công ty; yêu cầu về tính năng là bắt buộc._
- D. Deploy through the firm’s cloud marketplace surface with a hosted agent runtime; all three requirements are satisfied and no trade-off is required.
  - _Triển khai qua kênh marketplace của nhà cung cấp cloud với runtime agent được host sẵn; cả ba yêu cầu đều được đáp ứng và không cần đánh đổi._

**Đáp án: A**

Official sample (Exam Guide v1.1). A residency obligation backed by existing attestations is a hard constraint that eliminates any design in which model inputs leave the firm’s cloud boundary. The marketplace surface satisfies it, and the firm must accept that feature availability lags the first-party API and that the agent loop and its session state become its responsibility. Zero-data-retention (B) governs how long data is held, not where it is processed. Mirroring documents (C) still sends model inputs outside the boundary. Option D assumes a hosted runtime is available on every surface and that the requirements do not conflict; an answer claiming no trade-off should be rejected.

> Câu mẫu chính thức (Exam Guide v1.1). Nghĩa vụ lưu trú dữ liệu có chứng nhận sẵn là ràng buộc cứng, loại bỏ mọi thiết kế để input của model rời khỏi ranh giới cloud của công ty. Kênh marketplace đáp ứng được, và công ty phải chấp nhận tính năng mới đến chậm hơn so với API của Anthropic, đồng thời tự chịu trách nhiệm về vòng lặp agent và trạng thái phiên. Zero-data-retention (B) quy định dữ liệu được giữ bao lâu, không phải được xử lý ở đâu. Sao chép tài liệu (C) vẫn gửi input của model ra ngoài ranh giới. Phương án D giả định runtime host sẵn có trên mọi kênh và các yêu cầu không mâu thuẫn; câu trả lời khẳng định không cần đánh đổi nên bị loại.

### Câu 2 (chọn 1) · D1

An insurer is redesigning claims processing with Claude. Steps: extract data from submitted documents, flag possible fraud indicators, approve payouts above $25,000, and send status updates to claimants. Which allocation best reflects reversibility, stakes, and accountability?

> Một công ty bảo hiểm đang thiết kế lại quy trình xử lý bồi thường với Claude. Các bước: trích xuất dữ liệu từ hồ sơ được nộp, đánh dấu các dấu hiệu có thể gian lận, phê duyệt khoản chi trả trên 25.000 USD, và gửi cập nhật trạng thái cho người yêu cầu bồi thường. Cách phân bổ nào phản ánh tốt nhất khả năng đảo ngược, mức độ hệ trọng và trách nhiệm?

- A. Claude handles all four steps end to end, with a monthly audit.
  - _Claude xử lý trọn vẹn cả bốn bước, có kiểm tra hằng tháng._
- B. Extraction: Claude, with validation checks. Fraud indicators: collaborative (Claude flags, an investigator decides). Payouts above $25,000: human-retained. Status updates: Claude, using approved templates and facts from the case system.
  - _Trích xuất: Claude, có bước kiểm tra. Dấu hiệu gian lận: phối hợp (Claude đánh dấu, điều tra viên quyết định). Chi trả trên 25.000 USD: con người giữ lại. Cập nhật trạng thái: Claude, dùng template đã duyệt và dữ kiện từ hệ thống hồ sơ._
- C. Humans handle every step; Claude only summarizes the case afterward.
  - _Con người xử lý mọi bước; Claude chỉ tóm tắt hồ sơ sau đó._
- D. Claude decides fraud cases and approves payouts; humans extract data.
  - _Claude quyết định các vụ gian lận và phê duyệt chi trả; con người trích xuất dữ liệu._

**Đáp án: B**

Assignments should follow reversibility, stakes, and accountability. Extraction is high-volume and verifiable; fraud accusations have serious consequences, so Claude surfaces indicators while a person decides; large payouts are irreversible and carry financial accountability; templated updates grounded in case data are low risk. Full automation (A, D) over-delegates high-stakes decisions, and keeping everything manual (C) forgoes safe, valuable automation.

> Việc phân công nên dựa trên khả năng đảo ngược, mức độ hệ trọng và trách nhiệm. Trích xuất có khối lượng lớn và kiểm chứng được; cáo buộc gian lận có hậu quả nghiêm trọng, nên Claude chỉ nêu dấu hiệu còn con người quyết định; khoản chi lớn không thể đảo ngược và gắn với trách nhiệm tài chính; cập nhật theo template dựa trên dữ liệu hồ sơ thì ít rủi ro. Tự động hoá hoàn toàn (A, D) giao quá mức các quyết định hệ trọng, còn giữ mọi thứ thủ công (C) bỏ lỡ phần tự động hoá an toàn và có giá trị.

### Câu 3 (chọn 1) · D1

A proposed architecture: web clients → load balancer → a fleet of stateless-looking API servers, each running a Claude agent loop that keeps conversation history in process memory → tools. Requirements: scale horizontally to 20 instances and let sessions survive instance restarts and rebalancing. Which component fails first against these requirements?

> Một kiến trúc được đề xuất: web client → load balancer → một nhóm API server trông như stateless, mỗi server chạy một vòng lặp agent Claude giữ lịch sử hội thoại trong bộ nhớ tiến trình → các tool. Yêu cầu: mở rộng ngang lên 20 instance và cho phép phiên làm việc tồn tại qua việc khởi động lại instance và cân bằng lại tải. Thành phần nào thất bại đầu tiên trước các yêu cầu này?

- A. The load balancer, because it cannot route to 20 instances.
  - _Load balancer, vì nó không thể định tuyến tới 20 instance._
- B. Session state held in process memory: a restart or rebalanced request loses the conversation, so state must move to a shared, durable store.
  - _Trạng thái phiên giữ trong bộ nhớ tiến trình: khi khởi động lại hoặc request bị chuyển sang instance khác thì mất cuộc hội thoại, nên trạng thái phải chuyển sang kho lưu trữ dùng chung, bền vững._
- C. The tools layer, because tools cannot be called from multiple instances.
  - _Tầng tool, vì tool không thể được gọi từ nhiều instance._
- D. The web clients, because they cannot reconnect.
  - _Web client, vì chúng không thể kết nối lại._

**Đáp án: B**

The Messages API is stateless; the application holds the conversation. Keeping it in process memory ties each session to one instance, so restarts and rebalancing break sessions, which directly violates the stated requirements. Moving state to a shared durable store makes the servers truly stateless. The load balancer (A), tools (C), and clients (D) are not the limiting component.

> Messages API là stateless; ứng dụng mới là nơi giữ cuộc hội thoại. Giữ nó trong bộ nhớ tiến trình buộc mỗi phiên vào một instance, nên khởi động lại hay cân bằng tải sẽ làm hỏng phiên, vi phạm trực tiếp yêu cầu đã nêu. Chuyển trạng thái sang kho dùng chung, bền vững giúp server thực sự stateless. Load balancer (A), tool (C) và client (D) không phải thành phần giới hạn.

### Câu 4 (chọn 1) · D1

An internal assistant answers single-turn employee questions about HR policy from a document collection. Risk is low, there is no need for multi-step actions, and the governance team wants the behavior to be easy to reason about. Which architectural pattern fits best?

> Một trợ lý nội bộ trả lời các câu hỏi một lượt của nhân viên về chính sách nhân sự dựa trên một bộ tài liệu. Rủi ro thấp, không cần hành động nhiều bước, và nhóm quản trị muốn hành vi của hệ thống dễ suy luận. Mẫu kiến trúc nào phù hợp nhất?

- A. An augmented LLM: retrieve relevant policy passages and answer in a single grounded model call.
  - _Augmented LLM: truy xuất các đoạn chính sách liên quan và trả lời trong một lần gọi model có căn cứ._
- B. A fully autonomous agent with web browsing and email tools.
  - _Một agent tự chủ hoàn toàn có tool duyệt web và email._
- C. A multi-agent system with a planner, five specialist subagents, and a critic.
  - _Một hệ thống đa agent với một planner, năm subagent chuyên môn và một critic._
- D. A long-running agent with persistent memory across all employees.
  - _Một agent chạy dài hạn có bộ nhớ lâu dài dùng chung cho mọi nhân viên._

**Đáp án: A**

The simplest pattern that meets the requirements is preferable: a single model call augmented with retrieval delivers grounded answers with a clear, auditable delegation boundary. Autonomous or multi-agent designs (B, C) add cost, latency, and unpredictability with no corresponding need, and shared memory across employees (D) introduces privacy risk.

> Nên ưu tiên mẫu đơn giản nhất đáp ứng được yêu cầu: một lần gọi model kèm truy xuất cho câu trả lời có căn cứ với ranh giới giao việc rõ ràng, dễ kiểm toán. Thiết kế tự chủ hay đa agent (B, C) tăng chi phí, độ trễ và tính khó đoán mà không có nhu cầu tương ứng, còn bộ nhớ dùng chung giữa các nhân viên (D) tạo rủi ro về quyền riêng tư.

### Câu 5 (chọn 1) · D1

An orchestrator splits a due-diligence review into five subagents (financials, legal, IP, HR, market). Each returns free-form prose. The final synthesis often contradicts itself, and when a subagent fails, operators cannot tell which one or why. Where will this decomposition fail, and what fixes it?

> Một orchestrator chia việc thẩm định thành năm subagent (tài chính, pháp lý, sở hữu trí tuệ, nhân sự, thị trường). Mỗi subagent trả về văn bản tự do. Bản tổng hợp cuối thường tự mâu thuẫn, và khi một subagent lỗi, người vận hành không biết là subagent nào hay vì sao. Cách chia này sẽ thất bại ở đâu, và cách nào khắc phục?

- A. At result synthesis and observability: define a structured output contract for each subagent (findings, evidence, confidence, errors) and trace each subagent call so failures are attributable and recoverable.
  - _Ở bước tổng hợp kết quả và khả năng quan sát: định nghĩa hợp đồng output có cấu trúc cho từng subagent (phát hiện, bằng chứng, độ tin cậy, lỗi) và trace từng lời gọi subagent để lỗi truy được nguồn và phục hồi được._
- B. At the number of subagents: merge them all into one agent.
  - _Ở số lượng subagent: gộp tất cả thành một agent._
- C. At model choice: give the orchestrator a larger model.
  - _Ở lựa chọn model: cho orchestrator dùng model lớn hơn._
- D. At the task boundary: add more subagents so each covers less.
  - _Ở ranh giới nhiệm vụ: thêm subagent để mỗi cái phụ trách ít hơn._

**Đáp án: A**

Free-form results make synthesis error-prone, because the orchestrator must reconcile inconsistent prose, and untraced calls make failures invisible. A structured contract per subagent and per-call tracing address both stated requirements, observability and error recovery. Merging agents (B) loses parallelism and specialization, a larger model (C) still reconciles unstructured text, and more subagents (D) multiply the problem.

> Kết quả dạng văn bản tự do khiến bước tổng hợp dễ sai, vì orchestrator phải dung hoà các đoạn văn không nhất quán, và các lời gọi không được trace khiến lỗi trở nên vô hình. Hợp đồng output có cấu trúc cho từng subagent và trace từng lời gọi giải quyết cả hai yêu cầu đã nêu là khả năng quan sát và phục hồi lỗi. Gộp agent (B) mất tính song song và chuyên môn hoá, model lớn hơn (C) vẫn phải dung hoà văn bản phi cấu trúc, còn thêm subagent (D) nhân vấn đề lên.

### Câu 6 (chọn 1) · D2

Workload: a live agent-assist tool that suggests replies during customer calls. Requirements: p95 latency under 2 seconds, quality at or above the bar on the team’s evaluation set, and the lowest cost that meets both. Evaluation results: the smallest tier is fastest but misses the quality bar; the mid tier meets the quality bar at p95 1.4 s; the largest tier exceeds the quality bar at p95 3.1 s. Which tier should be selected?

> Khối việc: một công cụ hỗ trợ nhân viên gợi ý câu trả lời trong lúc gọi điện với khách hàng. Yêu cầu: độ trễ p95 dưới 2 giây, chất lượng đạt hoặc vượt ngưỡng trên bộ evaluation của nhóm, và chi phí thấp nhất đáp ứng cả hai. Kết quả evaluation: tier nhỏ nhất nhanh nhất nhưng không đạt ngưỡng chất lượng; tier trung bình đạt ngưỡng chất lượng với p95 1,4 giây; tier lớn nhất vượt ngưỡng chất lượng với p95 3,1 giây. Nên chọn tier nào?

- A. The smallest tier, because it is fastest and cheapest.
  - _Tier nhỏ nhất, vì nó nhanh và rẻ nhất._
- B. The mid tier: it is the only option that satisfies every binding constraint, since the smallest fails quality and the largest fails latency.
  - _Tier trung bình: đây là lựa chọn duy nhất thoả mọi ràng buộc bắt buộc, vì tier nhỏ nhất không đạt chất lượng còn tier lớn nhất không đạt độ trễ._
- C. The largest tier, because its quality has the most headroom.
  - _Tier lớn nhất, vì chất lượng của nó có dư địa nhiều nhất._
- D. Alternate between the smallest and largest tiers to average out quality and latency.
  - _Luân phiên giữa tier nhỏ nhất và lớn nhất để cân bằng chất lượng và độ trễ._

**Đáp án: B**

Tier selection means satisfying all binding constraints and explaining why each alternative fails. The smallest tier fails the quality requirement, the largest violates the latency budget, and the mid tier meets both, at lower cost than the largest. Alternating tiers (D) means some requests fail quality and others fail latency.

> Chọn tier nghĩa là thoả mọi ràng buộc bắt buộc và giải thích được vì sao từng phương án khác không đạt. Tier nhỏ nhất không đạt yêu cầu chất lượng, tier lớn nhất vi phạm ngân sách độ trễ, còn tier trung bình đạt cả hai với chi phí thấp hơn tier lớn nhất. Luân phiên tier (D) nghĩa là một số request không đạt chất lượng, số khác không đạt độ trễ.

### Câu 7 (chọn 1) · D2

A sentiment classifier (positive, neutral, negative) was accurate with a short prompt and few-shot examples. A team member added “Think step by step and explain your reasoning before answering.” Accuracy is unchanged, but output tokens rose fourfold and parsing occasionally breaks. What is the best revision?

> Một bộ phân loại cảm xúc (tích cực, trung tính, tiêu cực) đã chính xác với prompt ngắn và ví dụ few-shot. Một thành viên thêm “Hãy suy nghĩ từng bước và giải thích lập luận trước khi trả lời.” Độ chính xác không đổi, nhưng output token tăng gấp bốn lần và việc parse thỉnh thoảng bị lỗi. Chỉnh sửa tốt nhất là gì?

- A. Remove the prompted reasoning and return a constrained structured label, keeping the few-shot examples; reserve reasoning techniques for tasks where they measurably help.
  - _Bỏ phần yêu cầu suy luận và trả về nhãn có cấu trúc bị ràng buộc, giữ lại ví dụ few-shot; chỉ dùng kỹ thuật suy luận cho các tác vụ mà chúng giúp ích đo được._
- B. Keep the reasoning but raise max_tokens so parsing never breaks.
  - _Giữ phần suy luận nhưng tăng max_tokens để parse không bao giờ lỗi._
- C. Switch to the largest model to handle the longer outputs.
  - _Chuyển sang model lớn nhất để xử lý output dài hơn._
- D. Add extended thinking with a large budget as well.
  - _Bật thêm extended thinking với ngân sách lớn._

**Đáp án: A**

Choose the prompting technique that addresses an observed failure without unnecessary token cost. The classifier had no reasoning failure, so prompted reasoning added cost and parsing risk with no accuracy gain. Few-shot examples plus a structured label suit this simple task. More tokens (B), a larger model (C), or extra thinking (D) add cost to solve a problem that does not exist.

> Hãy chọn kỹ thuật prompt xử lý được một lỗi quan sát thấy mà không tốn token không cần thiết. Bộ phân loại không gặp lỗi về suy luận, nên yêu cầu suy luận chỉ thêm chi phí và rủi ro parse mà không tăng độ chính xác. Ví dụ few-shot cộng với nhãn có cấu trúc phù hợp với tác vụ đơn giản này. Thêm token (B), model lớn hơn (C) hay thêm thinking (D) đều tốn chi phí để giải một vấn đề không tồn tại.

### Câu 8 (chọn 1) · D2

A prompt template begins with the current timestamp and the user’s name, followed by 18,000 tokens of static policy and tool instructions, then the user’s question. Prompt caching is enabled, but the cache hit rate is near zero. Which change maximizes reuse?

> Một template prompt bắt đầu bằng timestamp hiện tại và tên người dùng, tiếp theo là 18.000 token chỉ dẫn chính sách và tool cố định, rồi đến câu hỏi của người dùng. Prompt caching đã bật, nhưng tỉ lệ cache hit gần bằng 0. Thay đổi nào tối đa hoá việc dùng lại?

- A. Reorder the prompt so the static instructions come first with a cache breakpoint after them, and place the timestamp, user name, and question after the breakpoint.
  - _Sắp xếp lại prompt để phần chỉ dẫn cố định đứng đầu với một cache breakpoint ngay sau, và đặt timestamp, tên người dùng và câu hỏi sau breakpoint._
- B. Round the timestamp to the nearest minute.
  - _Làm tròn timestamp đến phút gần nhất._
- C. Increase the cache lifetime.
  - _Tăng thời gian sống của cache._
- D. Shorten the static instructions to 5,000 tokens.
  - _Rút gọn phần chỉ dẫn cố định còn 5.000 token._

**Đáp án: A**

Caching matches exact prefixes, so dynamic content at the start makes every prefix unique. Putting stable content first, with the breakpoint after it, and dynamic content afterward lets the large static block be reused on every call. Rounding the timestamp (B) still varies the prefix by user and over time, a longer lifetime (C) cannot help prefixes that never match, and trimming instructions (D) saves little and may change behavior.

> Caching khớp theo tiền tố chính xác, nên nội dung động ở đầu khiến mọi tiền tố đều khác nhau. Đưa nội dung ổn định lên đầu, đặt breakpoint ngay sau, rồi mới đến nội dung động giúp khối tĩnh lớn được dùng lại ở mọi lần gọi. Làm tròn timestamp (B) vẫn khiến tiền tố thay đổi theo người dùng và theo thời gian, thời gian sống dài hơn (C) không giúp được tiền tố không bao giờ khớp, còn rút gọn chỉ dẫn (D) tiết kiệm ít và có thể làm thay đổi hành vi.

### Câu 9 (chọn 1) · D2

An autonomous data-migration agent runs for about six hours, calling tools that return large result sets. After a few hours its accuracy drops, and it forgets which tables it has already migrated. Accuracy matters more than latency. Which context lifecycle strategy fits best?

> Một agent chuyển đổi dữ liệu tự chủ chạy khoảng sáu giờ, gọi các tool trả về tập kết quả lớn. Sau vài giờ, độ chính xác giảm và nó quên những bảng nào đã chuyển xong. Độ chính xác quan trọng hơn độ trễ. Chiến lược vòng đời context nào phù hợp nhất?

- A. Clear stale tool results from context (context editing), record progress such as completed tables in persistent memory that the agent reads and updates, and compact the conversation when needed.
  - _Xoá các kết quả tool cũ khỏi context (context editing), ghi tiến độ như các bảng đã xong vào bộ nhớ lâu dài mà agent đọc và cập nhật, và nén cuộc hội thoại khi cần._
- B. Restart the agent every hour with no saved state.
  - _Khởi động lại agent mỗi giờ mà không lưu trạng thái._
- C. Use the largest context window and keep everything.
  - _Dùng context window lớn nhất và giữ lại mọi thứ._
- D. Lower the reasoning effort to reduce the tokens per turn.
  - _Giảm mức effort suy luận để giảm token mỗi lượt._

**Đáp án: A**

Long-running agents need active context management: pruning stale tool output frees attention for the current step, a memory store keeps critical progress outside the transient context, and compaction condenses the rest. Restarting without state (B) loses progress, keeping everything (C) is what caused the degradation, and lowering effort (D) trades away the accuracy that matters most.

> Agent chạy dài hạn cần quản lý context chủ động: cắt bớt output tool đã cũ giúp tập trung vào bước hiện tại, kho bộ nhớ giữ tiến độ quan trọng ngoài context tạm thời, và compaction nén phần còn lại. Khởi động lại không lưu trạng thái (B) làm mất tiến độ, giữ mọi thứ (C) chính là nguyên nhân gây suy giảm, còn giảm effort (D) đánh đổi đúng thứ quan trọng nhất là độ chính xác.

### Câu 10 (chọn 1) · D3 · mẫu

A Claude agent files expense reimbursements by calling a payments tool. During a traffic surge the integration layer receives a burst of rate-limit errors, and the team’s client wrapper retries every failed request with exponential backoff. The next morning, finance reports that several employees were reimbursed twice. Traces show that each duplicated payment corresponds to a request that timed out on the client side after the payments tool had already executed. Which change most directly resolves the failure without reintroducing it elsewhere?

> Một agent Claude nộp yêu cầu hoàn ứng chi phí bằng cách gọi tool thanh toán. Trong một đợt tăng đột biến lưu lượng, tầng tích hợp nhận hàng loạt lỗi rate limit, và lớp bọc phía client của nhóm thử lại mọi request lỗi với exponential backoff. Sáng hôm sau, bộ phận tài chính báo vài nhân viên được hoàn tiền hai lần. Trace cho thấy mỗi khoản thanh toán trùng ứng với một request bị timeout phía client sau khi tool thanh toán đã thực thi xong. Thay đổi nào giải quyết trực tiếp nhất lỗi này mà không làm nó tái diễn ở chỗ khác?

- A. Lengthen the client timeout and reduce the maximum retry count so that fewer requests are retried during a surge.
  - _Tăng timeout phía client và giảm số lần thử lại tối đa để ít request bị thử lại hơn trong đợt tăng đột biến._
- B. Attach an idempotency key to each payment call so that the payments tool returns the original result when a retried request repeats an action it has already completed.
  - _Gắn idempotency key cho mỗi lời gọi thanh toán để tool thanh toán trả lại kết quả ban đầu khi một request thử lại lặp lại hành động đã hoàn tất._
- C. Route payment requests through batch processing during surges, since batch workloads are not subject to the same rate limits as real-time requests.
  - _Chuyển các request thanh toán sang xử lý batch trong đợt tăng đột biến, vì khối việc batch không chịu cùng rate limit như request realtime._
- D. Add a system prompt instruction directing the model to check for an existing payment before calling the payments tool again.
  - _Thêm chỉ dẫn vào system prompt yêu cầu model kiểm tra khoản thanh toán đã có trước khi gọi lại tool thanh toán._

**Đáp án: B**

Official sample (Exam Guide v1.1). The side-effecting tool executed before the client observed a result, so every retry replays a completed action. An idempotency key makes retries safe by letting the tool recognize and deduplicate the repeated request. Adjusting timeouts and retry counts (A) reduces how often the race occurs but leaves the mechanism in place. Batch processing (C) is not a fit for synchronous side-effecting actions and does nothing about duplicate semantics. A prompt instruction (D) relies on model behavior, and the retry happens in the client wrapper, where the model never sees the earlier result.

> Câu mẫu chính thức (Exam Guide v1.1). Tool có tác dụng phụ đã thực thi trước khi client nhận được kết quả, nên mỗi lần thử lại sẽ lặp lại một hành động đã hoàn tất. Idempotency key giúp việc thử lại an toàn bằng cách cho tool nhận ra và loại bỏ request trùng. Điều chỉnh timeout và số lần thử lại (A) giảm tần suất xảy ra tình huống tranh chấp nhưng vẫn giữ nguyên cơ chế gây lỗi. Xử lý batch (C) không phù hợp với hành động đồng bộ có tác dụng phụ và không giải quyết vấn đề trùng lặp. Chỉ dẫn trong prompt (D) dựa vào hành vi của model, trong khi việc thử lại xảy ra ở lớp bọc phía client, nơi model không bao giờ thấy kết quả trước đó.

### Câu 11 (chọn 1) · D3

A research subagent that only needs to read public sources has been connected to the same MCP servers as the main agent: CRM read/write, email send, file storage write, and web search. It also loads 140 tool definitions at startup. Which change best applies least privilege and minimal footprint?

> Một subagent nghiên cứu chỉ cần đọc các nguồn công khai đã được kết nối tới cùng các MCP server như agent chính: đọc/ghi CRM, gửi email, ghi vào kho file, và tìm kiếm web. Nó còn nạp 140 định nghĩa tool khi khởi động. Thay đổi nào áp dụng tốt nhất nguyên tắc least privilege và minimal footprint?

- A. Keep all connections but tell the subagent in its prompt not to use the write tools.
  - _Giữ mọi kết nối nhưng dặn subagent trong prompt không dùng các tool ghi._
- B. Remove the CRM, email, and storage connections from the subagent, keep only read-only web search, and load tool definitions on demand rather than all at startup.
  - _Gỡ các kết nối CRM, email và kho file khỏi subagent, chỉ giữ tìm kiếm web chỉ-đọc, và nạp định nghĩa tool khi cần thay vì nạp tất cả lúc khởi động._
- C. Give the subagent its own copies of all the same servers for isolation.
  - _Cấp cho subagent bản sao riêng của tất cả các server đó để cô lập._
- D. Keep everything but log every tool call for later review.
  - _Giữ mọi thứ nhưng ghi log mọi lời gọi tool để xem lại sau._

**Đáp án: B**

Least privilege removes capabilities a component does not need, so a compromised or confused subagent cannot write to the CRM or send email; minimal footprint also means not loading 140 definitions it will never use. A prompt prohibition (A) leaves the capability in place, duplicated servers (C) keep the excess privilege, and logging (D) detects misuse only after it happens.

> Least privilege loại bỏ những năng lực mà một thành phần không cần, để một subagent bị xâm nhập hoặc nhầm lẫn không thể ghi vào CRM hay gửi email; minimal footprint còn có nghĩa là không nạp 140 định nghĩa mà nó sẽ không bao giờ dùng. Lệnh cấm trong prompt (A) vẫn để nguyên năng lực đó, server nhân bản (C) vẫn giữ quyền thừa, còn ghi log (D) chỉ phát hiện lạm dụng sau khi đã xảy ra.

### Câu 12 (chọn 1) · D3

An internal MCP server gives Claude access to HR records. It authenticates to the HR system with one service account that has full administrative rights, for every user. Any employee using the assistant can therefore ask for any colleague’s salary. Which mitigation addresses the risk?

> Một MCP server nội bộ cho Claude truy cập hồ sơ nhân sự. Nó xác thực với hệ thống nhân sự bằng một tài khoản dịch vụ có toàn quyền quản trị, dùng cho mọi người dùng. Vì vậy bất kỳ nhân viên nào dùng trợ lý cũng có thể hỏi lương của bất kỳ đồng nghiệp nào. Biện pháp nào xử lý được rủi ro này?

- A. Add a system prompt instruction refusing salary questions.
  - _Thêm chỉ dẫn vào system prompt để từ chối các câu hỏi về lương._
- B. Authenticate each user (for example with OAuth), and have the server act with that user’s delegated, scoped permissions so that the HR system enforces what each person may see.
  - _Xác thực từng người dùng (ví dụ bằng OAuth), và để server hành động với quyền được uỷ quyền, có phạm vi của chính người dùng đó, để hệ thống nhân sự thực thi việc mỗi người được thấy gì._
- C. Rotate the service account password monthly.
  - _Xoay vòng mật khẩu tài khoản dịch vụ hằng tháng._
- D. Restrict the assistant to office hours.
  - _Giới hạn trợ lý chỉ hoạt động trong giờ hành chính._

**Đáp án: B**

A shared admin credential is a privilege-escalation path: every user effectively acts as an administrator. Per-user authentication with delegated, scoped access puts authorization back where it belongs, so the source system enforces each person’s permissions. A prompt rule (A) can be bypassed, password rotation (C) does not narrow privileges, and time limits (D) are irrelevant.

> Thông tin xác thực admin dùng chung là con đường leo thang đặc quyền: mọi người dùng thực chất hành động như quản trị viên. Xác thực theo từng người dùng với quyền truy cập được uỷ quyền, có phạm vi, đưa việc phân quyền về đúng chỗ, để hệ thống nguồn thực thi quyền của từng người. Quy tắc trong prompt (A) có thể bị vượt qua, xoay vòng mật khẩu (C) không thu hẹp quyền, còn giới hạn thời gian (D) không liên quan.

### Câu 13 (chọn 1) · D3

A RAG-based support assistant must improve answer accuracy, which is currently below target; p95 latency is 1.2 s against a 4 s budget, so there is ample headroom. Error analysis shows that the right passage is often missing from the top 3 retrieved chunks but present in the top 15. Which change relieves the binding constraint at least cost to the other?

> Một trợ lý hỗ trợ dựa trên RAG phải cải thiện độ chính xác câu trả lời, hiện đang dưới mục tiêu; độ trễ p95 là 1,2 giây so với ngân sách 4 giây, nên còn nhiều dư địa. Phân tích lỗi cho thấy đoạn văn đúng thường không nằm trong 3 chunk được truy xuất đầu tiên nhưng có trong top 15. Thay đổi nào gỡ được ràng buộc chính mà ít ảnh hưởng nhất tới ràng buộc còn lại?

- A. Switch to a smaller, faster model.
  - _Chuyển sang model nhỏ và nhanh hơn._
- B. Increase retrieval depth (retrieve more candidates and rerank them before passing the best passages to the model), spending some of the latency headroom.
  - _Tăng độ sâu truy xuất (lấy nhiều ứng viên hơn và xếp hạng lại trước khi đưa các đoạn tốt nhất cho model), dùng một phần dư địa độ trễ._
- C. Enable prompt caching to reduce latency.
  - _Bật prompt caching để giảm độ trễ._
- D. Shorten the system prompt.
  - _Rút gọn system prompt._

**Đáp án: B**

Accuracy is the binding constraint, and the error analysis locates the cause in retrieval depth. Retrieving more candidates and reranking addresses it directly, and the generous latency headroom absorbs the cost. A smaller model (A) hurts accuracy, caching (C) optimizes the constraint that is not binding, and a shorter prompt (D) does not fix missing passages.

> Độ chính xác là ràng buộc chính, và phân tích lỗi xác định nguyên nhân nằm ở độ sâu truy xuất. Lấy nhiều ứng viên hơn và xếp hạng lại giải quyết trực tiếp vấn đề, còn dư địa độ trễ dồi dào sẽ hấp thụ chi phí. Model nhỏ hơn (A) làm giảm độ chính xác, caching (C) tối ưu ràng buộc không phải là ràng buộc chính, còn rút gọn prompt (D) không khắc phục được việc thiếu đoạn văn.

### Câu 14 (chọn 1) · D3

For two weeks, a pricing agent quoted prices from a cache that had silently stopped refreshing. Dashboards tracked request volume, latency, error rate, and token spend, and all stayed green. Which monitoring strategy would have surfaced the failure?

> Suốt hai tuần, một agent báo giá đã dùng giá từ một bộ đệm âm thầm ngừng làm mới. Dashboard theo dõi lưu lượng request, độ trễ, tỉ lệ lỗi và chi phí token, và tất cả vẫn xanh. Chiến lược giám sát nào lẽ ra đã phát hiện được lỗi này?

- A. Add alerts on higher latency percentiles.
  - _Thêm cảnh báo cho các phân vị độ trễ cao hơn._
- B. Monitor output correctness and data freshness: sample responses for automated checks against the source of truth, and alert on the age of tool data.
  - _Giám sát độ đúng của output và độ mới của dữ liệu: lấy mẫu phản hồi để kiểm tra tự động với nguồn dữ liệu gốc, và cảnh báo theo tuổi của dữ liệu tool._
- C. Track token spend per request more precisely.
  - _Theo dõi chi phí token mỗi request chính xác hơn._
- D. Increase the logging level to debug for all components.
  - _Tăng mức log lên debug cho mọi thành phần._

**Đáp án: B**

The failure was semantic: responses were fast, error-free, and wrong. Operational metrics cannot see that. Quality monitoring, such as sampled correctness checks against ground truth and freshness checks on tool data, closes the instrumentation gap. More latency alerts (A), finer spend tracking (C), or verbose logs nobody reads (D) still measure the wrong dimension.

> Lỗi ở đây mang tính ngữ nghĩa: phản hồi nhanh, không lỗi, nhưng sai. Các chỉ số vận hành không thể thấy điều đó. Giám sát chất lượng, như kiểm tra độ đúng trên mẫu so với dữ liệu gốc và kiểm tra độ mới của dữ liệu tool, sẽ lấp lỗ hổng giám sát. Thêm cảnh báo độ trễ (A), theo dõi chi phí chi tiết hơn (C), hay log chi tiết không ai đọc (D) vẫn đo sai khía cạnh.

### Câu 15 (chọn 1) · D3

A support knowledge base has 1.5 million articles, many containing product codes and error identifiers; hundreds of articles change each day; and answers must arrive within about 3 seconds. Retrieval tests show that semantic search alone misses exact-code queries and chunks lose the context of their article. Which retrieval configuration fits?

> Một kho tri thức hỗ trợ có 1,5 triệu bài viết, nhiều bài chứa mã sản phẩm và mã lỗi; hàng trăm bài thay đổi mỗi ngày; và câu trả lời phải có trong khoảng 3 giây. Kiểm thử truy xuất cho thấy chỉ dùng tìm kiếm ngữ nghĩa thì bỏ sót các truy vấn theo mã chính xác, và các chunk bị mất context của bài viết gốc. Cấu hình truy xuất nào phù hợp?

- A. Load the full corpus into context on every request.
  - _Nạp toàn bộ kho tài liệu vào context ở mọi request._
- B. A continuously updated index using contextual retrieval (each chunk enriched with context from its article) and hybrid lexical plus semantic search, with a fallback such as agentic search when retrieval confidence is low.
  - _Một chỉ mục cập nhật liên tục dùng contextual retrieval (mỗi chunk được bổ sung context từ bài viết gốc) và tìm kiếm kết hợp từ khoá với ngữ nghĩa, có phương án dự phòng như agentic search khi độ tin cậy truy xuất thấp._
- C. Agentic search only, letting the agent browse articles one by one for every query.
  - _Chỉ dùng agentic search, để agent duyệt từng bài cho mỗi truy vấn._
- D. Semantic search only, with larger chunks.
  - _Chỉ dùng tìm kiếm ngữ nghĩa, với chunk lớn hơn._

**Đáp án: B**

The corpus is too large and too dynamic for full context (A), and the latency budget rules out exhaustive agentic browsing (C). An index fits, and the observed failures specify its configuration: contextual retrieval restores lost chunk context, hybrid lexical search catches exact codes, and a fallback handles low-confidence cases. Semantic search with bigger chunks (D) still misses exact identifiers.

> Kho tài liệu quá lớn và thay đổi quá nhiều để nạp toàn bộ vào context (A), và ngân sách độ trễ loại bỏ việc để agent duyệt toàn bộ (C). Một chỉ mục là phù hợp, và các lỗi quan sát được chỉ ra cách cấu hình nó: contextual retrieval khôi phục context bị mất của chunk, tìm kiếm từ khoá kết hợp bắt được mã chính xác, và phương án dự phòng xử lý các trường hợp độ tin cậy thấp. Tìm kiếm ngữ nghĩa với chunk lớn hơn (D) vẫn bỏ sót mã định danh chính xác.

### Câu 16 (chọn 1) · D3

A coding agent has access to 25 MCP servers exposing about 400 tools. Loading every definition at session start consumes roughly 70,000 tokens before any work begins, and most sessions use fewer than ten tools. Latency tolerance is moderate. Which strategy fits the context economics?

> Một coding agent có quyền truy cập 25 MCP server với khoảng 400 tool. Nạp mọi định nghĩa khi bắt đầu phiên tốn khoảng 70.000 token trước khi làm bất cứ việc gì, và phần lớn phiên dùng chưa tới mười tool. Mức chịu đựng độ trễ ở mức vừa phải. Chiến lược nào phù hợp với bài toán chi phí context?

- A. Progressive discovery: expose a lightweight way to search for and load tool definitions on demand, so only the tools a session needs enter context.
  - _Khám phá dần (progressive discovery): cung cấp một cách nhẹ để tìm kiếm và nạp định nghĩa tool khi cần, để chỉ các tool mà phiên cần mới đi vào context._
- B. Keep loading everything up front, since the context window is large enough.
  - _Tiếp tục nạp mọi thứ từ đầu, vì context window đủ lớn._
- C. Delete all but ten servers permanently.
  - _Xoá vĩnh viễn mọi server trừ mười cái._
- D. Shorten every tool description to one word.
  - _Rút gọn mọi mô tả tool còn một từ._

**Đáp án: A**

When most of a large tool catalog goes unused in a given session, loading it all up front wastes tokens and can hurt tool selection. Progressive discovery loads definitions as needed, at a small latency cost the workload tolerates. Monolithic loading (B) keeps the waste, deleting servers (C) removes capabilities some sessions need, and one-word descriptions (D) destroy the information tool selection depends on.

> Khi phần lớn một danh mục tool lớn không được dùng trong một phiên cụ thể, nạp tất cả từ đầu sẽ lãng phí token và có thể làm giảm chất lượng chọn tool. Khám phá dần nạp định nghĩa khi cần, với chi phí độ trễ nhỏ mà khối việc chịu được. Nạp nguyên khối (B) vẫn giữ sự lãng phí, xoá server (C) mất các năng lực mà một số phiên cần, còn mô tả một từ (D) phá huỷ thông tin mà việc chọn tool dựa vào.

### Câu 17 (chọn 1) · D4

A policy assistant passed its release evaluation (answer accuracy on 500 labeled questions: 94%). In production, users found answers citing policy clauses that do not exist in the supplied documents. Which metric dimension was missing from the evaluation suite?

> Một trợ lý chính sách đã vượt qua bài evaluation trước phát hành (độ chính xác câu trả lời trên 500 câu hỏi có nhãn: 94%). Trên production, người dùng phát hiện câu trả lời trích dẫn các điều khoản không hề có trong tài liệu được cung cấp. Bộ evaluation thiếu khía cạnh đo lường nào?

- A. Latency, measured as p95 response time.
  - _Độ trễ, đo bằng thời gian phản hồi p95._
- B. Groundedness: whether each claim and citation is supported by the supplied documents.
  - _Groundedness (tính có căn cứ): mỗi khẳng định và trích dẫn có được tài liệu cung cấp hỗ trợ hay không._
- C. Cost per request.
  - _Chi phí mỗi request._
- D. Throughput under load.
  - _Thông lượng khi chịu tải._

**Đáp án: B**

Answer accuracy against labels can be high while the answers still invent supporting citations, because the grading target was the final answer, not whether the evidence exists. A groundedness metric that checks claims and citations against the supplied sources would have caught it before release. Latency (A), cost (C), and throughput (D) measure other dimensions.

> Độ chính xác so với nhãn có thể cao trong khi câu trả lời vẫn bịa ra trích dẫn, vì đối tượng được chấm là câu trả lời cuối cùng chứ không phải bằng chứng có tồn tại hay không. Một chỉ số groundedness kiểm tra khẳng định và trích dẫn với nguồn được cung cấp sẽ phát hiện được trước khi phát hành. Độ trễ (A), chi phí (C) và thông lượng (D) đo các khía cạnh khác.

### Câu 18 (chọn 1) · D4

An LLM-as-judge compares two candidate answers side by side and picks the better one. When the team swaps the order of the same two answers, the judge’s choice flips about 30% of the time, and its agreement with human reviewers is low. Which correction addresses the responsible bias?

> Một LLM-as-judge so sánh hai câu trả lời ứng viên đặt cạnh nhau và chọn câu tốt hơn. Khi nhóm đổi thứ tự của đúng hai câu trả lời đó, lựa chọn của judge đảo ngược khoảng 30% số lần, và mức đồng thuận với reviewer là người thấp. Cách sửa nào xử lý đúng loại thiên lệch gây ra vấn đề?

- A. Use a larger judge model.
  - _Dùng model judge lớn hơn._
- B. Correct for position bias: evaluate each pair in both orders and count only consistent verdicts (or score answers independently against a rubric), then recheck agreement with human labels.
  - _Sửa thiên lệch vị trí: đánh giá mỗi cặp theo cả hai thứ tự và chỉ tính các kết luận nhất quán (hoặc chấm từng câu trả lời độc lập theo rubric), rồi kiểm tra lại mức đồng thuận với nhãn của con người._
- C. Instruct the judge to prefer longer answers.
  - _Hướng dẫn judge ưu tiên câu trả lời dài hơn._
- D. Let the model that generated the answers judge them as well.
  - _Để chính model đã tạo câu trả lời làm judge._

**Đáp án: B**

Verdicts that flip when only the order changes are the signature of position bias. Evaluating both orders and keeping consistent outcomes, or switching to independent rubric scoring, removes the order effect, and recalibration against human labels confirms the fix. A larger model (A) may still be biased, preferring length (C) introduces verbosity bias, and self-judging (D) adds self-preference bias.

> Kết luận đảo ngược khi chỉ đổi thứ tự là dấu hiệu điển hình của thiên lệch vị trí (position bias). Đánh giá cả hai thứ tự và giữ các kết quả nhất quán, hoặc chuyển sang chấm điểm độc lập theo rubric, sẽ loại bỏ ảnh hưởng của thứ tự, và hiệu chỉnh lại với nhãn của con người xác nhận cách sửa đã hiệu quả. Model lớn hơn (A) vẫn có thể thiên lệch, ưu tiên độ dài (C) tạo ra thiên lệch về độ dài, còn tự chấm (D) thêm thiên lệch tự ưu tiên.

### Câu 19 (chọn 1) · D4

You must decide between two prompt configurations with a budget of about 2,000 model calls. Outputs for the same input vary noticeably from run to run. Which experimental design yields an interpretable comparison?

> Bạn phải chọn giữa hai cấu hình prompt với ngân sách khoảng 2.000 lần gọi model. Output cho cùng một input dao động đáng kể giữa các lần chạy. Thiết kế thí nghiệm nào cho kết quả so sánh có thể diễn giải được?

- A. Run configuration A on 1,000 cases and configuration B on 1,000 different cases, once each.
  - _Chạy cấu hình A trên 1.000 trường hợp và cấu hình B trên 1.000 trường hợp khác, mỗi trường hợp một lần._
- B. Use the same representative set of cases for both configurations (paired), with several trials per case (for example 200 cases × 5 trials × 2 configurations), and compare per-case averages.
  - _Dùng cùng một tập trường hợp đại diện cho cả hai cấu hình (so sánh theo cặp), với nhiều lần chạy cho mỗi trường hợp (ví dụ 200 trường hợp × 5 lần × 2 cấu hình), và so sánh trung bình theo từng trường hợp._
- C. Run each configuration once on 10 hand-picked cases and spend the rest of the budget on production traffic.
  - _Chạy mỗi cấu hình một lần trên 10 trường hợp tự chọn và dùng phần ngân sách còn lại cho lưu lượng production._
- D. Run 1,000 trials of a single case for each configuration.
  - _Chạy 1.000 lần trên một trường hợp duy nhất cho mỗi cấu hình._

**Đáp án: B**

To separate the configuration effect from run-to-run variance, compare both configurations on the same cases and repeat each case several times. A paired design with multiple trials per case does this within budget. Different case sets (A) confound case difficulty with configuration, ten hand-picked cases (C) are neither representative nor powered, and one case (D) says nothing about the distribution.

> Để tách ảnh hưởng của cấu hình khỏi độ dao động giữa các lần chạy, hãy so sánh hai cấu hình trên cùng các trường hợp và lặp mỗi trường hợp nhiều lần. Thiết kế theo cặp với nhiều lần chạy mỗi trường hợp làm được điều này trong ngân sách. Tập trường hợp khác nhau (A) trộn lẫn độ khó của trường hợp với ảnh hưởng của cấu hình, mười trường hợp tự chọn (C) vừa không đại diện vừa không đủ lớn, còn một trường hợp duy nhất (D) không nói gì về phân phối.

### Câu 20 (chọn 1) · D4

The model version your production system is pinned to will be deprecated in 60 days. A candidate version passes regression evals overall, but accuracy on one category (multi-currency invoices) drops 6 points. What is the best response?

> Phiên bản model mà hệ thống production của bạn đang ghim sẽ bị ngừng hỗ trợ sau 60 ngày. Một phiên bản ứng viên vượt qua regression eval nói chung, nhưng độ chính xác ở một nhóm (hoá đơn đa tiền tệ) giảm 6 điểm. Cách phản ứng tốt nhất là gì?

- A. Defer migration until after the deprecation date to avoid the regression.
  - _Hoãn việc chuyển đổi đến sau ngày ngừng hỗ trợ để tránh suy giảm._
- B. Stay pinned for now, re-tune the prompts for the regressed category against the candidate, re-baseline the evaluations, and migrate with a staged rollout well before the deadline.
  - _Tạm thời giữ ghim, tinh chỉnh lại prompt cho nhóm bị suy giảm trên phiên bản ứng viên, thiết lập lại baseline cho các evaluation, và chuyển đổi theo giai đoạn trước hạn chót một khoảng an toàn._
- C. Migrate immediately, since the overall score passed.
  - _Chuyển ngay, vì điểm tổng thể đã đạt._
- D. Drop multi-currency invoices from the evaluation set.
  - _Bỏ hoá đơn đa tiền tệ khỏi bộ evaluation._

**Đáp án: B**

Migration readiness weighs the deadline against regression results. There is time to address the specific regression: keep the pinned version while re-tuning prompts for the affected category, re-baseline the evals for the new version, and roll out in stages before deprecation. Deferring past the deadline (A) is not possible, migrating immediately (C) ships a known regression, and removing the category (D) hides it.

> Đánh giá mức sẵn sàng chuyển đổi là cân nhắc hạn chót với kết quả regression. Vẫn còn thời gian để xử lý đúng chỗ bị suy giảm: giữ phiên bản đang ghim trong khi tinh chỉnh prompt cho nhóm bị ảnh hưởng, thiết lập lại baseline eval cho phiên bản mới, và triển khai theo giai đoạn trước ngày ngừng hỗ trợ. Hoãn quá hạn chót (A) là không thể, chuyển ngay (C) đưa lên một lỗi suy giảm đã biết, còn bỏ nhóm đó (D) chỉ che giấu nó.

### Câu 21 (chọn 1) · D4

A team is evaluating whether to switch its loan-document summarizer to a cheaper model. Underwriters use the summaries to decide whether to request additional documents. Which evaluation design best supports this decision?

> Một nhóm đang đánh giá có nên chuyển bộ tóm tắt hồ sơ vay sang model rẻ hơn hay không. Chuyên viên thẩm định dùng các bản tóm tắt để quyết định có cần yêu cầu thêm giấy tờ hay không. Thiết kế evaluation nào hỗ trợ tốt nhất cho quyết định này?

- A. Measure ROUGE overlap between the two models’ summaries on 50 short sample documents.
  - _Đo độ trùng lặp ROUGE giữa bản tóm tắt của hai model trên 50 tài liệu mẫu ngắn._
- B. Derive the success criterion from the business decision: on a sample drawn from real production documents (including edge cases), check that the summaries capture every field underwriters rely on and would lead to the same document-request decision, combining automated field checks with expert review of a subset.
  - _Rút ra tiêu chí thành công từ quyết định nghiệp vụ: trên một mẫu lấy từ hồ sơ production thật (kể cả các trường hợp biên), kiểm tra bản tóm tắt có nắm đủ mọi trường mà chuyên viên thẩm định dựa vào và có dẫn tới cùng quyết định yêu cầu giấy tờ hay không, kết hợp kiểm tra trường tự động với chuyên gia rà soát một phần mẫu._
- C. Ask underwriters which model’s writing style they prefer.
  - _Hỏi chuyên viên thẩm định họ thích văn phong của model nào hơn._
- D. Compare the cost per summary and choose the cheaper model if it is at least 30% cheaper.
  - _So sánh chi phí mỗi bản tóm tắt và chọn model rẻ hơn nếu rẻ hơn ít nhất 30%._

**Đáp án: B**

A valid evaluation for a model change measures whether the downstream business decision would be affected, on data that represents the deployed distribution. Field coverage and decision equivalence on real documents, checked automatically and by experts, do exactly that. Text-overlap metrics on short samples (A), style preference (C), and cost alone (D) do not test whether underwriting outcomes are preserved.

> Một evaluation hợp lệ cho việc đổi model phải đo xem quyết định nghiệp vụ phía sau có bị ảnh hưởng không, trên dữ liệu đại diện cho phân phối thực tế. Kiểm tra độ đầy đủ của các trường và sự tương đương của quyết định trên hồ sơ thật, bằng cả kiểm tra tự động và chuyên gia, làm đúng điều đó. Chỉ số trùng lặp văn bản trên mẫu ngắn (A), sở thích văn phong (C) hay chỉ xét chi phí (D) không kiểm tra được kết quả thẩm định có được giữ nguyên hay không.

### Câu 22 (chọn 1) · D5 · mẫu

An operations agent processes customer account-change requests through six steps: read the request, look up the account, draft an update plan, update contact details, change the billing plan (which triggers an immediate pro-rated charge), and send a confirmation email. To be safe, the team placed a human approval gate before every tool call. Approvals now accumulate, and requests wait several hours on average. Which revision keeps risk at an acceptable level while removing unnecessary delay?

> Một agent vận hành xử lý yêu cầu thay đổi tài khoản của khách hàng qua sáu bước: đọc yêu cầu, tra cứu tài khoản, soạn kế hoạch cập nhật, cập nhật thông tin liên hệ, đổi gói cước (kích hoạt khoản phí tính theo tỉ lệ ngay lập tức), và gửi email xác nhận. Để an toàn, nhóm đặt một cổng phê duyệt của con người trước mọi lời gọi tool. Giờ các yêu cầu phê duyệt dồn ứ, và mỗi yêu cầu chờ trung bình vài giờ. Chỉnh sửa nào giữ rủi ro ở mức chấp nhận được mà vẫn loại bỏ độ trễ không cần thiết?

- A. Remove all gates and rely on post-execution review of the audit log, since every action the agent takes is logged.
  - _Bỏ mọi cổng và dựa vào việc rà soát audit log sau khi thực thi, vì mọi hành động của agent đều được ghi log._
- B. Keep a pre-execution gate on the billing plan change only; let the remaining steps run without approval, constrain the confirmation email to the address already on file for the account, and rely on the audit log to reverse an incorrect contact-detail update.
  - _Chỉ giữ cổng phê duyệt trước khi thực thi cho bước đổi gói cước; để các bước còn lại chạy không cần phê duyệt, giới hạn email xác nhận chỉ gửi tới địa chỉ đã có trong tài khoản, và dựa vào audit log để hoàn tác nếu cập nhật thông tin liên hệ bị sai._
- C. Keep the gate on the update plan only, since a human who reviews the plan can catch problems before any action is taken.
  - _Chỉ giữ cổng ở bước kế hoạch cập nhật, vì người rà soát kế hoạch có thể phát hiện vấn đề trước khi có hành động nào._
- D. Replace the gates with a confidence threshold so that the agent requests approval only when it reports low confidence in its plan.
  - _Thay các cổng bằng ngưỡng độ tin cậy để agent chỉ xin phê duyệt khi nó báo độ tin cậy thấp về kế hoạch của mình._

**Đáp án: B**

Official sample (Exam Guide v1.1). Reversibility and stakes decide where a gate must sit. The billing change produces an immediate financial effect that the agent cannot undo, so it warrants pre-execution approval. Reading and lookup have no side effects, the contact-detail update is reversible and auditable, and the outbound email is constrained deterministically. Post-execution review (A) cannot prevent an irreversible charge. Gating the plan (C) still delays every request, and execution may diverge from the reviewed plan. A self-reported confidence threshold (D) is not a reliable control for irreversible actions.

> Câu mẫu chính thức (Exam Guide v1.1). Khả năng đảo ngược và mức độ hệ trọng quyết định cổng phải đặt ở đâu. Đổi gói cước tạo ra tác động tài chính ngay lập tức mà agent không thể hoàn tác, nên cần phê duyệt trước khi thực thi. Đọc yêu cầu và tra cứu không có tác dụng phụ, cập nhật thông tin liên hệ có thể hoàn tác và kiểm toán được, còn email gửi ra được giới hạn một cách tất định. Rà soát sau khi thực thi (A) không ngăn được một khoản phí không thể đảo ngược. Đặt cổng ở bước kế hoạch (C) vẫn làm chậm mọi yêu cầu, và việc thực thi có thể khác với kế hoạch đã duyệt. Ngưỡng độ tin cậy tự báo cáo (D) không phải biện pháp kiểm soát đáng tin cậy cho các hành động không thể đảo ngược.

### Câu 23 (chọn 1) · D5

An analytics agent has an export_report tool. Misuse path: an employee asked the agent to “export a full customer list for analysis” and received every customer record company-wide. Legitimate use: managers export reports about their own region. Which control closes the misuse path without degrading the legitimate use?

> Một agent phân tích có tool export_report. Con đường lạm dụng: một nhân viên yêu cầu agent “xuất toàn bộ danh sách khách hàng để phân tích” và nhận được mọi hồ sơ khách hàng toàn công ty. Cách dùng hợp lệ: các quản lý xuất báo cáo về khu vực của chính họ. Biện pháp kiểm soát nào chặn được con đường lạm dụng mà không làm giảm cách dùng hợp lệ?

- A. Remove export_report entirely.
  - _Bỏ hẳn export_report._
- B. Enforce authorization inside the tool: scope every export to the data the requesting user is entitled to (for example their region), regardless of what the agent asks for.
  - _Thực thi phân quyền ngay trong tool: giới hạn mọi lần xuất trong phạm vi dữ liệu mà người yêu cầu được phép truy cập (ví dụ khu vực của họ), bất kể agent yêu cầu gì._
- C. Add a system prompt instruction: “Never export full customer lists.”
  - _Thêm chỉ dẫn vào system prompt: “Không bao giờ xuất toàn bộ danh sách khách hàng.”_
- D. Require human approval for every export, including managers’ regional reports.
  - _Yêu cầu con người phê duyệt mọi lần xuất, kể cả báo cáo khu vực của các quản lý._

**Đáp án: B**

Placing the guardrail at the tool, as an authorization check based on the requesting user, closes the path deterministically and leaves entitled exports untouched. Removing the tool (A) breaks the legitimate use, a prompt rule (C) can be talked around, and approving every export (D) degrades the legitimate path with delay.

> Đặt lớp bảo vệ ngay tại tool, dưới dạng kiểm tra phân quyền dựa trên người yêu cầu, sẽ chặn con đường lạm dụng một cách tất định mà không ảnh hưởng tới các lần xuất hợp lệ. Bỏ tool (A) làm hỏng cách dùng hợp lệ, quy tắc trong prompt (C) có thể bị lách, còn phê duyệt mọi lần xuất (D) làm chậm luồng hợp lệ.

### Câu 24 (chọn 2) · D5

A procurement agent’s context includes retrieved supplier web pages, responses from a third-party MCP server, and a community Skill installed by one team. Which TWO controls best prevent untrusted content from being treated as instructions? (Select 2.)

> Context của một agent mua sắm gồm các trang web nhà cung cấp được truy xuất, phản hồi từ một MCP server của bên thứ ba, và một Skill cộng đồng do một nhóm cài đặt. HAI biện pháp kiểm soát nào ngăn tốt nhất việc nội dung không tin cậy bị coi là chỉ dẫn? (Chọn 2.)

- A. Treat retrieved pages and third-party tool responses as data: delimit and label them as untrusted, and gate consequential actions (purchases, outbound messages) with deterministic checks or human approval rather than relying on the model to ignore embedded instructions.
  - _Coi các trang được truy xuất và phản hồi của tool bên thứ ba là dữ liệu: phân tách và gắn nhãn chúng là không tin cậy, và kiểm soát các hành động có hậu quả (mua hàng, gửi tin nhắn ra ngoài) bằng kiểm tra tất định hoặc phê duyệt của con người, thay vì trông chờ model bỏ qua các chỉ dẫn được chèn vào._
- B. Review third-party Skills and MCP servers before installation, pin approved versions, and restrict which teams can install new ones.
  - _Rà soát Skill và MCP server của bên thứ ba trước khi cài, ghim các phiên bản đã duyệt, và giới hạn nhóm nào được cài cái mới._
- C. Ask the model to report any suspicious instructions it notices.
  - _Yêu cầu model báo cáo mọi chỉ dẫn đáng ngờ mà nó nhận thấy._
- D. Increase the model tier, since larger models cannot be injected.
  - _Nâng model tier, vì model lớn hơn không thể bị injection._
- E. Allow the agent to browse only during business hours.
  - _Chỉ cho agent duyệt web trong giờ hành chính._

**Đáp án: A, B**

Every untrusted channel into context is part of the injection surface. Treating retrieved and tool content as data, and gating consequential actions deterministically, limits what injected text can achieve; supply-chain controls (review, version pinning, install restrictions) reduce the chance that a malicious Skill or server enters at all. Self-reporting (C) depends on the compromised component, no model tier is immune (D), and time windows (E) do not address the attack.

> Mọi kênh không tin cậy đi vào context đều là một phần của bề mặt tấn công injection. Coi nội dung truy xuất và nội dung từ tool là dữ liệu, đồng thời kiểm soát tất định các hành động có hậu quả, sẽ giới hạn những gì văn bản bị chèn có thể làm được; các biện pháp kiểm soát chuỗi cung ứng (rà soát, ghim phiên bản, giới hạn cài đặt) giảm khả năng một Skill hay server độc hại lọt vào ngay từ đầu. Tự báo cáo (C) phụ thuộc vào chính thành phần đã bị xâm nhập, không model tier nào miễn nhiễm (D), còn giới hạn thời gian (E) không xử lý được kiểu tấn công này.

### Câu 25 (chọn 1) · D5

A lender’s compliance obligation states: “Retain an auditable record of every AI-assisted credit decision, including the inputs considered and the recommendation made, for seven years.” Which control set evidences this obligation?

> Nghĩa vụ tuân thủ của một tổ chức cho vay ghi: “Lưu giữ hồ sơ có thể kiểm toán cho mọi quyết định tín dụng có AI hỗ trợ, gồm các input đã được xem xét và khuyến nghị được đưa ra, trong bảy năm.” Bộ biện pháp kiểm soát nào chứng minh được nghĩa vụ này?

- A. A zero-data-retention arrangement with the model provider.
  - _Thoả thuận zero-data-retention với nhà cung cấp model._
- B. Application-side audit logging of each decision’s inputs, model version, prompt version, output, and the human decision, stored immutably with seven-year retention and access controls.
  - _Ghi audit log phía ứng dụng cho từng quyết định gồm input, phiên bản model, phiên bản prompt, output và quyết định của con người, lưu bất biến với thời hạn bảy năm và có kiểm soát truy cập._
- C. PII redaction on all inputs before they reach the model.
  - _Che PII trên mọi input trước khi tới model._
- D. Deploying in a specific cloud region.
  - _Triển khai ở một vùng cloud cụ thể._

**Đáp án: B**

The obligation is about retaining evidence of decisions, which the application must produce itself: immutable audit logs with the inputs, versions, outputs, and human decisions, kept for the required period. Zero-data-retention (A) limits what the provider keeps and does not create your audit trail. Redaction (C) and region choice (D) address other obligations (privacy and residency).

> Nghĩa vụ này là lưu giữ bằng chứng về các quyết định, điều mà chính ứng dụng phải tạo ra: audit log bất biến chứa input, các phiên bản, output và quyết định của con người, được giữ trong thời hạn yêu cầu. Zero-data-retention (A) giới hạn những gì nhà cung cấp lưu giữ và không tạo ra hồ sơ kiểm toán của bạn. Che dữ liệu (C) và chọn vùng (D) phục vụ các nghĩa vụ khác (quyền riêng tư và lưu trú dữ liệu).

### Câu 26 (chọn 1) · D5

An evaluation of a loan pre-screening assistant shows that applicants from one postal region receive less favorable summaries at similar credit profiles. The prompt template includes the applicant’s neighborhood “for context,” and the evaluation set is balanced across regions. What is the most likely source, and the appropriate mitigation?

> Evaluation của một trợ lý sơ tuyển hồ sơ vay cho thấy người nộp hồ sơ từ một vùng mã bưu chính nhận được bản tóm tắt kém thuận lợi hơn dù hồ sơ tín dụng tương tự. Template prompt có đưa khu phố của người nộp vào “để làm context”, và bộ evaluation được cân bằng giữa các vùng. Nguồn gốc khả dĩ nhất là gì, và biện pháp giảm thiểu phù hợp là gì?

- A. Evaluation-design bias; rebalance the evaluation set.
  - _Thiên lệch do thiết kế evaluation; cân bằng lại bộ evaluation._
- B. Prompt-framing bias: the neighborhood acts as a proxy attribute. Remove it from the prompt, then verify with counterfactual tests that vary only the region.
  - _Thiên lệch do cách đóng khung prompt: khu phố đóng vai trò thuộc tính thay thế (proxy). Bỏ nó khỏi prompt, rồi kiểm chứng bằng các bài test phản thực tế chỉ thay đổi vùng._
- C. Model randomness; increase the sample size and ignore the result.
  - _Tính ngẫu nhiên của model; tăng cỡ mẫu và bỏ qua kết quả._
- D. Data bias in the applicants’ credit files; adjust credit scores for that region.
  - _Thiên lệch dữ liệu trong hồ sơ tín dụng; điều chỉnh điểm tín dụng cho vùng đó._

**Đáp án: B**

The disparity appears at similar credit profiles, the evaluation is balanced, and the prompt injects a location attribute that can proxy for protected characteristics, which points to prompt framing. Removing the proxy and confirming with counterfactual pairs targets the source. Rebalancing (A) fixes a problem that does not exist, dismissing the finding (C) is unjustified, and altering scores (D) introduces a new bias.

> Sự chênh lệch xuất hiện ở các hồ sơ tín dụng tương tự, bộ evaluation đã cân bằng, và prompt đưa vào một thuộc tính địa điểm có thể thay thế cho các đặc điểm được bảo vệ, tất cả chỉ ra nguyên nhân là cách đóng khung prompt. Bỏ thuộc tính thay thế và xác nhận bằng các cặp phản thực tế nhắm đúng nguồn gốc. Cân bằng lại (A) sửa một vấn đề không tồn tại, gạt bỏ phát hiện (C) là không có cơ sở, còn điều chỉnh điểm (D) tạo ra thiên lệch mới.

### Câu 27 (chọn 1) · D6

A draft SLA for a Claude-based contract assistant promises: “The assistant will return identical answers for identical questions and will be 100% accurate on clause extraction.” Which revision resolves the unsupportable commitments?

> Bản nháp SLA cho một trợ lý hợp đồng dựa trên Claude cam kết: “Trợ lý sẽ trả lời giống hệt nhau cho các câu hỏi giống hệt nhau và chính xác 100% khi trích xuất điều khoản.” Chỉnh sửa nào giải quyết được các cam kết không thể đáp ứng?

- A. Keep the commitments but set temperature to 0.
  - _Giữ các cam kết nhưng đặt temperature bằng 0._
- B. Replace them with measurable commitments: extraction accuracy at or above a stated threshold on an agreed evaluation set, consistent structured output formats, and human review for low-confidence or high-stakes clauses.
  - _Thay bằng các cam kết đo lường được: độ chính xác trích xuất đạt hoặc vượt một ngưỡng nêu rõ trên một bộ evaluation đã thống nhất, định dạng output có cấu trúc nhất quán, và con người rà soát các điều khoản có độ tin cậy thấp hoặc hệ trọng._
- C. Remove all accuracy language from the SLA.
  - _Bỏ mọi nội dung về độ chính xác khỏi SLA._
- D. Add “best effort” to each sentence while keeping the 100% figure.
  - _Thêm “nỗ lực tối đa” vào từng câu nhưng giữ con số 100%._

**Đáp án: B**

Model outputs are probabilistic, so identical outputs and perfect accuracy cannot be guaranteed; even low temperature does not ensure determinism (A). The fix is to restate the requirement as something measurable and supported by the architecture, with human review where error is costly. Removing accuracy terms (C) leaves stakeholders without a standard, and hedged wording around 100% (D) still overstates.

> Output của model mang tính xác suất, nên không thể đảm bảo output giống hệt nhau và độ chính xác tuyệt đối; ngay cả temperature thấp cũng không đảm bảo tính tất định (A). Cách sửa là phát biểu lại yêu cầu thành thứ đo lường được và được kiến trúc hỗ trợ, có con người rà soát ở nơi sai sót gây tốn kém. Bỏ các điều khoản về độ chính xác (C) khiến các bên không có chuẩn nào, còn rào đón quanh con số 100% (D) vẫn là phóng đại.

### Câu 28 (chọn 1) · D6

A draft architecture decision record chooses a hosted model on the first-party API for a healthcare assistant and states: “The model will not hallucinate because we use retrieval.” The compliance lead notes that the ADR never mentions the requirement that patient data stay within the organization’s approved cloud. What revision is needed?

> Một bản nháp ghi nhận quyết định kiến trúc (ADR) chọn model được host trên API của Anthropic cho một trợ lý y tế, và ghi: “Model sẽ không bịa thông tin vì chúng ta dùng truy xuất.” Trưởng bộ phận tuân thủ lưu ý ADR không hề nhắc tới yêu cầu dữ liệu bệnh nhân phải nằm trong cloud được tổ chức phê duyệt. Cần chỉnh sửa gì?

- A. Add a sentence saying compliance has been considered.
  - _Thêm một câu nói rằng đã cân nhắc vấn đề tuân thủ._
- B. Address the residency constraint explicitly (re-evaluating the deployment surface against it), state the trade-offs of the chosen option, and replace the certainty claim with the residual hallucination risk and its mitigations (grounding checks, citations, human review).
  - _Xử lý ràng buộc lưu trú dữ liệu một cách rõ ràng (đánh giá lại kênh triển khai theo ràng buộc đó), nêu các đánh đổi của phương án được chọn, và thay khẳng định chắc chắn bằng rủi ro bịa thông tin còn lại cùng các biện pháp giảm thiểu (kiểm tra căn cứ, trích dẫn, con người rà soát)._
- C. Remove the hallucination sentence and leave the rest unchanged.
  - _Bỏ câu về bịa thông tin và giữ nguyên phần còn lại._
- D. Move the ADR to an appendix so it is not reviewed.
  - _Chuyển ADR vào phụ lục để nó không bị review._

**Đáp án: B**

A good ADR addresses each stakeholder constraint, makes trade-offs explicit, and does not overstate certainty about model behavior. Retrieval reduces but does not eliminate hallucination, and the residency constraint may change the deployment decision itself. A vague mention (A), partial edits (C), or avoiding review (D) leave the gaps in place.

> Một ADR tốt xử lý từng ràng buộc của các bên liên quan, nêu rõ các đánh đổi, và không phóng đại mức chắc chắn về hành vi của model. Truy xuất giảm nhưng không loại bỏ được việc bịa thông tin, và ràng buộc lưu trú dữ liệu có thể làm thay đổi chính quyết định triển khai. Nhắc qua loa (A), sửa một phần (C) hay né việc review (D) đều để nguyên các lỗ hổng.

### Câu 29 (chọn 1) · D7

A Claude Code workflow (two Skills, a security hook, a review subagent, slash commands, and MCP configuration) proved valuable on one team and will be rolled out to 30 teams, some of which run it unattended in CI. Security requires that the hook and certain deny rules can never be disabled. How should it be packaged and governed?

> Một workflow Claude Code (hai Skill, một hook bảo mật, một subagent review, các slash command và cấu hình MCP) đã chứng minh giá trị ở một nhóm và sẽ được triển khai cho 30 nhóm, trong đó một số nhóm chạy không giám sát trong CI. Bộ phận bảo mật yêu cầu hook và một số quy tắc deny không bao giờ được tắt. Nên đóng gói và quản trị thế nào?

- A. Email the files to each team and ask them to keep the hook enabled.
  - _Email các file cho từng nhóm và yêu cầu họ giữ hook luôn bật._
- B. Package the workflow as a plugin distributed through an internal marketplace, and enforce the security hook and deny rules centrally through managed settings, leaving other preferences to each team.
  - _Đóng gói workflow thành plugin phân phối qua một marketplace nội bộ, và thực thi tập trung hook bảo mật cùng các quy tắc deny qua managed settings, để các tuỳ chọn khác cho từng nhóm tự quyết._
- C. Put everything in each repository’s CLAUDE.md.
  - _Đưa mọi thứ vào CLAUDE.md của từng repository._
- D. Let each team rebuild the workflow from a wiki description.
  - _Để từng nhóm tự dựng lại workflow từ mô tả trên wiki._

**Đáp án: B**

A plugin bundles Skills, hooks, subagents, commands, and MCP configuration for consistent distribution, and a marketplace handles installation and updates. Controls that must hold, especially for unattended runs, belong in managed settings, which teams cannot override, while non-critical preferences stay local. Emailed files (A), CLAUDE.md (C), or wiki instructions (D) cannot enforce anything.

> Plugin gộp Skill, hook, subagent, command và cấu hình MCP để phân phối nhất quán, còn marketplace lo việc cài đặt và cập nhật. Những biện pháp kiểm soát bắt buộc phải giữ, đặc biệt với các lần chạy không giám sát, nên nằm trong managed settings mà các nhóm không thể ghi đè, trong khi các tuỳ chọn không quan trọng để các nhóm tự quyết. Gửi file qua email (A), CLAUDE.md (C) hay hướng dẫn trên wiki (D) không thực thi được gì.

### Câu 30 (chọn 1) · D7

An unattended CI job runs Claude Code to fix lint errors. It should be able to edit files and run only the project’s test command, must never stop to wait for a permission prompt, and must never run any other command. Which configuration fits?

> Một job CI không giám sát chạy Claude Code để sửa lỗi lint. Nó được phép sửa file và chỉ chạy lệnh test của dự án, không bao giờ được dừng lại chờ lời nhắc cấp quyền, và không bao giờ được chạy lệnh nào khác. Cấu hình nào phù hợp?

- A. bypassPermissions mode, so nothing ever prompts.
  - _Chế độ bypassPermissions, để không bao giờ có lời nhắc._
- B. Headless mode with allow rules for file edits and the test command only, in dontAsk mode so anything not pre-approved is denied instead of prompting.
  - _Chế độ headless với quy tắc allow chỉ cho việc sửa file và lệnh test, ở chế độ dontAsk để mọi thứ chưa được phê duyệt trước sẽ bị từ chối thay vì hiện lời nhắc._
- C. default mode, with a reviewer watching the CI logs.
  - _Chế độ default, với một người theo dõi log CI._
- D. plan mode, so Claude can only propose changes.
  - _Chế độ plan, để Claude chỉ có thể đề xuất thay đổi._

**Đáp án: B**

The requirements are: no prompts, only specific actions allowed, everything else impossible. Pre-approved allow rules plus a mode that denies anything not pre-approved satisfy all three. bypassPermissions (A) removes prompts by allowing everything, violating the restriction. Default mode (C) stalls on prompts in an unattended job, and plan mode (D) cannot make the edits.

> Yêu cầu là: không có lời nhắc, chỉ cho phép những hành động cụ thể, mọi thứ khác đều không thể làm. Quy tắc allow được phê duyệt trước, cộng với một chế độ từ chối mọi thứ chưa được phê duyệt, thoả cả ba yêu cầu. bypassPermissions (A) loại bỏ lời nhắc bằng cách cho phép mọi thứ, vi phạm yêu cầu giới hạn. Chế độ default (C) bị treo vì lời nhắc trong một job không giám sát, còn chế độ plan (D) không thể sửa file.

### Câu 31 (chọn 1) · D7

A team adopting Claude Code merges pull requests whose description says “Generated and reviewed by Claude,” and two production incidents trace back to code no human had read. Which control best preserves human ownership of AI-generated code?

> Một nhóm đang áp dụng Claude Code merge các pull request có mô tả “Do Claude tạo và review”, và hai sự cố production được truy ra từ code mà chưa người nào đọc. Biện pháp kiểm soát nào giữ tốt nhất quyền sở hữu của con người đối với code do AI tạo ra?

- A. Require that the human who opens a pull request is accountable as its author, and enforce at least one human approval through branch protection before merge, with AI review as an additional signal only.
  - _Yêu cầu người mở pull request chịu trách nhiệm như tác giả của nó, và bắt buộc ít nhất một lượt phê duyệt của con người qua branch protection trước khi merge, còn review của AI chỉ là tín hiệu bổ sung._
- B. Run Claude’s review twice before merging.
  - _Chạy review của Claude hai lần trước khi merge._
- C. Ban AI-generated code entirely.
  - _Cấm hoàn toàn code do AI tạo ra._
- D. Add a label to AI-generated pull requests.
  - _Gắn nhãn cho các pull request do AI tạo._

**Đáp án: A**

Accountability requires a named human owner and an enforced human review before code reaches production; AI review is useful but cannot carry responsibility. A second AI review (B) still lacks human ownership, a ban (C) gives up the productivity benefit, and a label (D) informs without controlling anything.

> Trách nhiệm đòi hỏi một người chịu trách nhiệm cụ thể và một lượt review bắt buộc của con người trước khi code lên production; review của AI hữu ích nhưng không thể gánh trách nhiệm. Review AI lần hai (B) vẫn thiếu người chịu trách nhiệm, cấm hoàn toàn (C) bỏ mất lợi ích năng suất, còn gắn nhãn (D) chỉ để thông báo chứ không kiểm soát được gì.
