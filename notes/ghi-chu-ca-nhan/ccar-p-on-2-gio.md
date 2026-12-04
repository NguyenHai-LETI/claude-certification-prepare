---
title: "CCAR-P · Ôn trong 2 giờ"
exams: [CCAR-P]
---

# CCAR-P · Ôn trong 2 giờ

Cả đề CCAR-P gói trong một trang. Mỗi mục có ba phần: **khái niệm**, **đề chọn gì**, và **đáp án sai hay gặp**. Nội dung theo Exam Guide **v1.0** và các bài trong [tai-lieu-nguon/ccar-p](../tai-lieu-nguon/ccar-p/on-nhanh.md).

> **Lưu ý thời điểm:** đề CCAR-P có nội dung cập nhật từ **07/12/2026** (guide mới phát hành 17/11/2026). Thi **trước** 07/12 thì trang này đúng phạm vi. Thi từ 07/12 trở đi thì phải đối chiếu guide mới, xem [CCAR-P.md](../exams/CCAR-P.md).

## Cách dùng 2 giờ

| Phút | Việc |
|---|---|
| 0–10 | Đọc **Đề thi**, **10 quy tắc chọn đáp án**, **Tên trong đề khác bản hiện nay** |
| 10–30 | **D1** Thiết kế giải pháp (17%) |
| 30–45 | **D2** Model, prompt, context (13%) |
| 45–70 | **D3** Tích hợp (19%), domain nặng nhất |
| 70–85 | **D4** Đánh giá và tối ưu (16%) |
| 85–97 | **D5** An toàn và tuân thủ (14%) |
| 97–110 | **D6** Bên liên quan và vòng đời (14%) |
| 110–117 | **D7** Claude Code cho đội (7%) |
| 117–120 | Đọc lại 10 quy tắc |

---

## Đề thi

| Mục | Chi tiết |
|---|---|
| Số câu | 63 câu, gồm câu một đáp án và câu nhiều đáp án (đề ghi rõ chọn mấy) |
| Thời gian | 120 phút |
| Cấu trúc | **Mỗi câu một tình huống riêng**, không chia theo kịch bản như CCAR-F |
| Điểm đậu | 720 trên thang 100–1.000 |
| Lệ phí | $175, chứng chỉ hiệu lực 12 tháng |

Đề hỏi ở vai **kiến trúc sư**: ít hỏi cú pháp, nhiều hỏi **lý do chọn** và **thứ tự làm**. Rất nhiều câu có dạng **"việc nào phải làm TRƯỚC KHI X"**.

## 10 quy tắc chọn đáp án

1. **Ràng buộc cứng xét trước.** SLA, bảo mật, pháp lý, vùng dữ liệu loại phương án trước khi cân chi phí hay chất lượng.
2. **Câu "trước khi X" → chọn bước chuẩn bị.** Loại mọi bước cần kết quả của X mới làm được: phân tích kết quả, dựng dashboard, chỉnh theo kết quả chạy thử, đào tạo, mở rộng.
3. **Bỏ khả năng không cần, đừng chỉ canh chừng nó.** Tool thừa thì bỏ hẳn. Log và bước xác nhận chỉ là bù trừ.
4. **Giải đủ mọi mục tiêu mà không hy sinh thứ phải giữ.** Giảm chi phí mà độ chính xác phải giữ → cache. Không cắt nội dung, không hạ model.
5. **Tìm thứ vừa thay đổi.** Lỗi xuất hiện ngay sau một thay đổi thì xem chỗ đó trước.
6. **Số đo thắng cảm nhận.** Đánh giá trên dữ liệu thật, đưa p50 và p95. Không chọn theo kinh nghiệm dự án cũ hay bảng xếp hạng.
7. **Chọn bộ đủ mảnh.** Đáp án sai thường **thiếu đúng một mảnh** (SLA thiếu khoảng thời gian, runbook thiếu cách quay lại).
8. **Loại đáp án cực đoan.** Tắt hết, dừng mọi việc, cấp quyền không giới hạn, cài lại hệ điều hành, đổi model mà không đánh giá.
9. **Người giữ quyết định ở chỗ rủi ro cao.** AI đăng nhận xét, người approve.
10. **Đáp án đúng về nội dung nhưng trao nhầm người, nhầm câu hỏi vẫn là sai.** Ví dụ biện pháp bảo mật tốt nhưng không nhắm đúng phát hiện mà đề nêu.

## Tên trong đề khác bản hiện nay

Đề soạn tháng 07/2026. Khi thi, **chọn theo cột "Trong đề"**.

| Trong đề | Bản hiện nay |
|---|---|
| HIPAA đúng = Enterprise + **BAA + ZDR + audit log** | HIPAA readiness = BAA + cấu hình HIPAA cho organization; ZDR là thoả thuận riêng. Đề chấm phương án **đầy đủ nhất** |
| FedRAMP như một yêu cầu Claude đáp ứng | Kiểm FedRAMP của **nhà cung cấp cloud** nơi chạy Claude |
| Giao thức agent-to-agent | Docs không định nghĩa giao thức riêng; thường là subagent hoặc Managed Agents |
| Claude Code chưa bật Tool Search nên nạp hết tool MCP | Tool search bật mặc định |

---

## D1 · Thiết kế giải pháp (17%)

### Từ bài toán đến giải pháp

Bắt đầu từ **vấn đề viết thành con số** (3.000 email mỗi ngày, xử lý mất 2 ngày), không bắt đầu từ "dùng model nào". Rồi chia việc:

