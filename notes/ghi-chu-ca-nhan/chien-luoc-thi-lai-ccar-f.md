# Chiến lược thi lại CCAR-F

Kết quả lần 1 (29/11/2026): **621 / 720, chưa đạt**. Thiếu khoảng 100 điểm, tức khoảng 8–10 câu trên 60.

Tình hình lúc thi: đã đậu CCDV-F, nhưng chỉ ôn CCAR-F khoảng 1 giờ bằng [on-nhanh.md](../tai-lieu-nguon/ccar-f/on-nhanh.md) và chưa đọc bài chi tiết nào.

---

## 1. Chẩn đoán từ bảng điểm

Bảng điểm cho tỉ lệ đúng theo từng mục tiêu thi (test objective). Danh sách dưới đây chép từ ảnh chụp màn hình, nên có thể thiếu một vài mục nằm giữa các ảnh. Mỗi mục chỉ có 1–4 câu, nên một câu sai kéo tỉ lệ xuống rất nhiều.

### 0%: mất trắng, học trước tiên

| Mục tiêu | Domain | Bài |
|---|---|---|
| Tầng điều phối bảo đảm **mọi session kết thúc bằng giải quyết xong hoặc chuyển người**, dù vòng lặp dừng vì lý do gì | D1 | [1.1](../tai-lieu-nguon/ccar-f/1-1-vong-lap-agent.md) |
| **Tinh chỉnh lặp**: ví dụ vào ra cụ thể, phản hồi nhắm đúng lỗi, gom các lỗi vào một tin nhắn | D3 | [3.5](../tai-lieu-nguon/ccar-f/3-5-tinh-chinh-lap-lai.md) |
| **Tiêu chí chuyển cho người**: khi nào đáp ứng ngay yêu cầu gặp nhân viên, khi nào agent tự giải quyết | D5 | [5.2](../tai-lieu-nguon/ccar-f/5-2-chuyen-cho-nguoi-va-mo-ho.md) |
| **Đồng bộ hay Batch API**, theo độ trễ, việc có chặn quy trình hay không, và khung thời gian chấp nhận được | D4 | [4.5](../tai-lieu-nguon/ccar-f/4-5-xu-ly-theo-lo.md) |
| **Vòng phản hồi**: ghi metadata có cấu trúc về lỗi của model để cải thiện prompt, schema, few-shot | D4 | [4.4](../tai-lieu-nguon/ccar-f/4-4-kiem-tra-va-thu-lai.md) |

### 33–50%: yếu

| Mục tiêu | % | Bài |
|---|---|---|
| Schema trích xuất: field tuỳ chọn, nullable, enum hợp lý để **không bịa** | 33% | [4.3](../tai-lieu-nguon/ccar-f/4-3-output-co-cau-truc.md) |
| Vòng lặp agent dùng `stop_reason` để quyết lặp tiếp hay dừng | 50% | [1.1](../tai-lieu-nguon/ccar-f/1-1-vong-lap-agent.md) |
| Khám phá codebase có hệ thống bằng Grep, Glob, Read | 50% | [2.5](../tai-lieu-nguon/ccar-f/2-5-tool-co-san-claude-code.md), [5.4](../tai-lieu-nguon/ccar-f/5-4-kham-pha-codebase-lon.md) |
| Quản lý context qua nhiều session: subagent, file ghi chú (scratchpad), đọc file có chọn lọc | 50% | [5.4](../tai-lieu-nguon/ccar-f/5-4-kham-pha-codebase-lon.md) |
| API không giữ trạng thái: vì sao phải gửi lại lịch sử, giữ trạng thái qua nhiều lượt thế nào | 50% | [5.1](../tai-lieu-nguon/ccar-f/5-1-quan-ly-context.md) |
| Gắn MCP server: scope, biến môi trường `${VAR}`, kiểm tool đã được nhận | 50% | [2.4](../tai-lieu-nguon/ccar-f/2-4-tich-hop-mcp-server.md) |

### 67–75%: khá, cần vá

