# Đánh giá độ bao phủ kiến thức giữa các chứng chỉ

Căn cứ: 4 file `on-nhanh.md` và toàn bộ bài chi tiết trong [notes/tai-lieu-nguon/](../tai-lieu-nguon/) (crawl 27/11/2026), cộng với đếm thuật ngữ đặc trưng của từng đề xem có xuất hiện trong bài của đề kia không. Tỉ lệ % là **ước lượng theo nội dung, có nhân trọng số domain**, không phải số liệu chính thức.

Tóm tắt:

| Câu hỏi | Kết luận | Mức bao phủ ước lượng |
|---|---|---|
| Ôn CCAR-P xong thi CCAR-F được không? | **Không.** Hai đề khác trục: CCAR-F hỏi chi tiết triển khai, CCAR-P hỏi quyết định kiến trúc và quản trị | ~25–30% đề CCAR-F |
| Ôn CCDV-P xong thi CCDV-F được không? | **Chưa đủ.** CCDV-P mặc định bạn đã có kiến thức CCDV-F nên bỏ qua phần nền | ~45–50% đề CCDV-F |
| CCAR-P và CCDV-P trùng bao nhiêu? | Trùng khoảng một nửa chủ đề, nhưng CCDV-P đào sâu phần vận hành hơn | ~50% đề CCAR-P, ~45% đề CCDV-P |
| CCAR-F và CCDV-F trùng bao nhiêu, học cái nào trước? | Trùng nhiều ở tool, hook, Claude Code, structured output. **Học CCDV-F trước** vì nó dạy phần nền mà CCAR-F coi như bạn đã biết | ~40–45% đề CCAR-F, ~35% đề CCDV-F |

---

## 1. Ôn CCAR-P có thi được CCAR-F không?

**Không nên.** CCAR-P tự nói đề "ít hỏi cú pháp, nhiều hỏi lý do chọn và thứ tự làm". CCAR-F thì ngược lại: hỏi đúng field, flag, cấu hình (`stop_reason`, `tool_choice`, `isError`, `.claude/rules` có `paths`, `context: fork`, `-p --output-format json --json-schema`, `fork_session`, `custom_id`...). Đếm thuật ngữ cho thấy phần lớn chúng **không có** trong 38 bài CCAR-P (`isError`, `isRetryable`, `fork_session`, `--resume`, `@import`, `.claude/rules`, `context: fork`, `allowed-tools`, `--json-schema`, `calculated_total`, `custom_id`, `case facts`, `manifest`: 0 bài). Đề CCAR-F còn đi theo 4 kịch bản rút từ 6, mỗi kịch bản cần đúng kiểu kiến thức triển khai này.

| Domain CCAR-F | Tỉ trọng | CCAR-P đã có | CCAR-P thiếu (phải học thêm) | Bao phủ |
|---|---|---|---|---|
| D1 Agentic Architecture | 27% | Orchestrator/subagent ở mức khái niệm (P 1.4), chia nhỏ bài toán (P 1.5), "luật bắt buộc chặn bằng code", hook `PreToolUse` ở mức ý tưởng (P 5.3, 7.2) | Vòng lặp `stop_reason` (`tool_use`/`end_turn`/`max_tokens`/`pause_turn`), tool `Task` phải nằm trong allowed tools, gọi song song trong cùng một phản hồi, `PostToolUse` chuẩn hoá, `updatedInput`, hai tool nối bằng mã xác nhận, bản bàn giao có cấu trúc khi escalate, `--resume` / `--continue` / `fork_session` | ~35% |
| D2 Tool Design & MCP | 18% | Bỏ tool thừa quyền (P 3.1), tool search khi nhiều tool (P 3.8), `.mcp.json` dùng chung nhóm (P 7.1) | Viết mô tả tool cho Claude chọn đúng, tách/gộp tool, `tool_choice` auto/any/tool, lỗi có cấu trúc `isError` + `errorCategory` + `isRetryable`, kết quả rỗng hợp lệ khác lỗi, `${VAR}` cho token, `~/.claude.json`, MCP resource, tool có sẵn Read/Write/Edit/Bash/Grep/Glob | ~25% |
| D3 Claude Code Config | 20% | Plan mode trong quy trình khám phá → kế hoạch → làm → kiểm (P 7.2), `permissions.deny`, hook cho việc luôn phải chạy (P 7.1, 7.2), CLAUDE.md ở gốc repo (P 6.4) | Phân cấp CLAUDE.md (nối chứ không đè, thư mục con nạp khi đụng file), `@import`, `.claude/rules` có `paths`, `/memory`, slash command và frontmatter skill (`context: fork`, `allowed-tools`, `argument-hint`), subagent Explore, bảng tinh chỉnh lặp, flag CI (`-p`, `--output-format json`, `--json-schema`, `--append-system-prompt`, `--max-turns`, `--max-budget-usd`) | ~25% |
| D4 Prompt & Structured Output | 20% | Zero-shot / few-shot (P 2.3), chỉ dẫn cụ thể (P 2.2), batch cho việc không ai chờ (P 4.5) | Tool nhận JSON schema + `strict: true`, field nullable chống bịa, enum có `other`/`unclear`, `calculated_total` cạnh `stated_total`, vòng retry kèm lỗi cụ thể, `custom_id`, review nhiều lượt (session viết code không tự review, review từng file rồi tích hợp, tách bước tìm khỏi bước lọc) | ~25% |
| D5 Context & Reliability | 15% | Context window, cắt đầu vào (P 2.4), người duyệt ở điểm rủi ro cao, lấy mẫu (P 5.3), RAG có trích dẫn (P 3.5) | Progressive summarization, khối case facts, khám phá codebase lớn (file ghi chú, manifest, `/compact`), tiêu chí escalate (không dựa vào cảm xúc khách hay điểm tự tin), truyền lỗi giữa các agent, hiệu chỉnh điểm tin cậy theo field + lấy mẫu phân tầng, ánh xạ nhận định với nguồn, hai nguồn vênh số | ~30% |