| Loại việc | Giao cho |
|---|---|
| Cần hiểu ngôn ngữ: đọc, phân loại, tóm tắt, soạn trả lời | **Claude** |
| Cần chắc chắn tuyệt đối: tính tiền, so hạn mức, kiểm ngày, **tính thuế** | **Code** |
| Ràng buộc cứng: bảo mật, pháp lý, SLA | **Xét trước tiên**, vi phạm là loại |

- **Sai:** viết logic tính toán vào system prompt; coi cả trợ lý là một việc với một điểm số (không thử được từng việc, không biết lỗi ở đâu).
- Kết quả sai do phép tính → **chuyển phép tính sang code**. Không biết khâu nào sai → **tách thành chuỗi** để kiểm từng bước. Đừng viết prompt dài hơn.

### Kiến trúc đầu cuối: xếp thành phần vào lớp

```
Tiền xử lý   → OCR, CHE DỮ LIỆU CÁ NHÂN, kiểm quyền người gửi   (trước khi gọi model)
Tầng model   → Claude phân loại, trích trường, tóm tắt
Hậu xử lý    → kiểm schema, đối chiếu số tiền bằng code, lưu vào hệ thống chính
Vòng phản hồi→ bộ chấm kiểm kết quả, ca người sửa thành ca test
```

- **Bẫy:** kiểm schema và lưu vào hệ thống nghe như "một phần trích xuất" nhưng thuộc **hậu xử lý**. Che dữ liệu cá nhân phải làm **trước** khi gọi model.
- Hệ phục vụ hàng nghìn người cùng lúc → **kiểm quyền trước khi truy xuất** và **hàng đợi bất đồng bộ** đỡ lúc lưu lượng dồn. **Sai:** giữ nguyên dữ liệu định danh trong log.
- Tool có schema của Anthropic (bash, text_editor) vẫn do **ứng dụng của bạn chạy**. `pause_turn` không phải lỗi, bỏ qua nó là bỏ dở việc.

### Augmented LLM, workflow hay agent

1. **Một lần gọi có truy xuất và tool đã giải được?** → **Augmented LLM**. Luôn thử trước.
2. **Các bước biết trước, cố định, muốn chi phí dễ đoán?** → **Workflow** viết sẵn trong code.
3. **Việc rộng, nhiều hướng độc lập, vượt sức một context?** → **Nhiều agent song song**.
4. **Còn lại**, không đoán trước cần bước nào → **một agent**.

- Hỏi đáp có trích dẫn, ưu tiên độ trễ và chi phí → **augmented LLM với RAG**, hiển thị trích dẫn.
- **Sectioning** = các việc **khác nhau** chạy cùng lúc. **Voting** = **cùng một việc** chạy nhiều lần rồi so.
- Nhiều việc con **biết trước** → chaining hoặc parallelization, **không cần orchestrator-workers**. Orchestrator chỉ khi việc con tuỳ vào đầu vào.
- Luật tất định (độ dài, định dạng ngày, field bắt buộc) → **gate bằng code**, không cần vòng evaluator-optimizer.
- **Bẫy lý do:** "chọn workflow vì agent không gọi được tool" là **mẫu đúng, lý do sai**. "Agent luôn chính xác hơn workflow" là khẳng định tuyệt đối, sai.

### Hệ nhiều agent

- **Bắt đầu bằng một agent.** Chỉ tách khi context bị nhiễu, việc chạy song song được, hoặc cần chuyên môn hoá.
- **Chia theo ranh giới context** (mỗi agent một mảng thông tin), **không chia theo vai trò** (lập kế hoạch / làm / kiểm / duyệt) khi không có lý do về context.
- Lời giao việc ghi đủ: mục tiêu, định dạng kết quả, tool được dùng, ranh giới.
- **"Song song nhanh hơn và rẻ hơn" là sai cả hai vế.** Song song phủ rộng hơn, tốn token hơn, thường không xong sớm hơn. Agent chậm nhất quyết định tốc độ cả hệ, lỗi từng bước cộng dồn.
- **Bỏ trống danh sách tool của subagent = nó nhận mọi tool.** Subagent chỉ đọc thì liệt kê đúng tool đọc.
- Chuyển sang managed agent mà dữ liệu phải ở vùng mạng đã duyệt → câu hỏi quyết định là **managed agent xử lý dữ liệu có đáp ứng vùng mạng không**, không phải giá token hay mẫu kiến trúc.

### Chia nhỏ bài toán

1. Phần chắc chắn cho code, phần hiểu ngôn ngữ cho Claude.
2. Nối thành chuỗi, đặt **bước kiểm giữa các bước**.
3. Phần độc lập chạy song song.
4. Việc cần chất lượng cao: viết → tự kiểm → sửa.
5. **Vòng gọi tool dày đặc → chuyển sang code** (programmatic tool calling). **Batch không rút ngắn được vòng gọi tool**, vì các request trong lô chạy độc lập.

### Năm trụ cột giá trị

| Trụ cột | Nghĩa | Ví dụ |
|---|---|---|
| **Efficiency** | Từng việc nhanh hơn, cùng nguồn lực | Đối soát một hoá đơn 20 phút còn 3 phút |
| **Productivity** | **Tổng kết quả** nhiều hơn | Cùng đội, mỗi tháng xử lý gấp ba |
| **Transformation** | **Cách làm việc** đổi hình dạng | Đối soát cuối tháng → liên tục mỗi ngày |
| **Solution cost** | Tổng chi phí | Token, hạ tầng, người vận hành |
| **Performance SLA** | Cam kết hiệu năng | Ràng buộc cứng, xét trước chi phí |