| Mục tiêu | % | Bài |
|---|---|---|
| Resume session: chỉ phân tích lại file đã đổi, chèn context | 67% | [1.7](../tai-lieu-nguon/ccar-f/1-7-session-tiep-tuc-va-fork.md) |
| Plan mode hay làm ngay | 67% | [3.4](../tai-lieu-nguon/ccar-f/3-4-plan-mode-hay-lam-ngay.md) |
| Chọn kết quả đưa người duyệt theo điểm tin cậy, đặc điểm tài liệu, field mơ hồ, **không lấy mẫu ngẫu nhiên** | 67% | [5.5](../tai-lieu-nguon/ccar-f/5-5-nguoi-duyet-va-do-tin-cay.md) |
| Chia việc động (adaptive decomposition) | 75% | [1.6](../tai-lieu-nguon/ccar-f/1-6-chia-nho-nhiem-vu.md) |
| Trích xuất chính xác: field tuỳ chọn, chuẩn hoá định dạng, few-shot | 75% | [4.2](../tai-lieu-nguon/ccar-f/4-2-few-shot.md), [4.3](../tai-lieu-nguon/ccar-f/4-3-output-co-cau-truc.md) |
| Lỗi tool MCP có cấu trúc | 75% | [2.2](../tai-lieu-nguon/ccar-f/2-2-loi-co-cau-truc-mcp.md) |

### 100%: giữ nguyên, chỉ lướt lại

Bàn giao có cấu trúc, hook Pre/PostToolUse, slash command, settings và hook khác `CLAUDE.md`, chọn cơ chế cấu hình, hook formatter, scope MCP và settings, `@` reference, structured output bằng tool, `tool_choice`, mô tả tool.

### Nhận xét

1. **Mảng mạnh là D3 cấu hình và D2 thiết kế tool.** Đây là phần trùng với CCDV-F.
2. **Mảng mất điểm là D5 và nửa sau D4**: chuyển cho người, Batch, vòng phản hồi, schema nullable, context dài. Đây đúng là các bài **chỉ CCAR-F có**, và lần trước chưa đọc bài chi tiết nào.
3. **Hai mục 0% dù kiến thức đã biết** (Batch, chuyển cho người): đề CCAR-F hỏi bằng **tình huống có chi tiết bẫy**, như con số SLA, hay câu khách nói. Đọc tóm tắt thì không đủ, phải đọc các khối **"Bẫy đề"** và **"Trong đề chọn gì"** trong bài chi tiết.

---

## 2. Lịch ôn (khoảng 8–9 giờ, chia 4 buổi)

Cách đọc mỗi bài: **đọc ví dụ đầu bài → đọc kỹ mọi khối "Bẫy đề" và "Trong đề chọn gì" → ghi lại đáp án SAI hay gặp**. Phần lý thuyết đã biết thì lướt.

| Buổi | Nội dung | Thời gian |
|---|---|---|
| **1** | Các mục 0%: bài 5.2, 4.5, 3.5, 4.4, và phần cuối bài 1.1 (tầng điều phối) | ~1,5 giờ |
| **2** | Các mục 33–50%: bài 4.3, 1.1 (phần `stop_reason`), 5.1, 5.4, 2.5, 2.4 | ~2,5 giờ |
| **3** | Các mục 67–75%: bài 1.7, 3.4, 5.5, 1.6, 4.2, 2.2 | ~2 giờ |
| **4** | Luyện đề **theo kịch bản** (mục 4), rồi đọc lại phần 3 của file này cùng mọi bảng "Trong đề chọn gì" trong on-nhanh.md | ~2 giờ |

Đăng ký thi lại khi luyện đề đạt **ổn định từ 80% trở lên**. Nội dung CCAR-F **không đổi** sau 07/12/2026, nên không bị ép thời hạn.

---

## 3. Bảng chọn nhanh cho các mục yếu

### 3.1 Tầng điều phối bảo đảm kết thúc đúng (0%), bài 1.1

- Yêu cầu: mọi cuộc chat phải kết thúc bằng **giải quyết xong** hoặc **chuyển người**, dù vòng lặp dừng vì lý do gì.
- **Chọn:** **code ở tầng điều phối kiểm tra kết quả sau khi vòng lặp dừng**. Chưa xong thì chuyển người.
- **Sai:** thêm chỉ dẫn vào system prompt; hook đếm số lần gọi tool; tách thành hai agent nối tiếp.

### 3.2 Tinh chỉnh lặp (0%), bài 3.5