**Nếu đã ôn CCAR-P và muốn thi thêm CCAR-F**, phần có thể đọc lướt (đã nắm ý từ CCAR-P): F 1.6, 2.3 (nửa đầu), 3.4, 4.2, 4.5. **Phải học kỹ**: F 1.1, 1.2, 1.3, 1.4, 1.5, 1.7, 2.1, 2.2, 2.4, 2.5, 3.1, 3.2, 3.3, 3.5, 3.6, 4.1, 4.3, 4.4, 4.6, 5.1–5.6. Tức gần như cả bộ CCAR-F.

Gợi ý phụ: "anh em gần" của CCAR-F là **CCDV-F** (cùng hỏi Claude Code, tool, MCP, hook, structured output ở mức triển khai), không phải CCAR-P.

---

## 2. Ôn CCDV-P có thi được CCDV-F không?

**Chưa đủ, nhưng gần hơn trường hợp trên.** Tổng quan CCDV-P ghi rõ: *"Đề Professional mặc định bạn đã nắm kiến thức của chứng chỉ nền tảng CCDV-F, nên không hỏi lại phần cơ bản"*, và bài P 1.4 bảo người đọc quay lại học khái niệm nền nếu chưa nắm. Nghĩa là CCDV-P **dùng** kiến thức F nhưng không **dạy lại** nó. Phần bị hổng nặng nhất là D2 (chiếm 1/3 đề F).

| Domain CCDV-F | Tỉ trọng | CCDV-P đã có | CCDV-P thiếu (phải học thêm) | Bao phủ |
|---|---|---|---|---|
| D1 Agents & Workflows | 14,7% | Workflow hay agent, harness (Messages API / Agent SDK / Managed Agents), subagent, checkpoint (P 1.1–1.3) | Năm mẫu workflow (chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer), mẫu đồ thị, tên "manager/supervisor", nhiều agent tốn 3–10 lần token | ~65% |
| D2 Applications & Integration | **33,1%** | SDK tự retry, Bedrock và `inference_geo` (P 2.1), vòng đời model deprecated/retired (P 1.2, 4.2), pin version prompt/model (P 2.3) | Cơ chế Messages API (không giữ trạng thái, streaming, ảnh, gửi lại khối thinking nguyên vẹn), async client, timeout 10 phút, ba tầng test, thiết kế ứng dụng (mỗi giao diện gửi kèm gì, nội dung bên thứ ba vào `tool_result`, hai giai đoạn hai lần gọi, schema cho phép "không rõ", phiên hết hạn, plugin), bảng quản lý cấu hình (CLAUDE.md theo tầng, `settings.json` / `settings.local.json`, ghim plugin) | ~35–40% |
| D3 Claude Code | 3,1% | Managed settings, worktree (P 8.1, 8.4) | `/init`, `--continue` / `--resume` / `/clear` / `/compact`, bảng chế độ quyền `default` / `acceptEdits` / `plan` / `auto` / `dontAsk`, `--bare` | ~40% |
| D4 Eval, Testing, Debugging | 2,6% | Mã lỗi 400/429/5xx/529, `retry-after`, hạn mức chi tiêu, `max_tokens` cắt câu (P 2.1, 2.2) | 504 thì đổi sang streaming/Batch | ~85% |
| D5 Model Selection | 16,8% | Chi phí mỗi việc xong, hệ số cache, effort, fast mode, định tuyến model (P 6.1, 6.2) | Nền LLM (token, lấy mẫu, `temperature` đã bị bỏ, context window), REST/SDK (header, `request-id`, SSE khác WebSocket), bảng model + giá, công thức dự toán chi phí | ~45% |
| D6 Prompt & Context | 11% | Context rot, context editing, compaction (P 1.4) | Viết prompt (chỉ dẫn đánh số, đặt hành vi ở system prompt, prefill đã bỏ → structured outputs), chuỗi kiểm đầu ra (`stop_reason` → schema → luật nghiệp vụ), đọc phòng thủ | ~50% |
| D7 Security & Safety | 8,1% | Prompt injection, guardrail nhiều lớp, `PreToolUse`, WIF, vault (P 7.1–7.3) | 401 khác 403, mỗi môi trường một khoá, thứ tự xử lý khi lộ khoá, `matcher` / `if` của hook | ~75% |
| D8 Tools & MCPs | 10,6% | Remote MCP, Streamable HTTP, đổi tool theo kiểu chỉ thêm (P 2.3) | Tool client khác tool máy chủ, viết mô tả tool, MCP host/client/server, ba primitive tool/resource/prompt và ai điều khiển, stdio (giữ stdout sạch), chọn tool có sẵn / tool tự viết / skill / MCP | ~35% |