- "Người làm nhanh hơn nhưng tổng kết quả không đổi" → **efficiency đạt, productivity chưa đạt**. Không phải transformation.
- Đừng xếp chi phí vượt dự toán vào SLA, hay độ trễ vượt cam kết vào solution cost.
- Lợi ích thực = giờ tiết kiệm **trừ đi** thời gian người kiểm lại.
- So hai kiến trúc có SLA → **loại phương án vi phạm SLA trước**, rồi mới so chi phí. **Sai:** chọn vì rẻ hơn; chọn vì chất lượng rồi "tối ưu sau"; kết hợp hai phương án không phân tích.
- **Batch** đổi độ trễ lấy giá rẻ, không dùng cho việc có người chờ. **Fast mode** đắt gấp đôi, không hợp lưu lượng lớn nhạy chi phí.

---

## D2 · Model, prompt, context (13%)

### Chọn model

| Model | Hợp với |
|---|---|
| **Haiku 5.5** | Khối lượng lớn, cần nhanh: phân loại, trích xuất, định tuyến, bộ lọc nội dung |
| **Sonnet 5.5** | Cân bằng tốc độ và trí tuệ, việc hằng ngày có người chờ |
| **Opus 5.5** | Điểm bắt đầu cho đa số việc, agent chạy dài |
| **Fable 5.1** | Khi Opus 5.5 ở effort cao vẫn chưa đạt |

**Thứ tự đúng:**
1. **Đặt mức cần đạt trước**: chất lượng tối thiểu, độ trễ, khối lượng.
2. **Thử trên mẫu dữ liệu thật** đại diện cho việc thật.
3. So bằng **chi phí trên mỗi việc xong**, không phải giá mỗi token.
4. **Chỉnh effort trước khi đổi model.**
5. Có thể chia tầng: model nhẹ cho lưu lượng thường, model nặng cho ca khó.

- **Câu "trước khi chạy thử model"** → đặt mức chất lượng, độ trễ, khối lượng **và** chọn model ứng viên. Chọn model nhẹ nhất đạt chuẩn, ký duyệt kế hoạch thì đến **sau**.
- **Sai:** "model mạnh nhất luôn đúng"; "chọn bản mới nhất"; "prompt chạy tốt trên model cũ thì chạy tốt trên model mới" (đổi model là phải đo lại).
- **Fast mode** không phải model nhỏ hơn: cùng model Opus 5.5, sinh chữ nhanh tới 2,5 lần, **giá gấp đôi**.
- Effort là **tín hiệu hành vi**, không phải giới hạn cứng (giới hạn cứng là `max_tokens`). Muốn câu trả lời ngắn → dặn độ dài trong prompt.

### System prompt và guardrail

| Nội dung | Đặt ở |
|---|---|
| Vai trò, luật, phạm vi | System prompt |
| Dữ liệu lần này | Lượt người dùng |
| **Nội dung không tin cậy** (web, email lạ) | **Chỉ ở kết quả tool** |

- Đặt tài liệu truy xuất vào system prompt **không an toàn hơn**: nó được coi như chỉ dẫn của nhà vận hành.
- **Hai chỉ dẫn mâu thuẫn** → **xoá hoặc viết lại** để prompt nhất quán. **Sai:** bảo model tự chọn; giữ cả hai; tăng temperature.
- **Câu hỏi dẫn dắt** ("tour A tốt hơn tour B phải không?") → yêu cầu **so sánh công bằng theo tiêu chí nêu rõ**.
- Luật bắt buộc chặn bằng **quyền và code**, không chỉ bằng câu chữ.

### Kỹ thuật prompt

- **Zero-shot**: điểm bắt đầu, nhất là phân loại vào tập nhãn đã mô tả trong prompt.
- **Few-shot**: thêm khi định dạng còn lệch. Ví dụ có **đúng tên trường** neo định dạng trích xuất. Kết quả còn lệch mà ví dụ đang giống nhau → cần ví dụ **khác nhau**, không phải thêm ví dụ cùng kiểu.
- **Chain-of-thought / thinking**: cho việc nhiều bước. **"Bật CoT cho mọi việc" là sai**, vì tốn token và chậm.
- Tài liệu dài ở đầu, câu hỏi ở cuối.

### Context và token

- Mọi thứ tính vào context: system prompt, lịch sử, định nghĩa tool, tài liệu truy xuất, kể cả phần đã cache.
- **Đếm token** trước khi gửi, đọc **`usage`** sau khi nhận.
- Chỉ đưa đoạn liên quan, bỏ field thừa. **Nhồi đầy context không làm tốt hơn.**
- Trên model mới, chỉ khi **riêng đầu vào** vượt giới hạn mới bị từ chối (không phải đầu vào + `max_tokens`).
- System prompt dài lặp lại + nhiều nội dung truy xuất → **prefix cache cho system prompt + cắt truy xuất xuống phần liên quan**.

### Prompt caching và Skills

- Cache chỉ trúng khi **phần đầu giống hệt** → xếp prompt **từ ổn định tới hay đổi**: system prompt → tài liệu tĩnh → (điểm cache) → câu hỏi.
- **Câu hỏi mẫu chính thức:** mọi request gửi cùng system prompt + tài liệu 8.000 token, cần giảm cả độ trễ lẫn chi phí → **xếp phần tĩnh lên đầu, bật prompt caching**. **Sai:** cắt còn 1.000 token; đổi sang model nhỏ nhất; chuyển tài liệu vào few-shot.
- Đổi `tool_choice` giữa hội thoại chỉ mất cache phần messages. **Sửa định nghĩa tool mới xoá toàn bộ cache.**
- Quy trình dùng y hệt ở nhiều luồng → **đóng gói thành một Skill có nhóm sở hữu**, các luồng cùng tham chiếu. **Sai:** chép vào system prompt từng luồng; để mỗi nhóm tự viết lại; đưa vào kho truy xuất.