| Tình huống | Chọn |
|---|---|
| Mô tả bằng lời mà Claude hiểu mỗi lần một kiểu | **2–3 ví dụ đầu vào và đầu ra cụ thể** |
| Hành vi và edge case đã rõ | **Viết test trước (TDD)**, đưa test đang fail cho Claude sửa |
| Một edge case cụ thể sai, ví dụ giá trị null | **Đưa một test case**: đầu vào mẫu và đầu ra mong đợi |
| Lĩnh vực chưa quen | **Interview pattern**: để Claude hỏi bạn trước khi làm |
| Nhiều lỗi **ảnh hưởng qua lại** | **Gom vào một tin nhắn chi tiết**, có thông số cụ thể cho từng lỗi |
| Nhiều lỗi **độc lập** | Sửa **lần lượt** từng lỗi |
| Hai chiến lược khi đưa Claude vào sinh test | Ghi chuẩn test và fixture vào `CLAUDE.md`, rồi đưa **output lỗi cụ thể** của test |

**Sai:** "make it better"; hook `PreToolUse` chặn lưu khi test fail (hook chạy **trước** khi lưu nên chưa kiểm được); dựa vào chỉ số coverage; lệnh `/test` (không có lệnh này).

### 3.3 Chuyển cho người (0%), bài 5.2

1. **Khách nói rõ muốn gặp người thì chuyển NGAY**, kèm lịch sử chat:
   - Không tra đơn trước, không hỏi thêm câu nào, không đề nghị tự giải quyết trước.
   - Áp dụng **cả khi việc khách cần rất đơn giản**.
   - Câu "I just want someone who can actually help me" hay "a real person, not a bot" **đều là đòi gặp người**.
2. **Khách chỉ bực, chưa đòi gặp người**, và việc nằm trong khả năng agent: ghi nhận sự bực bội, đề nghị làm luôn. Khách **nhắc lại** muốn gặp người thì mới chuyển.
3. **Tín hiệu chuyển hợp lệ:**
   - Khách đòi gặp người.
   - **Khoảng trống chính sách**: chưa quy tắc nào phủ tới, hoặc cần ngoại lệ.
   - Agent **không tiến triển** được.
4. **Không chuyển** khi việc có nhiều bước mà bước nào cũng có trong chính sách và có tool. Số bước tự nó không phải lý do.
5. **Tool lỗi giữa chừng** (ví dụ `process_refund` timeout): làm hết phần làm được, nói rõ hệ thống đang lỗi, rồi đề nghị chuyển người hoặc thử lại sau.
   - Đừng chuyển ngay (bỏ phí phần đã xong).
   - Đừng hứa "tiền sẽ về".
   - Đừng để khách chờ trong lúc backoff.
6. **Anti-pattern:**
   - Chuyển theo cảm xúc tiêu cực.
   - Chuyển theo điểm tự tin Claude tự báo (ví dụ dưới 0,6).
   - Chuyển sau N lần gọi tool hay N lượt chat.
   - Rules engine hay classifier riêng.
7. **Tỉ lệ giải quyết ngay lần đầu thấp:** thêm **tiêu chí chuyển rõ ràng vào system prompt**, kèm few-shot cho cả hai phía (nên chuyển và không nên chuyển).
8. **Nhiều khách trùng khớp:** hỏi thêm thông tin nhận dạng. Không tự chọn, không dừng, không chuyển người.
9. **Yêu cầu mơ hồ:** nêu giả định, gợi ý luôn kèm lời mời sửa. **Chỉ hỏi trước** những thao tác khó đảo ngược.

### 3.4 Đồng bộ hay Batch (0%), bài 4.5