**Nếu đã ôn CCDV-P và muốn thi thêm CCDV-F**: đọc lướt F 1.1, 1.2, 2.1, 2.2, 4.1, 6.1, 7.1, 7.2, 7.3. **Phải học kỹ**: F 1.3, 2.3, 2.4, 2.5, 2.6, 3.1, 5.1, 5.2, 5.3, 5.4, 6.2, 6.3, 7.4, 8.1, 8.2, 8.3 (16 bài, khoảng 2,5 giờ đọc).

Thứ tự hợp lý hơn: **học CCDV-F trước rồi mới CCDV-P**, vì đề P xây trên nền F.

---

## 3. Domain cross giữa CCAR-P và CCDV-P

Quy ước: **CHUNG** = cả hai đề đều thi, học một lần. **MỘT PHẦN** = cùng chủ đề nhưng mỗi đề hỏi một góc khác, học phần lõi một lần rồi bổ sung góc riêng. **RIÊNG** = chỉ một đề thi.

Lưu ý về góc hỏi: cùng chủ đề nhưng CCAR-P hay hỏi *"việc nào làm **trước khi** X / chọn mẫu nào"*, còn CCDV-P hay đưa *trace, số đo, kết quả red team* rồi hỏi *"đổi gì / làm gì **trước tiên**"*. Phần CHUNG học một lần là đủ kiến thức, nhưng vẫn nên luyện câu hỏi của cả hai đề.

### 3.1. Mục CHUNG (học một lần)

| Chủ đề | CCAR-P | CCDV-P | Lõi chung (học một lần) | Góc riêng cần bổ sung |
|---|---|---|---|---|
| Workflow hay agent | 1.3 | 1.3 | Chọn mức đơn giản nhất đủ dùng; agent chỉ khi không đoán trước được các bước | **AR**: bậc augmented LLM đứng trước workflow. **DV**: xét theo từng loại đầu vào, chọn harness, chia sẻ skill/plugin có review + eval + pin version |
| Hệ nhiều agent | 1.4 | 1.1 | Bắt đầu bằng một agent; tách khi có lý do về context, song song, chuyên môn; prompt giao việc ghi đủ mục tiêu, dạng kết quả, tool, phạm vi | **AR**: chia theo ranh giới context chứ không theo vai trò; agent chậm nhất quyết định tốc độ. **DV**: mẫu dynamic workflow / subagent / advisor; cô lập context khác cô lập quyền; tool không đảo ngược chỉ ở agent có approval gate |
| Context và nạp dần | 2.4, 3.8 | 1.4 | Mọi thứ đều tính vào context; nhiều tool thì dùng tool search; đổi sang context window lớn hơn không phải cách chữa | **AR**: đếm token trước, đọc `usage` sau; hướng dẫn dài thì đóng gói thành Skill. **DV**: context editing, compaction kèm `instructions`, memory, đổi chỉ dẫn giữa chừng bằng system message ở cuối để giữ cache |
| Prompt caching | 2.5 | 6.1 | Xếp prompt từ ổn định tới hay đổi; cache chỉ trúng khi prefix giống hệt; đổi phần nào thì mất cache từ đó về sau | **AR**: Skills để dùng lại quy trình. **DV**: cache diagnostics (`tools_changed`, `system_changed`, `model_changed`), cache gắn với model, dự báo chi phí theo tỉ lệ đọc cache |
| Quyền tối thiểu cho tool | 3.1 | 7.1 | Bỏ hẳn tool không cần khỏi cấu hình; log hay lời dặn không thay được việc bỏ quyền | **DV**: luật deny dễ bị lách (`bash -c`), bỏ quyền ghi khỏi môi trường, sandbox, allowlist mạng |
| Xác thực, phân quyền | 3.2 | 7.3, 2.3 | Token theo từng người, phạm vi hẹp; kiểm quyền trước khi dữ liệu tới model; token không chuyển tiếp sang server khác; ghi người khởi tạo vào log | **DV**: ba danh tính (workload, người dùng, agent), WIF + rule hẹp + `audience`, vault chèn bí mật lúc request đi ra, ứng dụng tự ghi người duyệt |
| Độ trễ | 3.3 | 6.2 | TTFT khác độ trễ tổng; cache và cắt phần thừa trước khi hạ model; chứng minh bằng số đo | **DV**: streaming chỉ làm thấy chữ sớm hơn, gửi mọi `tool_result` trong một message, làm ấm cache, fast mode, message threads |
| Quan sát hệ thống | 3.4, 4.6 | 3.1, 3.2 | Trace dạng cây, ghi version model ở mỗi bước, không ghi nội dung prompt mặc định; SLO đặt trước khi dựng dashboard | **AR**: correlation ID; thứ tự "chốt chỉ số, lát cắt, SLO, error budget rồi mới gắn đo". **DV**: Usage and Cost API để đối soát tiền, ghi nội dung khi có ZDR, SLI chất lượng theo model thật sự trả lời, span stream unset không phải lỗi |
| RAG và truy xuất | 3.5, 3.6 | 2.4 | Contextual retrieval, embedding + BM25, hybrid + rerank; RAG sai sau khi làm mới tài liệu thì xem tầng truy xuất trước | **AR**: bảng chọn cách truy xuất theo dữ liệu (SQL cho bảng, agent tự tìm cho dữ liệu đổi liên tục), kho nhỏ thì không cần RAG. **DV**: đo theo tầng (chunk đúng có về không), `search_result` + citations, citations không bật chung với structured outputs |
| Bộ dữ liệu eval, kiểm thử hồi quy | 4.2 | 5.1 | Bộ eval có lát cắt (đại diện, biên, tấn công); kiểm thử hồi quy; chạy lặp nhiều lần vì model dao động; LLM chấm phải được hiệu chỉnh bằng người | **AR**: chấm bằng code / LLM / người khi nào. **DV**: regression suite làm cổng, capability suite không làm cổng, pass^k, groundedness, ca eval bị lộ |
| A/B test | 4.3 | 5.3 | Chốt giả thuyết, chỉ số chính trước khi chạy; đổi một biến; đọc theo nhóm | **AR**: hiệu ứng tối thiểu và cỡ mẫu. **DV**: chỉ số chặn (guardrail metric) tụt thì không phát hành; lấy mẫu nhiều hơn ở nhóm nhỏ rủi ro cao |
| Chẩn đoán sự cố | 4.4 | 4.1 | Hỏi "cái gì vừa thay đổi"; khoanh tầng; so với bản tốt gần nhất, chạy lại yêu cầu cũ | **DV**: gửi lại raw body ngoài harness, lỗi lúc có lúc không phải chạy nhiều lần, lỗi nhiều lượt và nhiều agent lần ngược, ba kiểu refusal |
| Chi phí | 2.1, 4.5 | 6.1 | Chi phí trên mỗi việc xong, không theo giá mỗi token; chỉnh effort trước khi đổi model; cache, batch; định tuyến model nhỏ cho câu dễ | **DV**: cascade chỉ dùng được khi có bộ kiểm tự động, sổ chi tiêu theo tenant ở gateway, spend limit chỉ là lớp chặn cuối, giữ một model cho cả hội thoại |
| Guardrail nhiều lớp | 5.1 | 7.1, 7.2 | Nhiều lớp (đầu vào, system prompt coi nội dung là dữ liệu, quyền tool, kiểm đầu ra); lời dặn trong prompt không phải cơ chế thực thi | **AR**: bộ phân loại đầu ra cho phạm vi cấm, refusal là HTTP 200 rẽ nhánh theo `stop_reason`. **DV**: ba thứ (dữ liệu riêng, nội dung lạ, đường gửi ra) cắt ít nhất một cạnh, hook fail-closed `onFailure: "block"`, đầu độc tool, red team theo OWASP / NIST |