---

## D3 · Tích hợp (19%)

### Tool thừa năng lực

- **Câu hỏi mẫu chính thức:** agent hỗ trợ có tool hoàn tiền và xoá tài khoản nhưng chỉ cần đọc ticket và soạn trả lời → **bỏ hẳn hai tool đó khỏi cấu hình**. **Sai:** thêm log kiểm toán; giữ tool nhưng thêm bước xác nhận; đổi model lớn hơn.
- Giới hạn bằng **cấu hình**, không bằng lời dặn "đừng dùng tool này".
- Agent từ 6 lên 34 tool, độ chính xác giảm → **tách agent theo miền quy trình** (ranh giới tự nhiên). **Sai:** thêm agent định tuyến phía trước (thêm một lần gọi model vào **mọi** request).
- Tool search giảm context nhưng **không sửa tool chồng chéo**. Caching làm rẻ hơn nhưng **không chiếm ít context hơn**. Tool thừa thì bỏ, tool trùng thì gộp.

### Xác thực và phân quyền

- Mỗi người một **token OAuth phạm vi hẹp**, không dùng chung API key.
- Ghi **người khởi tạo** (actor attribution) vào log mỗi lần gọi tool.
- **RBAC đặt ở tầng truy xuất**, trước khi dữ liệu tới bước dựng prompt hay model. **Sai:** dặn trong system prompt; lọc sau khi sinh câu trả lời; trông vào model tự từ chối.
- Credential không nằm trong prompt. **Mỗi token gắn với đúng một MCP server** (tham số `resource`), server phải từ chối token không cấp cho nó.
- **Bẫy "đúng nhưng lệch":** kiểm toán phát hiện dùng chung key + log thiếu người gọi → đáp án là **OAuth theo người + actor attribution**. Kiểm schema, kiểm quyền truy xuất, kho bí mật đều tốt nhưng không nhắm đúng hai phát hiện này.

### Độ chính xác và độ trễ

| Loại độ trễ | Quan trọng khi |
|---|---|
| **TTFT** (tới chữ đầu tiên) | Trợ lý giọng nói, chat |
| **Độ trễ tổng** | Bước giữa quy trình tự động |
| **Tốc độ sinh chữ** | Câu trả lời dài |

- Trợ lý chat cần nhanh hơn, chất lượng đã đạt → **giảm số đoạn truy xuất xuống mức dữ liệu cũ cho thấy là đủ + cache phần ổn định**. **Sai:** tắt caching; tăng độ sâu truy xuất; dùng model nặng nhất.
- **Streaming** chỉ làm thấy chữ sớm hơn, **không rút ngắn tổng thời gian**.

### Quan sát ở quy mô lớn

- Cần **trace dạng cây**, không chỉ log phẳng.
- **Hai lỗ hổng hay gặp:** không ghi **danh tính và phiên bản model** mỗi lượt; **mã liên kết (correlation ID) không được truyền** qua các lời gọi agent và tool.
- Nội dung prompt mặc định **không ghi**. Chọn **cờ ghi nội dung hẹp nhất** đủ dùng, chỉ bật khi kho lưu trữ đã được duyệt. Cờ ghi nguyên văn request/response chứa **toàn bộ lịch sử hội thoại**.

### RAG: chunk và chỉ mục

```
Kho tài liệu → chia chunk theo hình dạng tài liệu (mục, điều khoản, câu hỏi)
            → thêm CÂU NGỮ CẢNH RIÊNG cho từng chunk (contextual retrieval)
            → đánh chỉ mục: embedding (ý nghĩa) + BM25 (mã, từ hiếm)
            → tìm ở cả hai, rerank → Claude trả lời kèm trích dẫn
```

- Kho nhỏ, vừa context → **không cần RAG**, đưa cả vào prompt có cache.
- Ghép **một bản tóm tắt chung** vào mọi chunk lợi rất ít. Ngữ cảnh phải viết **riêng cho từng chunk**, và thêm vào **cả embedding lẫn BM25**.
- **Câu hỏi mẫu chính thức:** RAG trả lời tự tin mà sai **ngay sau một lần làm mới tài liệu**, model và độ trễ không đổi → xem **khâu truy xuất và đánh chỉ mục**. **Sai:** trọng số model tự đổi; temperature quá thấp; context bị thu nhỏ.

| Dữ liệu và câu hỏi | Cách truy xuất |
|---|---|
| Ý diễn đạt khác nhau, văn bản tự do | **Embedding** |
| **Mã định danh, từ hiếm** ("AO-2291") | **BM25 / hybrid** (embedding có thể trả về AO-2219) |
| Lọc, tổng hợp trên bảng | **SQL** |
| Trộn lẫn | **Hybrid + rerank** |
| Dữ liệu đổi liên tục | Agent tự tìm bằng tool |

**Sai:** "hybrid giống hệt embedding"; lấy mẫu ngẫu nhiên từ kho.

### Chọn cơ chế tích hợp

1. **Một lời gọi đơn giản tới API có sẵn** → **gọi thẳng** với credential đúng phạm vi. **Sai:** giao thức phiên dài có trạng thái; streaming tự chế; chèn thêm một agent.
2. **Dùng lại ở nhiều client AI** → **MCP server**.
3. **Cần phán đoán của một bên chuyên trách** → giao cho agent khác.
4. **Kiến thức thủ tục, không cần gọi hệ thống sống** → **Skill**. Skill tự tạo **không tự đồng bộ** giữa claude.ai, API và Claude Code, phải đưa lên từng nơi.