- **Có người hoặc quy trình đang chờ** (review **chặn merge**, chatbot, cảnh báo trong 30 phút) → **đồng bộ**.
- **Không ai chờ** (chạy đêm, báo cáo lưu trữ, tóm tắt commit "sáng mai cần") → **Batch**: rẻ 50%, có thể tới 24 giờ.
- **Hai loại việc chung một schema** → **tách**: loại khẩn gọi đồng bộ, loại không gấp gửi Batch. Đừng gửi hết lên Batch, cũng đừng gọi đồng bộ hết.
- **Câu hỏi về SLA:** khoảng cách giữa hai lần gửi lô **cộng 24 giờ** phải nhỏ hơn SLA **và còn dư thời gian dự phòng**. Ví dụ SLA 30 giờ → gửi lô **mỗi 4 giờ**. Mỗi 6 giờ là sát nút, gửi cuối ngày có thể mất 48 giờ.
- **Yếu tố quyết định chuyển sang Batch:** kết quả đến muộn tới 24 giờ **có còn dùng được không**. Không phải chuyện kỹ thuật như `custom_id` hay thứ tự kết quả.
- **Hai nhận định đúng về Batch:** dùng `custom_id` để ghép request với kết quả; rẻ 50%. **Sai:** dùng Batch cho chatbot thời gian thực; "có gói cam kết xong trong 1 giờ"; "Batch nhanh hơn".
- **Batch không chạy tool của bạn**: agent cần gọi tool nhiều vòng thì phải gọi đồng bộ.
- **50.000 tài liệu:** chạy **đồng bộ trên khoảng 2.000 mẫu** để chỉnh prompt trước, rồi mới chạy cả bộ bằng Batch.
- **Một phần lô bị lỗi:** chỉ gửi lại **đúng các `custom_id` lỗi**. Lỗi do tài liệu quá dài thì cắt nhỏ trước khi gửi lại.
- **Giảm chi phí mà giữ nguyên model:** dùng Batch. Gộp nhiều việc vào một request, hay đổi sang Haiku, là đáp án sai.

### 3.5 Vòng phản hồi (0%), bài 4.4

- Muốn biết **vì sao dev hay bỏ qua** những gì bot review báo: thêm field **`detected_pattern`** vào từng phát hiện, ví dụ `except_rong`, `sql_ghep_chuoi`.
- Ghi lại mỗi lần bị bỏ qua kèm giá trị `detected_pattern`, rồi **nhóm theo field đó**. Sẽ thấy kiểu báo nhầm nằm ở đâu, và sửa prompt hay few-shot **đúng chỗ đó**.
- Ý chung của mục này: **thu metadata có cấu trúc về lỗi**, phân tích theo mẫu, rồi cải thiện prompt, schema hoặc few-shot.
- Trường hợp tương tự: người review sửa 847 kết quả, 23% là cùng một kiểu lỗi ("a handful" bị bịa thành con số) → **thêm few-shot cho đúng kiểu đó**. Đáp án sai: fine-tune, pattern matching, thêm enum chỉ để gắn nhãn.

### 3.6 Retry khi trượt kiểm tra, bài 4.4

- **Retry phải kèm tài liệu, output sai và lỗi kiểm tra cụ thể**, ví dụ "`invoice_number` là field bắt buộc, output trước bỏ sót". **Sai:** retry mù; đặt temperature = 0; thêm pipeline model lớn hơn.
- **Retry vô ích nhất** khi thông tin **không có trong đầu vào**, ví dụ chỉ có "et al.", còn danh sách tác giả đầy đủ nằm ở tài liệu khác. Lỗi định dạng hay cấu trúc thì retry sửa được.
- **Đúng schema nhưng sai nghĩa** (tổng không khớp các dòng hàng): thêm `calculated_total` cạnh `stated_total`, kèm cờ (ví dụ `is_total_consistent`) để người kiểm xem.

### 3.7 Schema không bịa (33%), bài 4.3

- **Field có thể không có trong nguồn → cho phép `null`** hoặc để tuỳ chọn. Bắt buộc điền thì Claude bịa.
- Schema đã cho `null` mà model vẫn bịa → **thêm câu vào prompt**: "trả `null` cho mọi field nguồn không ghi trực tiếp". **Sai:** đổi field thành bắt buộc; đổi model mạnh hơn; thêm một LLM kiểm tra.
- **`null` tốt hơn mảng rỗng.** Mảng rỗng không phân biệt được "không có" với "nguồn không nói".
- **Enum có thể gặp giá trị lạ → thêm `other` kèm một field chuỗi mô tả.** **Sai:** quy về giá trị gần nhất; đổi sang chuỗi tự do; mở rộng enum mãi; hook chặn giá trị lạ.
- **Ca mơ hồ (câu mỉa mai)** → thêm **`unclear`** vào enum. `neutral` là thừa, vì "trung tính" khác "không rõ".
- **Định dạng lộn xộn** ("$12" và "12.00") → **schema chặt + luật chuẩn hoá định dạng trong prompt**.
- **Tool use với schema chặt bảo đảm cấu trúc, KHÔNG bảo đảm nghĩa.**
- **Agent đôi lúc bỏ qua bước trích xuất** → `tool_choice` loại `tool` với tên tool đó. Xếp tool lên đầu danh sách là vô ích. Chưa biết loại tài liệu → `any`.