### 3.2. Mục MỘT PHẦN (lõi nhỏ chung, phần lớn riêng)

| Chủ đề | CCAR-P | CCDV-P | Phần chung | Phần riêng |
|---|---|---|---|---|
| Chọn model | 2.1 | 6.1, 6.2 | Đặt mục tiêu trước, thử trên dữ liệu thật, effort trước model | **AR**: bảng Haiku / Sonnet / Opus / Fable hợp việc gì, thứ tự chọn. **DV**: đổi effort giữa hội thoại mất cache, chạy lại từng mức effort khi đổi model |
| Chỉ số đánh giá | 4.1 | 5.3, 3.2 | Mỗi yêu cầu một chỉ số đo thẳng nó; p50 / p95 | **AR**: F1, ROUGE-L, rubric; độ tương đồng không phải độ đúng. **DV**: chỉ số không cần đáp án chuẩn trên production (trạng thái cuối, tỉ lệ người sửa) |
| LLM-as-judge | 4.2 (một đoạn) | 5.2 | Bộ chấm LLM phải hiệu chỉnh với người trước khi dùng rộng | **DV** (sâu hơn nhiều): thiên lệch vị trí và độ dài, Cohen's kappa, judge dùng model khác, đổi model judge phải lấy mốc mới, chưa khớp người thì chưa cho chặn release |
| Kiểu hỏng và mối đe doạ | 5.2 | 7.2, 4.1 | Prompt injection, bịa, từ chối nhầm | **AR**: thứ tự đánh giá rủi ro (tài sản → kẻ tấn công, đường tấn công → biện pháp → chấp nhận rủi ro còn lại), trôi trong hội thoại dài. **DV**: kỹ thuật phòng thủ cụ thể |
| Người duyệt | 5.3 | 1.1, 7.1, 8.2 | Đặt người ở điểm ảnh hưởng lớn, khó đảo ngược; `PreToolUse` chạy ở mọi lời gọi | **AR**: giao theo loại rủi ro, tiêu chí chuyển kiểm được, lấy mẫu phần còn lại. **DV**: approval gate, `always_ask`, người duyệt phải hiểu việc mình duyệt, approval chỉ hiệu lực cho đúng commit |
| Đổi model, pin version, rollback | 4.3, 6.5 | 2.3, 4.2 | Pin version, rollback về bản đã ghim, chạy eval với model thay thế trước ngày ngừng | **DV**: bốn bước contract test → eval → shadow traffic → canary; đổi tool theo kiểu chỉ thêm; khép sự cố bằng ca eval + tín hiệu giám sát + postmortem |
| Cấu hình Claude Code cho tổ chức | 7.1 | 8.4 | Managed settings cho thứ không ai được tắt; `/status` để kiểm | **AR**: bảng 5 nơi đặt cấu hình theo thứ hạng, allow / ask / deny gộp lại và deny luôn thắng, CLAUDE.md là hướng dẫn chứ không ép buộc. **DV**: managed settings first-wins giữa các nguồn, server-managed không áp cho gateway / API key Console, `allowManagedMcpServersOnly`, allowlist so URL chứ không so tên, biến OTel không đọc từ `.claude/settings.json` |
| AI trong quy trình lập trình | 7.2 | 8.1, 8.2 | AI đăng nhận xét, người vẫn approve | **AR**: khám phá → kế hoạch → làm → kiểm; việc lặp vào CLAUDE.md / skill / subagent / hook; production mặc định chỉ đọc. **DV**: worktree, merge phần dùng chung trước, shadow mode cho AI reviewer, chỉ chặn ở finding Important |