- **MCP connector** của Messages API **chỉ nối server từ xa qua HTTPS**, không nối stdio trên máy ai đó, và chỉ hỗ trợ gọi tool. Cần resources hay prompts → MCP client đầy đủ phía ứng dụng.

### Nạp dần hay nạp hết

- Ít tool, tool nào cũng dùng → nạp hết + cache.
- **Hàng chục tool, mỗi lần dùng vài cái** (60 tool) → **nạp dần bằng tool search** (`defer_loading`). **Sai:** gọi model tóm tắt 60 định nghĩa; tăng context; cố định 5 tool.
- `defer_loading` quyết định cái gì **vào context**, không quyết định cái gì **gửi lên**. Vẫn gửi đủ mọi định nghĩa trong `tools`.
- Caching giải quyết **chi phí**. Nạp dần giải quyết **chỗ chiếm và độ phân tán**.

---

## D4 · Đánh giá và tối ưu (16%)

### Chỉ số: mỗi ràng buộc một chỉ số đo thẳng nó

| Cần đo | Chỉ số |
|---|---|
| Phân loại nhãn cố định | Khớp chính xác, F1 |
| Tóm tắt so bản mẫu | ROUGE-L |
| Giọng văn, đồng cảm | LLM chấm theo rubric |
| Độ trễ | Nói rõ đồng hồ nào (TTFT hay tổng) và phân vị nào (**p50**, **p95**) |
| Chi phí | **Chi phí mỗi việc xong so với trần** |
| An toàn, quyền truy cập | Tỉ lệ, đo trên **bộ red-team** |

- Ràng buộc "chi phí dưới trần" + "không để vai trò sai thấy dữ liệu bệnh nhân" → **chi phí mỗi truy vấn so với trần** + **tỉ lệ RBAC đúng trên bộ red-team**. BLEU, thông lượng, p95 hợp lý nhưng không đo đúng hai ràng buộc.
- **Độ tương đồng cosine** giữa các câu trả lời chỉ cho biết chúng **giống nhau**, không cho biết **đúng**.
- **Tỉ lệ chấp nhận cao (89%) không chứng minh gợi ý đúng.** Tiêu chí trợ lý bỏ sót là khoảng trống phạm vi.

### Bộ dữ liệu đánh giá

- **Trước khi chạy bộ đánh giá** → định nghĩa **chỉ số và lát cắt** (ca đại diện, ca biên, ca tấn công) **+ gắn nhãn dữ liệu khớp lát cắt**. Chấm, dashboard, chỉnh rubric đến **sau**.

| Chấm bằng | Khi nào |
|---|---|
| Code | Kiểm được bằng luật: nhanh, đáng tin nhất |
| LLM có rubric | Cần sắc thái; kiểm độ tin cậy của bộ chấm trước |
| Người | Hiệu chỉnh bộ chấm LLM |

- Sửa prompt mà ca từng đạt nay hỏng → **kiểm thử hồi quy**. Dữ liệu nhạy cảm cần an toàn khi bị tấn công + đúng khi qua nhiều thành phần → **kiểm thử tấn công + kiểm thử tích hợp**.
- Bộ test chỉ phủ một khu vực, một dải thâm niên → **mở rộng** cho khớp phạm vi phục vụ rồi chấm lại.
- Chạy lặp nhiều lần vì kết quả model dao động.

### A/B test

- **Trước khi chạy** → **giả thuyết + chỉ số chính** và **hiệu ứng tối thiểu + cỡ mẫu**.
- Mỗi lần đổi **một biến**. So **offline trước**, rồi mới thử người dùng thật. Đọc theo **từng nhóm**, không chỉ con số tổng. Chỉ số chính đo **kết quả thật**, không đo phản ứng bề mặt.

### Chẩn đoán sự cố

**Câu hỏi đầu tiên: cái gì vừa thay đổi?** Tầng nào không đổi thì tạm loại.

| Triệu chứng | Chọn |
|---|---|
| Nói ngược tài liệu dù truy xuất không đổi | **Thử trên phiên bản model trước** + **xem lại chỉ dẫn grounding** trong system prompt |
| Sau khi nâng model, có khẳng định không có nguồn | **Chỉ dùng nội dung có nguồn, bắt buộc trích dẫn, thêm bước kiểm** |
| JSON hỏng sau đợt bảo trì | **So prompt và schema với bản tốt gần nhất** + **chạy lại yêu cầu cũ, xem đầu ra thô trước khi parse** |
| Có dấu hiệu bịa trong tóm tắt | **Lấy mẫu để ước lượng tần suất** + **xem pipeline có kiểm soát gắn trích dẫn với nguồn không** |

**Sai:** tăng context; đổi embedding; hạ temperature; xoá cache; đổi model "để loại trừ nhà cung cấp"; tăng `max_tokens`; tắt trợ lý ngay khi chưa chẩn đoán; coi là cá biệt.

### Tối ưu chi phí và độ trễ

1. Chưa đo chi phí mỗi việc xong và tỉ lệ đọc cache → **đo trước**.
2. Phần lặp lại chưa cache, có việc không ai chờ → **caching + batch**.
3. Vẫn vượt → **hạ effort**, rồi mới đổi model rẻ hơn, đo lại chất lượng.