### 3.8 Vòng lặp và `stop_reason` (50%), bài 1.1

- **`tool_use` thì lặp tiếp, `end_turn` thì dừng.** Giới hạn số vòng **chỉ là lưới an toàn phụ**.
- Vòng lặp trả về câu trả lời bị cắt → thiếu nhánh **`max_tokens`**.
- **Gửi kết quả tool:** thêm **nguyên phản hồi** có `tool_use` vào lịch sử, rồi thêm một message `user` chứa `tool_result` với `tool_use_id` khớp. `tool_result` **nhận được chuỗi thường**, không bắt buộc phải là JSON.
- **Sai:** dừng khi thấy cụm "xong rồi"; dừng ngay khi phản hồi có khối chữ; dừng theo điểm tự tin.

### 3.9 Khám phá codebase (50%), bài 2.5 và 5.4

- **Grep** tìm **nội dung** (chỗ gọi `eval(`, mọi file import một package). **Glob** tìm theo **tên file** (`*.test.tsx`, `*.spec.tsx`, nhiều mẫu cùng lúc).
- **Anti-pattern:** `Bash("cat ...")`, `find`, `ls -R | grep` cho những việc đã có tool riêng.
- **Hệ thống lớn:** Grep tìm **điểm vào** → đọc các file đó → **lần theo import và lời gọi hàm**. **Sai:** đọc mọi file chứa từ khoá; nhờ người chỉ file; mỗi subagent một service (không ai thấy luồng xuyên qua các service).
- **Hàm được export lại dưới tên khác** → Grep **tiếp từng tên mới**.
- **Edit báo không tìm được chỗ duy nhất** → Read cả file, sửa, rồi Write lại.
- **Session khám phá dài, trả lời không nhất quán** → **file ghi chú (scratchpad)** lưu phát hiện, tra lại trước khi trả lời, cộng **`/compact`**. **Sai:** `/clear`; tự xoá context định kỳ; model context lớn hơn; tăng temperature.
- **Context agent chính bị đầy khi khám phá** → **subagent cho từng câu hỏi cụ thể**, chỉ trả bản tóm tắt. **Sai:** `fork_session` (mang theo cả lịch sử, không làm context nhẹ đi); Batch API.
- **Chuyển sang giai đoạn mới hay phần còn lại** → **tóm tắt phát hiện đã có**, rồi đưa bản tóm tắt vào prompt của subagent mới.
- **Hệ nhiều agent bị sập giữa chừng** → mỗi agent lưu **báo cáo có cấu trúc vào vị trí định sẵn** (manifest), agent điều phối nạp lại khi chạy tiếp.

### 3.10 API không giữ trạng thái (50%), bài 5.1

- **Claude "quên"** điều vừa nói → ứng dụng **không gửi lại lịch sử** trong `messages`. Không phải "Claude chỉ nhớ 2 lượt", không cần `session_id` hay vector database.
- **Bỏ nguyên tắc từ tin nhắn thứ 7** khi chat mới 2.000 token → **system prompt chỉ được gửi ở request đầu**.
- **Nguyên tắc ổn định** → đặt ở **system prompt**. Không đặt trong biến môi trường, tin nhắn assistant đầu tiên, hay đầu mỗi tin nhắn user.
- **Lệch giọng sau 25–30 tin nhắn** (context còn dư) → chèn **message `user` nhắc lại nguyên tắc ở điểm ngắt tự nhiên**.
- **Thông tin mới từ webhook** → thêm vào **system prompt trước lần gọi kế tiếp**. Đừng tạo tin nhắn user giả.
- **Hội thoại dài** → **tóm tắt dần** phần cũ, giữ nguyên văn phần gần. **Sai:** sliding window; prompt caching (chỉ giảm tiền, không giảm độ dài); dựng hệ retrieval riêng.
- **Số tiền, ngày, mã đơn bị rơi khi tóm tắt** → tách **khối case facts** riêng, không qua bước tóm tắt.
- **Người dùng đổi tiêu chí giữa chừng** → **object trạng thái có cấu trúc**, cập nhật khi đổi và gửi kèm mọi request.
- **Kết quả tool nhiều field** → chỉ giữ các field liên quan.
- **Kết quả RAG tích luỹ** → sliding window **chỉ cho phần RAG** (giữ 2–3 truy vấn gần nhất), lịch sử hội thoại giữ nguyên.
- **API trả nhiều trang** → trả trang đầu kèm **tổng số kết quả và cursor**.
- **Transcript dài trích kém** (dù vừa context) → **chia đoạn**, trích từng đoạn rồi gộp và bỏ trùng.