### 3.3. Chỉ CCAR-P thi (CCDV-P không có)

| Bài | Nội dung |
|---|---|
| 1.1 | Từ bài toán kinh doanh đến giải pháp; ràng buộc cứng (bảo mật, pháp lý, SLA) loại phương án trước |
| 1.2 | Kiến trúc đầu cuối: tiền xử lý / tầng model / hậu xử lý / vòng phản hồi |
| 1.5 | Chia nhỏ bài toán: phần chắc chắn cho code, phần ngôn ngữ cho Claude, bước kiểm giữa các bước |
| 1.6 | Năm trụ cột giá trị: Efficiency, Productivity, Transformation, Solution cost, Performance SLA |
| 2.2 | Thiết kế system prompt, template; câu hỏi dẫn dắt |
| 2.3 | Zero-shot, few-shot, chain-of-thought |
| 3.7 | Chọn cơ chế tích hợp: gọi API thẳng / MCP / agent khác / Skill |
| 5.4 | Tuân thủ: HIPAA (BAA), GDPR (đủ 4 mảnh), ZDR, FedRAMP |
| 5.5 | Đạo đức AI: đo thiên lệch, minh bạch, người chịu trách nhiệm |
| 6.1–6.5 | Toàn bộ D6 (14% đề): khảo sát yêu cầu, trình bày cho người nghe hỗn hợp, SLA đủ 4 phần, ADR / runbook / gói bàn giao, vòng đời giải pháp |
| 7.3 | Gỡ lỗi Claude Code: `/context`, `/permissions`, `/hooks`, `/mcp`, ba trạng thái MCP hỏng, `--safe-mode` |

### 3.4. Chỉ CCDV-P thi (CCAR-P không có)

| Bài | Nội dung |
|---|---|
| 1.2 | Chạy bền: session store bên ngoài, bảng tiến độ, đổi model ở checkpoint |
| 2.1 | Retry theo đúng loại lỗi (429 `retry-after` / `enforced_spend_limit_reached` / 5xx / `max_tokens` / refusal), chỉ retry ở một chỗ, circuit breaker, điều kiện fallback an toàn |
| 2.2 | Rate limit: ITPM / OTPM / ramp limit, `max_tokens` không tính vào OTPM, quota theo tenant, tách làn chat và background |
| 3.3 | Lấy mẫu trace: head khác tail sampling, tỉ lệ lấy từ metric, phân tích theo nhóm, cho Claude gom cụm hội thoại |
| 4.2 | Quy trình sự cố: triage, giảm thiệt hại trước, rollback cả bộ, báo tin cho khách, postmortem không đổ lỗi |
| 8.1 | Chạy song song nhiều coding agent bằng worktree, chiến lược merge |
| 8.3 | Agent không người trực: `/goal`, cloud scheduled task, `/fire`, gộp cảnh báo |

### 3.5. Gợi ý thứ tự nếu thi cả hai bản Professional

1. Học **khối CHUNG (3.1) một lần**, lấy bài CCDV-P làm bài chính vì sâu hơn (16–20 phút mỗi bài so với 7–10 phút của CCAR-P), rồi đọc bảng **Trong đề chọn gì** của CCAR-P để quen câu hỏi dạng "trước khi X".
2. Khối MỘT PHẦN (3.2): học lõi một lần, đọc cột "phần riêng" của cả hai bên.
3. Khối RIÊNG: học riêng cho từng đề. Với CCAR-P, đừng bỏ D6 (14% đề, CCDV-P không có gì đỡ).
4. Luyện đề riêng cho từng kỳ: cùng kiến thức nhưng hai đề hỏi khác góc.

---

## 4. Domain cross giữa CCAR-F và CCDV-F

Hai đề Foundations cùng hỏi ở mức triển khai (field, flag, cấu hình), nên trùng nhau nhiều hơn cặp CCAR-P / CCAR-F. Khác biệt chính:

- **CCDV-F** rộng và nông: nền LLM, Messages API, chọn model, chi phí, bảo mật, viết tool và MCP server. 25 bài, mỗi bài 6–11 phút (~3,8 giờ). 53 câu, mỗi câu một tình huống riêng.
- **CCAR-F** hẹp và sâu: 5 domain xoay quanh agent, tool, Claude Code, structured output, độ tin cậy, hỏi theo 4 kịch bản rút từ 6. 31 bài, mỗi bài 12–31 phút (~9 giờ). Guide khuyến nghị ≥ 6 tháng thực hành API, Agent SDK, Claude Code, MCP.

### 4.1. Mục CHUNG (học một lần)

| Chủ đề | CCAR-F | CCDV-F | Lõi chung | Góc riêng cần bổ sung |
|---|---|---|---|---|
| Vòng lặp agent, `stop_reason` | 1.1 | 1.3, 4.1, 8.1 | Code chạy tool rồi gửi `tool_result` về; `tool_use` thì lặp, `end_turn` thì dừng; `max_tokens` là bị cắt; `pause_turn` thì gửi lại cho server tool làm tiếp | **AR**: bẫy "dừng theo chữ / theo số vòng", thêm nguyên phản hồi vào lịch sử, `tool_use_id` khớp. **DV**: `max_tokens` trong cây chẩn đoán đầu ra sai |
| Orchestrator và subagent | 1.2, 1.3 | 1.1, 1.3 | Subagent có lịch sử riêng, không thấy lịch sử agent điều phối nên prompt giao việc phải đủ thông tin; chỉ chia khi cần bảo vệ context, song song, chuyên môn | **AR**: tool `Task` phải nằm trong allowed tools, gọi song song trong cùng một phản hồi, báo cáo thiếu mảng là do agent điều phối chia việc quá hẹp. **DV**: tên "manager/supervisor", tốn 3–10 lần token, ngân sách và kiểm schema ở tầng quản lý |
| Hook chặn bằng code | 1.4, 1.5 | 1.2, 7.3 | Việc bắt buộc thì chặn bằng code chứ không dặn trong prompt; `PreToolUse` chạy trước nên chặn được, `PostToolUse` chạy sau nên chỉ chuẩn hoá / ghi log / chạy formatter | **AR**: `updatedInput` để thay tham số, hai tool nối bằng mã xác nhận dùng một lần, `PostToolUse` chuẩn hoá định dạng trước khi Claude đọc. **DV**: thoát mã 2 hoặc `deny`, `matcher` + `if` chỉ gắn cho hành động rủi ro, handler `command`, đặt hook ở settings project / managed |
| Mô tả tool, bộ tool gọn | 2.1, 2.3 | 8.1 | Mô tả là yếu tố quyết định Claude chọn tool; nói rõ làm gì, nhận gì, khi nào dùng; gộp tool trùng, tách tool đa năng | **AR**: mỗi subagent chỉ giữ tool đúng vai, tool hẹp cho việc nhỏ của vai khác, `defer_loading` + tool search, sửa mô tả trước khi thêm lớp định tuyến. **DV**: đặt tiền tố theo nhóm, trả thông tin có nghĩa thay cho mã nội bộ, tool có tác dụng phụ đặt bước duyệt |
| `tool_choice` | 2.3, 4.3 | 8.1, 5.3 | `auto` / `any` / `tool` nghĩa là gì; ép một tool ở bước đầu rồi về `auto` | **AR**: `any` khi chưa biết loại tài liệu mà vẫn phải trích bằng tool. **DV**: `any` / `tool` bị lỗi 400 trên model mới, dùng `auto` + strict |
| Lỗi trả về từ tool | 2.2 | 8.1, 8.2 | Lỗi trả `is_error` / `isError: true` kèm lời hướng dẫn sửa, không trả mỗi câu "thất bại" | **AR**: `errorCategory` (transient / validation / business / permission), `isRetryable`, tool tự retry lỗi tạm thời, timeout không biết đã chạy chưa thì đừng retry, kết quả rỗng hợp lệ khác lỗi. **DV**: lỗi chạy tool (`isError`) khác lỗi giao thức (JSON-RPC) |
| CLAUDE.md và `.claude/rules` | 3.1, 3.3 | 2.6, 3.1 | CLAUDE.md theo tầng (cá nhân / repo / thư mục), quy ước nhóm commit ở gốc repo, `.claude/rules` giới hạn bằng `paths`; CLAUDE.md là hướng dẫn, thứ bắt buộc dùng `permissions.deny` hoặc hook | **AR**: các tầng nối chứ không đè, thư mục con nạp khi đụng file, `@import`, `/memory` (nay là `/context all`), bẫy "quy ước nằm ở `~/.claude/CLAUDE.md` của một người". **DV**: `/init`, `settings.json` (commit) khác `settings.local.json` (không commit), tầng nào thắng |
| Claude Code trong CI | 3.6 | 3.1 | `claude -p` chạy không chờ người gõ, `--output-format json` + `--json-schema` cho kết quả script đọc được | **AR**: thiếu `-p` thì pipeline treo, đọc field `structured_output`, `--append-system-prompt` khác `--system-prompt`, `--max-turns`, `--max-budget-usd`, review lại chỉ báo lỗi mới. **DV**: quyền khai sẵn trong settings, `stream-json`, `--bare` |
| Few-shot | 4.2 | 5.1, 6.2 | Thêm ví dụ khi chỉ dẫn đã rõ mà kết quả vẫn lệch; ví dụ đa dạng, nhắm ca khó | **AR**: 2–4 ví dụ (theo đề), kèm lý do, ít nhất một ví dụ cho ca mập mờ. **DV**: zero / one / multi-shot, 3–5 ví dụ bọc trong thẻ |
| Đầu ra đúng schema | 4.3, 4.4 | 6.3, 4.1 | Structured outputs / strict tool use bảo đảm đúng khuôn, **không** bảo đảm đúng nghĩa; vẫn phải kiểm rồi mới chuyển đi; lỗi kiểm tra là một nhánh có xử lý (retry có giới hạn) | **AR**: field nullable để Claude khỏi bịa, enum có `other` / `unclear`, `calculated_total` cạnh `stated_total`, chỉ retry khi tài liệu đã gửi có thông tin, retry kèm lỗi cụ thể. **DV**: chuỗi kiểm `stop_reason` → schema → luật nghiệp vụ, đọc phòng thủ, prefill đã bỏ |
| Message Batches API | 4.5 | 2.3, 5.4 | Rẻ 50%, trả trong 24 giờ, kết quả không theo thứ tự nên ghép bằng `custom_id`; có người chờ thì gọi đồng bộ | **AR**: batch không chạy tool của bạn, thử prompt trên tập mẫu trước, chỉ gửi lại các `custom_id` lỗi, tính hạn SLA. **DV**: so với streaming trong cây chọn cách gọi, cộng dồn với giảm giá cache |
| Quản lý context | 5.1, 5.4 | 6.1, 2.3 | API không giữ trạng thái nên mỗi lượt gửi lại cả lịch sử; context càng dài càng dễ sót; dùng subagent để cô lập, `/compact` để nén | **AR**: khối case facts không qua tóm tắt, progressive summarization, chỉ giữ field liên quan của kết quả tool, file ghi chú, manifest. **DV**: context rot, context editing, compaction, chọn cách theo nguồn gây phình; bẫy "tăng context window / bật caching" không chữa được thông tin bị chìm |