- Vượt chi phí 38%, độ chính xác phải giữ → **cache phần mở đầu tĩnh + cache đoạn truy xuất dùng lại nhiều lần trong ngày**. **Sai:** truy xuất ít hơn; cắt phần mở đầu; model nhỏ hơn.
- Giảm cả chi phí lẫn p95 → **prompt caching + định tuyến câu đơn giản sang model nhỏ**, giữ model đầy đủ cho ca khó.

### Giám sát khi chạy thật

- **Trước khi gắn đo** → **chỉ số và lát cắt** (lưu lượng thường và tấn công) + **SLO và error budget**. Dashboard, ngưỡng cảnh báo, tài liệu trực đến **sau**.
- Rủi ro chất lượng an toàn trôi sau khi nâng model → **bộ test tấn công cố định, chấm theo từng phiên bản**. **Sai:** xoay vòng bộ test; bỏ đánh giá chờ khiếu nại.
- Telemetry Claude Code: bật `CLAUDE_CODE_ENABLE_TELEMETRY` mà **không chọn exporter** thì không có gì tới collector. Bật `OTEL_LOG_USER_PROMPTS` thì câu trả lời cũng bị ghi, trừ khi `OTEL_LOG_ASSISTANT_RESPONSES=0`.

---

## D5 · An toàn và tuân thủ (14%)

### Guardrail nhiều lớp

```
Đầu vào → [lớp 1: sàng lọc đầu vào, phát hiện lời vượt quyền]
       → Claude + system prompt coi nội dung người dùng là DỮ LIỆU
       → [lớp 2: danh sách tool theo vai trò, áp TRƯỚC khi tool chạy]
       → Tool và dữ liệu
       → [lớp 3: kiểm đầu ra, chặn nội dung cấm]
       → Câu trả lời
```

- Người dùng **tự xưng quản trị** bảo model vượt giới hạn → **phòng thủ nhiều lớp** + đánh giá tấn công liên tục. **Sai:** tin model tự nhận ra; bỏ hết giới hạn; cấp quyền theo lời tự xưng; ghi log xem sau.
- **Không được đưa khuyến nghị đầu tư** → **bộ phân loại ở đầu ra** + **phạm vi cấm rõ trong system prompt** kèm câu từ chối cố định. **Sai:** tăng temperature; giới hạn độ dài phiên; log vào SIEM.
- Guardrail vững = **tool theo vai trò áp trước khi chạy** + **bộ test tấn công có theo dõi hồi quy**. **Sai:** "câu mật khẩu" nới guardrail; hạ temperature toàn cục; system prompt "cứng" liệt kê mọi điều cấm.

### Kiểu hỏng riêng của LLM

- **Bịa**: nghe hợp lý, không tài liệu nào hỗ trợ.
- **Từ chối nhầm**: câu hỏi hợp lệ nhưng bề ngoài giống mẫu không an toàn.
- **Prompt injection**: làm theo lệnh nằm trong nội dung đọc được.
- **Trôi** trong hội thoại dài.
- **Không phải kiểu hỏng riêng của LLM:** TLS hết hạn, database timeout, load balancer trỏ sai.
- Câu trả lời **càng cụ thể, càng tự tin** (số liệu, số điều) **càng cần kiểm**.
- **Trước khi đánh giá mối đe doạ** → **xác định tài sản và mức nhạy cảm** + **liệt kê kẻ tấn công và đường tấn công**. Biện pháp và chấp nhận rủi ro đến **sau**.

### Người duyệt trong vòng lặp

- Đặt người ở điểm **ảnh hưởng lớn** hoặc **khó đảo ngược**.
- **Trước khi chạy thử** → **điểm cần người theo ảnh hưởng và khả năng đảo ngược** + **chiến lược lấy mẫu và tiêu chí chuyển**. Đào tạo, tài liệu, SLA đến sau.
- Giao việc theo **loại rủi ro, không chỉ theo giá trị giao dịch** (đề xuất "hoàn tiền dưới 50 USD không cần duyệt" là sai nguyên tắc).
- Rủi ro cao duyệt hết, phần còn lại lấy mẫu tỉ lệ nhỏ. **Sai:** không lấy mẫu, chờ khiếu nại; **lấy mẫu ngược** (chỉ duyệt kết quả tự tin); duyệt hết mọi thứ.
- Tiêu chí chuyển phải **kiểm được**, không mơ hồ kiểu "khi thấy cần".

### Tuân thủ quy định

- **Trước khi đối chiếu** → **quy định nào áp dụng** (loại dữ liệu, khu vực, đối tượng) + **kiểm kê công cụ tuân thủ của nhà cung cấp, cái nào đã bật**.

| Quy định | Nhớ |
|---|---|
| **HIPAA** | Đề chấm: Enterprise + **BAA đã ký + ZDR + audit log**. Thiết kế: **RBAC cho PHI** + **không gửi dữ liệu bệnh nhân khi chưa có BAA** |
| **ZDR** | Không lưu prompt/response; **không chặn tính năng**, chỉ không áp cho tính năng ngoài danh sách |
| **GDPR** | **Đủ bốn**: DPA đã ký, cấu hình lưu giữ, che dữ liệu không cần, quy trình quyền chủ thể dữ liệu |
| **FedRAMP** | Kiểm chứng nhận của **nhà cung cấp cloud** |

- **Kiểm quyền người yêu cầu và audit trail luôn là việc của ứng dụng**, kể cả khi Skill đã được tuân thủ duyệt (Skill lo văn phong, câu miễn trừ, từ cấm).
- **Sai:** Claude Free; tắt audit log "để không lưu PHI"; tài khoản cá nhân; dán toàn bộ dữ liệu cá nhân vào prompt.