### 3.11 Gắn MCP server (50%), bài 2.4

| Scope | Lưu ở | Chia sẻ |
|---|---|---|
| Local (**mặc định**) | `~/.claude.json`, trong mục của project | Không |
| **Project** | **`.mcp.json`** ở gốc repo, commit lên git | **Có** |
| User | `~/.claude.json`, dùng cho mọi project | Không |

- **Server dùng chung** → `--scope project` (ghi vào `.mcp.json`). **Server thử nghiệm của riêng một người** → `--scope user` (ghi vào `~/.claude.json`). Đảo ngược hai cái là sai.
- **Token** → viết `"Authorization": "Bearer ${GITHUB_TOKEN}"`, mỗi người tự đặt biến trong shell. Có thể đặt giá trị mặc định: `${VAR:-mac_dinh}`.
- **Kiểm tool đã được nhận:** `claude mcp list` báo khi thiếu biến môi trường. Lần đầu clone repo, Claude Code **hỏi bạn có đồng ý dùng các server trong `.mcp.json` không**.
- **Agent bỏ qua tool MCP** (vẫn dùng Grep hay sed) → **viết lại mô tả tool MCP**.
- **Dữ liệu dạng danh mục** (danh sách issue, schema database) → **MCP resource**. Việc có tác dụng phụ → tool. Mẫu hội thoại dựng sẵn → MCP prompt.

### 3.12 Các mục 67–75%

- **Resume** (bài 1.7):
  - `--resume <tên>` dùng đúng tên đã đặt lúc mở session.
  - Code đã đổi → resume rồi **báo đúng file nào đã đổi**.
  - Kết quả tool cũ không còn đúng → **session mới kèm bản tóm tắt có cấu trúc**.
  - Resume **không** đưa file về bản cũ, việc đó cần file checkpointing.
- **Plan mode** (bài 3.4):
  - **Làm ngay** khi lỗi có stack trace rõ trong một file, hoặc chỉ thêm một câu điều kiện.
  - **Plan mode** khi đổi thư viện dùng ở 45+ file, có nhiều hướng làm (WebSockets, SSE hay polling), hoặc có quyết định kiến trúc.
  - Khảo sát dài → **subagent Explore**.
  - **Sai:** làm ngay rồi refactor sau; chỉ vào plan mode khi gặp lỗi biên dịch.
- **Người duyệt** (bài 5.5):
  - Độ chính xác gộp 96% mà vẫn có phàn nàn → **đo theo loại tài liệu và theo field**.
  - Năng lực duyệt có hạn → **điểm tin cậy từng field + ngưỡng hiệu chỉnh trên tập có nhãn**. **Sai:** lấy ngẫu nhiên N%; dựa vào mức tự tin model tự nói; duyệt theo độ dài tài liệu.
  - Output gồm field kèm điểm, cờ `requires_review` và mảng `review_reasons`.
  - Tài liệu có **hai giá trị mâu thuẫn** cho cùng một field → **luôn đưa người duyệt**, bất kể model tự tin thế nào.
  - Muốn tiếp tục đo lỗi ở nhóm điểm cao → **lấy mẫu ngẫu nhiên phân tầng** mỗi tuần.
- **Chia việc** (bài 1.6):
  - Các bước biết trước → **prompt chaining**.
  - Lỗi chưa rõ nằm ở đâu → bắt đầu từ **một trường hợp lỗi có thật**, tự sinh việc điều tra tiếp theo từng phát hiện.
  - Việc mở ("thêm test cho codebase cũ") → **Glob và Grep tìm module nhiều nơi phụ thuộc**, ưu tiên vùng ảnh hưởng lớn, sửa kế hoạch dần.
  - Review PR nhiều file → **từng file, rồi một lượt tích hợp** có tool Read/Grep và giới hạn số lượt.