### 4.2. Chỉ CCAR-F thi (CCDV-F không có hoặc chỉ nhắc qua)

| Bài | Nội dung |
|---|---|
| 1.4 (phần bàn giao), 5.2 | Khi nào chuyển cho người (khách đòi, chính sách không quy định, không tiến triển), không dựa vào cảm xúc khách hay điểm tự tin; bản bàn giao có cấu trúc; nhiều khách trùng tên thì hỏi thêm |
| 1.6 | Chia nhỏ nhiệm vụ: prompt chaining cho bước biết trước, adaptive decomposition cho việc mở, tin nhắn nhiều yêu cầu |
| 1.7 | Session: `--resume <tên>`, resume rồi báo file đã đổi, session mới kèm tóm tắt khi kết quả tool cũ hết đúng, `fork_session` |
| 2.4 | Gắn MCP vào Claude Code: `.mcp.json` (nhóm) khác `~/.claude.json` (cá nhân), token qua `${VAR}`, agent bỏ qua tool MCP thì viết lại mô tả, dữ liệu danh mục đưa ra thành MCP resource |
| 2.5 | Tool có sẵn: Grep (nội dung) khác Glob (tên file), Edit cần đoạn khớp duy nhất, Bash không dùng thay Read / Grep |
| 3.2 | Slash command, skill và frontmatter `context: fork`, `allowed-tools`, `disallowed-tools`, `argument-hint` |
| 3.4 | Plan mode hay làm ngay; subagent Explore cho khảo sát dài |
| 3.5 | Tinh chỉnh lặp: 2–3 ví dụ vào ra, test trước, để Claude phỏng vấn, gom lỗi liên quan vào một tin nhắn |
| 4.1 | Tiêu chí cụ thể để bớt báo sai, tạm tắt loại comment báo sai nhiều, ví dụ code cho từng mức nghiêm trọng |
| 4.6 | Review nhiều lượt: session viết code không tự review, review từng file rồi một lượt tích hợp, tách bước tìm khỏi bước lọc |
| 5.3 | Truyền lỗi giữa các agent: subagent tự retry lỗi tạm thời, báo lên có cấu trúc, lỗi truy cập khác kết quả rỗng |
| 5.5 | Người duyệt và độ tin cậy: đo theo từng nhóm, hiệu chỉnh điểm tin cậy theo field, lấy mẫu phân tầng |
| 5.6 | Giữ nguồn: ánh xạ nhận định với nguồn, hai nguồn vênh thì giữ cả hai, ghi ngày, citations |

### 4.3. Chỉ CCDV-F thi (CCAR-F không có)