### Đạo đức AI

- Thiên lệch đến từ model, prompt, tài liệu, cách đánh giá → phải **đo**: chênh lệch kết quả giữa nhóm, **chênh lệch tỉ lệ sai**, kết quả có đổi khi đổi cách diễn đạt.
- "Model không huấn luyện trên dữ liệu công ty nên không cần đánh giá thiên lệch" là **sai**: model mang thiên lệch từ pretraining → **đánh giá chênh lệch giữa nhóm được bảo vệ trước khi triển khai**.
- **Tỉ lệ duyệt bằng nhau không đủ** kết luận công bằng (chưa xét tỉ lệ sai). **Khớp chuyên viên 94%** không loại được thiên lệch do chính chuyên viên.
- **Minh bạch**: công bố có dùng AI cho người dùng cuối **+ đường liên hệ người thật**. **Sai:** nói sai vai trò AI; từ chối trả lời "có dùng AI không"; chỉ công bố nội bộ.

---

## D6 · Bên liên quan và vòng đời (14%)

### Vòng đời

```
Khảo sát (tiêu chí thành công + ngưỡng thất bại)
  → Thiết kế (kiến trúc + ADR)
  → Bàn giao (gói tài liệu + bộ đánh giá)
  → Giám sát (số đo chạy thật)
  → Cải tiến (sửa tại chỗ, hoặc quay lại thiết kế)
```

- **Quay lại thiết kế** chỉ khi phải **đổi trách nhiệm thành phần hoặc hợp đồng cốt lõi**. Sửa chữ trên giao diện, chỉnh ngưỡng báo động, làm rõ runbook → trong vòng cải tiến.
- Liền mạch qua vòng đời → **mang bộ đánh giá đi tiếp** + **ghi bài học cuối mỗi giai đoạn**. **Sai:** khoá quyết định ban đầu; lưu trữ mọi thứ.
- Giai đoạn cải tiến → **xem số đo, kết quả chấm mẫu, phản hồi → chọn thay đổi tác động lớn nhất**. **Sai:** dựng lại kiến trúc mỗi vòng; ngừng đo sau production.
- Model sắp ngừng → chạy bộ đánh giá với model thay thế, chuyển **trước** ngày ngừng.

### Khảo sát yêu cầu

- Yêu cầu mơ hồ → **dẫn một buổi khảo sát có cấu trúc** để xác định quyết định đang hỏng và chỉ số mục tiêu. **Sai:** bảo nhà tài trợ viết lại yêu cầu; làm ngay trợ lý chung chung; tự đề xuất phạm vi theo giả định.
- Giai đoạn khảo sát → **workshop làm rõ ràng buộc** (độ trễ, độ chính xác, tuân thủ) + **tiêu chí thành công kèm ngưỡng thất bại** làm điều kiện lên production. **Sai:** chọn model theo dự án cũ; prototype thay cho yêu cầu viết ra; để ràng buộc tới giai đoạn thiết kế.
- **Phi chức năng** = làm **tốt đến đâu** ("p95 dưới 800 ms"). Trích trường, phân loại ticket = **chức năng**.

### Trình bày quyết định

- **Mở bằng quyết định, kết quả kinh doanh, đánh đổi đã chấp nhận**, rồi mới lý do kỹ thuật. Với hội đồng chỉ đạo (CFO, pháp chế, CIO): quyết định trước, rồi **trả lời trực tiếp mối quan tâm của từng người**.

| Người nghe | Cần thấy |
|---|---|
| Người tài trợ, ban điều hành | Quyết định, kết quả kinh doanh, đánh đổi |
| Tài chính | Chi phí mỗi việc xong, trần chi tiêu |
| **Bảo mật, tuân thủ** | **Threat model, control mappings, tiêu chí chấp nhận rủi ro còn lại, audit traceability** |
| Đội kỹ thuật | Lý do kỹ thuật, phương án thay thế, giao diện, thứ tự triển khai |
| Quản lý sản phẩm | Lịch giao tính năng, phạm vi |

- **Bẫy "trao nhầm người":** đáp án sai thường là nội dung đúng nhưng dành cho người nghe khác.
- Truyền đạt quyết định tốt → **ghi phương án đã cân nhắc kèm tiêu chí** + **người phụ trách và nhịp xem lại**. **Sai:** bỏ phương án bị loại cho gọn; bắt lãnh đạo dự hội đồng; mẫu thống nhất cho đẹp.

### SLA và kỳ vọng

- **SLA có ý nghĩa = đủ bốn phần: chỉ số, ngưỡng, khoảng thời gian tính, việc khi vi phạm.** Ví dụ "p95 dưới 800 ms trong cửa sổ 28 ngày; vi phạm thì giảm phí".
- **Bẫy dễ nhầm nhất:** đáp án **có chỉ số và ngưỡng nhưng thiếu khoảng thời gian và việc khi vi phạm**.
- SLA bạn hứa không mạnh hơn cam kết nhận từ API (trừ khi có đường lùi). **Rate limit là mức tối đa, không phải bảo đảm.**
- Các bên lo độ trễ → **đưa số p50, p95 thật so với ngưỡng** + **cùng họ sửa SLA nếu không khả thi**. **Sai:** dừng mọi việc để tối ưu; đổ cho giới hạn LLM; đổi hãng khác không đánh giá.
- **Yêu cầu phát sinh lớn** → ghi nhận, **nói rõ tác động lên phạm vi và tiến độ**, **đưa lựa chọn** (hoãn, bớt việc khác, giãn tiến độ) để họ quyết.
- Buổi phản hồi → chương trình tập trung, **gửi tài liệu trước**, ghi quyết định, chốt người phụ trách và hạn. Thống nhất kỳ vọng → nhịp xem lại định kỳ + giải quyết bất đồng công khai.