- **Few-shot** (bài 4.2):
  - Kết quả không đều, cụm ghép lúc tách lúc không → **2–3 cặp ví dụ vào ra hoàn chỉnh**.
  - Tài liệu nhiều định dạng → few-shot **từ từng định dạng**.
  - Mô tả dài bằng lời bị bỏ qua dần → **thay bằng vài ví dụ**.
- **Lỗi MCP** (bài 2.2):
  - Mọi lỗi lúc tool chạy (thiếu tham số, 404, 503) đều trả **`isError: true`**. Lỗi JSON-RPC chỉ dành cho request hỏng cấu trúc hoặc tool không tồn tại.
  - Field cho biết **có nên thử lại** → **`isRetryable`**.
  - Lỗi nghiệp vụ → `isRetryable: false`, kèm lời giải thích cho khách.
  - **Kết quả rỗng hợp lệ → `isError: false`.**

---

## 4. Luyện đề

- **Bộ câu hỏi trong app:** [official.yaml](../../bank/packs/official.yaml) và [ai-20261118-ccarp-ccarf.yaml](../../bank/packs/ai-20261118-ccarp-ccarf.yaml). Lọc theo CCAR-F, ưu tiên D5 và D4.
- **Luyện theo kịch bản.** Đề thật bốc 4 trong 6 kịch bản. Mục đạt 0% rơi vào các kịch bản sau:
  - *Customer Support Resolution Agent* → chuyển cho người, tầng điều phối.
  - *Structured Data Extraction* → schema nullable, vòng phản hồi, Batch.
  - *Claude Code for Continuous Integration* → Batch và đồng bộ, review.
  - *Code Generation with Claude Code* → tinh chỉnh lặp.
- **Ghi lỗi sau mỗi lượt luyện:** câu sai thuộc mục nào trong phần 1, và đáp án sai đã chọn thuộc **kiểu bẫy nào** ở phần 5.
- Có thể chạy `/cert-coach` để app tự lập kế hoạch từ kết quả luyện trong `results/`.

---

## 5. Quy tắc chọn đáp án

1. **Đọc kỹ câu khách nói.** Có **đòi gặp người** không? Có thì chuyển ngay, mọi đáp án "thử giải quyết trước" đều sai.
2. **Tìm chữ "đang chờ"** (chặn merge, thời gian thực, cảnh báo trong N phút). Có thì gọi đồng bộ, không có thì Batch.
3. **Sửa đúng gốc, cách nhẹ nhất trước.** Loại các đáp án "làm to": model lớn hơn, context dài hơn, classifier riêng, fine-tune, pipeline phụ, vector database.
4. **Việc bắt buộc thì chặn bằng code**: hook, `permissions.deny`, điều kiện ở tầng điều phối. Không chỉ dặn trong prompt.
5. **Không dùng tín hiệu không đáng tin**: cảm xúc khách, điểm tự tin Claude tự báo, số lượt hay số lần gọi tool, lấy mẫu ngẫu nhiên khi năng lực duyệt có hạn.
6. **Không giấu thông tin**: trả rỗng khi lỗi, chọn bừa một trong hai giá trị mâu thuẫn, ép điền field mà nguồn không có.
7. **Retry phải có thông tin mới** (lỗi cụ thể). Không retry mù, không retry khi nguồn thiếu thông tin.
8. **Chọn theo tên trong đề**, không theo cách hiện nay:
   - `tool_choice` `any`/`tool` vẫn dùng được.
   - Few-shot 2–4 ví dụ.
   - Tool gọi subagent tên `Task`.
   - Xem file đã nạp bằng `/memory`.
   - Batch không chạy tool.
9. **Không chọn tính năng không có thật**: `CLAUDE_HEADLESS`, `--batch`, `/test`, `.claude/config.json` có mảng `commands`.
10. **Câu "chọn 2"**: hai đáp án đúng thường bổ sung cho nhau (ví dụ file ghi chú **+** `/compact`), không phải hai cách cùng làm một việc.