| Bài | Nội dung |
|---|---|
| 1.2 (phần chọn cách) | Ba cách dựng agent: Client SDK / Agent SDK / Managed Agents |
| 1.3 (phần mẫu) | Năm mẫu workflow, mẫu đồ thị cho quy trình có đường quay lại, checkpoint, framework che prompt thật |
| 2.1 | Từ mục tiêu nghiệp vụ tới yêu cầu chức năng và hạ tầng; hợp đồng bắt Bedrock thì gọi qua Bedrock từ đầu |
| 2.2 | Vòng đời hệ thống và model (Active → Legacy → Deprecated → Retired), đổi model có regression test |
| 2.3 | Messages API: streaming, ảnh, gửi lại khối thinking nguyên vẹn, gọi qua nền tảng cloud |
| 2.4 | Kỹ thuật phần mềm: async client, SDK retry 2 lần và timeout 10 phút, ba tầng test, cổng CI |
| 2.5 | Thiết kế ứng dụng: mỗi giao diện gửi kèm gì, nội dung bên thứ ba vào `tool_result`, hai giai đoạn hai lần gọi, phiên, plugin |
| 2.6 (phần còn lại) | Ghim model ID, prompt có phiên bản, ghim plugin |
| 3.1 (phần còn lại) | Quản lý phiên `--continue` / `/clear`, bảng chế độ quyền `default` / `acceptEdits` / `plan` / `auto` / `dontAsk` |
| 4.1 (phần HTTP) | Mã lỗi 400 / 413 / 429 / 5xx / 529 / 504, hai loại 429, phân mức lỗi |
| 5.1–5.4 | Cả D5: nền LLM (token, lấy mẫu, thinking, effort), REST / SDK / SSE / WebSocket, bảng model và giá, công thức chi phí, prompt caching |
| 6.2 | Viết prompt: chỉ dẫn đánh số, gom chỉ dẫn về system prompt, sửa từng thay đổi một và đo bằng eval |
| 7.1, 7.2, 7.4 | Prompt injection, jailbreak, guardrail nhiều lớp, che dữ liệu nhạy cảm, khoá API (401 / 403, mỗi môi trường một khoá, xử lý khi lộ, WIF) |
| 8.2 | Viết MCP server: host / client / server, ba primitive tool / resource / prompt và ai điều khiển, stdio khác Streamable HTTP |
| 8.3 | Chọn tool có sẵn / tool tự viết / skill / MCP |

### 4.4. Nên ôn chứng chỉ nào trước?

**Học CCDV-F trước, rồi CCAR-F.** Lý do:

1. **CCDV-F là phần nền mà CCAR-F coi như bạn đã biết.** Bài CCAR-F nói về `stop_reason`, `tool_result`, `tool_choice`, structured output, batch như những thứ quen thuộc để bàn chuyện chọn cách. Những khái niệm này được dạy từ đầu ở CCDV-F (Messages API 2.3, REST/SDK 5.2, viết tool 8.1, xử lý đầu ra 6.3).
2. **Đi từ dễ tới khó.** CCDV-F mỗi bài 6–11 phút, mỗi câu một tình huống. CCAR-F mỗi bài 12–31 phút, câu hỏi gắn kịch bản và hỏi đánh đổi. Học CCDV-F xong, bạn đã nắm khoảng 40% ý của CCAR-F (mục 4.1), nên sang CCAR-F chỉ còn đào sâu thêm.
3. **Chiều ngược lại lợi ít hơn.** Học CCAR-F trước chỉ đỡ được khoảng 35% đề CCDV-F, vì D2 (33%) và D5 (17%) của CCDV-F gần như không có trong CCAR-F.

Cách học theo thứ tự đó:

- Khi học CCDV-F, đọc kỹ các bài trong mục 4.1 (8.1, 7.3, 6.3, 6.1, 3.1, 2.6, 1.3) vì chúng sẽ được dùng lại ở CCAR-F.
- Khi sang CCAR-F, với các chủ đề CHUNG chỉ cần đọc phần "góc riêng" của AR; dồn thời gian cho mục 4.2 (các phần chỉ CCAR-F có), nhất là D5 (escalation, truyền lỗi, hiệu chỉnh độ tin cậy, giữ nguồn) và D3 (skill frontmatter, plan mode, flag CI).

**Lưu ý thời điểm thi** (khác với thứ tự học): CCDV-F đổi nội dung từ **07/12/2026**, CCAR-F thì không. Tài liệu ở đây theo v1.0.
- Kịp thi CCDV-F trước 07/12 thì cứ thi theo thứ tự trên.
- Không kịp thì vẫn học phần nền CCDV-F trước, nhưng có thể **thi CCAR-F trước** (nội dung ổn định) trong lúc chờ có tài liệu theo guide CCDV-F mới.

---

## Ghi chú về số liệu

- Tỉ trọng CCDV-P trong bảng trên lấy theo trang tổng quan (theo Exam Guide v1.0): D1 17%, D2 20%, D3 12%, D4 10%, D5 12%, D6 8%, D7 11%, D8 10%. [exams.yaml](../../exams.yaml) đang ghi weight **tạm** theo bộ luyện ccdv-p-1 (15,7 / 21,4 / 8,6 / 10 / 12,9 / 10 / 12,9 / 8,6), nên sửa lại cho khớp.
- Theo [notes/exams/CCAR-F.md](../exams/CCAR-F.md), từ **07/12/2026** đề CCDV-F, CCAR-P (và CCAO-F) có nội dung cập nhật theo guide mới (phát hành 17/11/2026). Tài liệu crawl ở đây theo v1.0, nên nếu thi sau ngày đó cần đối chiếu guide mới. CCAR-F không đổi.