### Tài liệu và bàn giao

- **Trước khi viết** → **xác định người đọc và câu hỏi họ cần trả lời** + **lập khung các phần**. Dịch, thẩm định, quản lý phiên bản đến sau.
- **ADR**: bối cảnh, phương án đã cân nhắc, quyết định, hệ quả, **ngày và tác giả**. Hợp nhất cho kiểm toán và người mới.
- **Runbook đủ bốn phần:** báo động kèm bước kiểm tra, đường chuyển lên, **cách quay lại**, đường dẫn dashboard và log.
- **Gói bàn giao:** tổng quan kiến trúc, ADR, **hợp đồng thành phần**, bộ đánh giá kèm mẫu tham chiếu, runbook, hướng dẫn ca trực, giới hạn đã biết.
- **Tài liệu đủ để làm không cần kiến trúc sư:** có hợp đồng tích hợp, schema cấu hình, hình dạng đầu vào/ra, nhật ký quyết định có lý do và phương án bị loại.
- **Sai dễ nhầm:** ghi số điện thoại kiến trúc sư để hỏi khi cần; liệt kê mọi model đã thử mà không nói chọn cái nào, vì sao; chỉ có slide; chỉ có mã nguồn.

---

## D7 · Claude Code cho đội (7%)

### Năm nơi đặt cấu hình

| Thứ hạng | Nơi đặt | Dùng cho |
|---|---|---|
| 1 (cao nhất) | **Managed settings** | Tổ chức áp xuống, **không ai tắt được** |
| 2 | Tham số dòng lệnh | Chỉ lần chạy này |
| 3 | `.claude/settings.local.json` | Riêng một người trong một repo |
| 4 | `.claude/settings.json` + `.mcp.json` | **Chung cả nhóm**, commit |
| 5 | `~/.claude/settings.json` | Sở thích cá nhân mọi repo (theme, ngôn ngữ) |

- `allow` / `ask` / `deny`: mảng các nơi **gộp lại**, **deny luôn thắng**.
- **Cờ bảo mật không ai được tắt** → **managed**. **Sai:** user scope, project scope, biến môi trường CI (đều có đường vòng).
- MCP server chung → **project scope** (`.mcp.json`). **Sai:** luật bảo mật ở local; MCP chung ở user; theme ở project; chính sách công ty ở user.
- Luật Bash cho mọi lệnh → **thay bằng mẫu lệnh hẹp + deny rõ cho thao tác nhạy cảm** (đọc `.env`, `git push --force`).
- **Trước khi chạy thử với nhóm nhỏ** → **cấu hình nền ở project scope** + **ranh giới managed và project**.
- `CLAUDE.md` là hướng dẫn, không ép buộc. Bắt buộc → luật quyền hoặc hook.

### Đưa AI vào quy trình lập trình

- **Trước khi chạy thử** → **bước nào AI làm, bước nào người giữ quyền** + **cấu hình MCP, luật quyền, subagent ở project scope**.
- Phiên tốt: **khám phá → lập kế hoạch → làm → kiểm**, cho Claude cách tự kiểm (test, build).
- Đóng gói việc lặp lại: quy ước → `CLAUDE.md`; quy trình → skill; **việc chuyên biệt lặp lại** (review schema DB, cần prompt tập trung, quyền hẹp, model riêng) → **subagent**; việc luôn phải xảy ra → hook.
- **CI: Claude đăng nhận xét có cấu trúc, người vẫn approve** theo luật bảo vệ nhánh. **Sai:** Claude tự merge; tắt bảo vệ nhánh; bỏ review cho PR AI dưới 50 dòng (số dòng không đo được rủi ro).
- Claude Code trong trình soạn code **giảm chuyển ngữ cảnh**; bot chat dùng chung **thêm ma sát**.
- Chạm database production → **chỉ đọc** mặc định, ba lớp kiểm soát cùng lúc. **Sai:** tài khoản toàn quyền; tắt log.

### Gỡ lỗi Claude Code

- Bắt đầu bằng **"cái gì đã được nạp"**: `/context`, `/permissions`, `/hooks`, `/mcp`, `/status`.
- Bị từ chối quyền ngoài dự kiến → **xem luật ở mọi scope** để tìm luật đang từ chối. **Sai:** thử lại nhiều lần; tắt hệ thống quyền; cấp Bash không giới hạn.
- MCP server có ba trạng thái hỏng: **chờ duyệt**, **không khởi động được**, **kết nối mà 0 tool**.
- MCP server mới không hiện → **kiểm đã đăng ký chưa bằng lệnh liệt kê, rồi kết nối lại phiên**.
- Hỏng lần đầu, các lần sau chạy, có hộp thoại xin quyền hệ điều hành → **nhận ra là do cấp quyền lần đầu, ghi vào hướng dẫn người mới**.
- 60+ tool MCP, subagent chiếm 50.000 token → **bật Tool Search**.
- Bộ công cụ chẩn đoán → **ca tái hiện tối giản, mỗi lần đổi một yếu tố** + **xem trạng thái MCP server**. `--safe-mode` để khoanh vùng.
- **Sai chung:** cài lại hệ điều hành; tắt mọi MCP server; tăng temperature; quay về bản cũ ngay; báo hỗ trợ trước khi tự tái hiện.
