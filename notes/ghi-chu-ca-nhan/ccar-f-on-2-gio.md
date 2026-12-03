---
title: "CCAR-F · Ôn trong 2 giờ"
exams: [CCAR-F]
---

# CCAR-F · Ôn trong 2 giờ

Cả đề CCAR-F gói trong một trang. Mỗi mục có ba phần: **khái niệm**, **đề chọn gì**, và **đáp án sai hay gặp**. Mục nào gắn ⚠️ là mục đã mất điểm ở lần thi 29/11/2026 (621/720). Chi tiết chẩn đoán ở [chiến lược thi lại](chien-luoc-thi-lai-ccar-f.md).

## Cách dùng 2 giờ

| Phút | Việc |
|---|---|
| 0–10 | Đọc **Đề thi** và **Tên trong đề khác bản hiện nay** |
| 10–40 | **D1** Agent và điều phối (27%) |
| 40–60 | **D2** Tool và MCP (18%) |
| 60–80 | **D3** Claude Code (20%) |
| 80–100 | **D4** Prompt và structured output (20%) |
| 100–115 | **D5** Context và độ tin cậy (15%) |
| 115–120 | Đọc lại **10 quy tắc chọn đáp án** ở cuối trang |

---

## Đề thi

| Mục | Chi tiết |
|---|---|
| Số câu | 60 câu, gồm câu một đáp án và câu nhiều đáp án (đề ghi rõ chọn mấy) |
| Thời gian | 120 phút |
| Cấu trúc | 4 kịch bản, bốc ngẫu nhiên từ 6 |
| Điểm đậu | 720 trên thang 100–1.000 |

| Kịch bản | Domain hay hỏi |
|---|---|
| Customer Support Resolution Agent | 1, 2, 5 |
| Code Generation with Claude Code | 3, 5 |
| Multi-Agent Research System | 1, 2, 5 |
| Developer Productivity with Claude | 2, 3, 1 |
| Claude Code for Continuous Integration | 3, 4 |
| Structured Data Extraction | 4, 5 |

## Tên trong đề khác bản hiện nay

Đề soạn tháng 07/2026. Khi thi, **chọn theo cột "Trong đề"**.

| Trong đề | Bản hiện nay |
|---|---|
| `tool_choice` `any` hoặc ép một tool vẫn dùng được | Opus 5.5, Sonnet 5.5, Fable trả lỗi 400, nên dùng `auto` + `strict` |
| Few-shot **2–4** ví dụ | Khuyên 3–5 ví dụ |
| Tool gọi subagent tên **`Task`**, phải nằm trong allowed tools | Tên hiện nay là `Agent` |
| **`/memory`** để xem file hướng dẫn đã nạp | `/context all` |
| Batch **không chạy được tool** | Batch vẫn chạy server tool, chỉ không chạy tool của bạn |
| Slash command đặt trong `.claude/commands/` | Đã gộp vào skill, file cũ vẫn chạy |
| Chèn message role **`user`** nhắc lại nguyên tắc | API có thêm message role `system` chèn giữa hội thoại |

---

## D1 · Agent và điều phối (27%)

### Vòng lặp agent và `stop_reason` ⚠️

Claude không tự chạy tool. Nó chỉ xin gọi tool, còn code của bạn chạy tool, gửi kết quả về rồi gọi Claude tiếp. Code đọc **`stop_reason`** để biết lặp tiếp hay dừng.

```
Code gọi Claude (gửi đủ lịch sử)
        │
        ▼
Claude trả lời kèm stop_reason
        ├── tool_use   → chạy tool, thêm NGUYÊN phản hồi vào lịch sử,
        │                rồi message user chứa tool_result có tool_use_id khớp → gọi lại
        ├── max_tokens → câu trả lời bị cắt: gọi tiếp hoặc tăng giới hạn → gọi lại
        ├── pause_turn → server tool chạm giới hạn vòng: gửi lại để làm tiếp → gọi lại
        └── end_turn   → dùng câu trả lời, THOÁT
```

- **Chọn:** dừng hay lặp dựa vào `stop_reason`. Giới hạn số vòng **chỉ là lưới an toàn phụ**.
- Vòng lặp trả về câu trả lời bị cắt → thiếu nhánh **`max_tokens`**.
- `tool_result` **nhận được chuỗi thường**, không bắt buộc phải là JSON.
- **Sai:** dừng khi thấy cụm "xong rồi"; dừng ngay khi phản hồi có khối chữ; dừng theo số vòng; dừng theo điểm tự tin.
- Bước cố định, biết trước → viết sẵn thứ tự trong code. Bước phụ thuộc vào điều vừa tìm ra → để Claude tự quyết.

### Tầng điều phối bảo đảm kết thúc đúng ⚠️

Yêu cầu: mọi cuộc chat phải kết thúc bằng **giải quyết xong** hoặc **chuyển người**, dù vòng lặp dừng vì lý do gì.

- **Chọn:** **code ở tầng điều phối kiểm tra kết quả sau khi vòng lặp dừng**. Chưa xong thì chuyển người.
- **Sai:** thêm chỉ dẫn vào system prompt; hook đếm số lần gọi tool; tách thành hai agent nối tiếp.

### Agent điều phối và subagent

```
                      Yêu cầu
                         ▼
        ┌──────────────────────────────────┐
        │ AGENT ĐIỀU PHỐI                  │
        │ chia việc · giao việc · gộp, kiểm │
        │ tool Task phải được phép         │
        └──────────────────────────────────┘
          │ prompt giao việc     ▲ kết quả
          │ (gọi CÙNG MỘT phản hồi → chạy song song)
          ▼          ▼          ▼
      Subagent   Subagent   Subagent   (không thấy lịch sử của agent điều phối,
                                         không gọi thẳng nhau)
```

- **Subagent không thấy lịch sử của agent điều phối.** Kết quả nào subagent cần thì phải **chép thẳng vào prompt giao việc**.
- Prompt giao việc nêu **mục tiêu và tiêu chí chất lượng** (nguồn ưu tiên, độ bao phủ, dạng kết quả), rồi để subagent tự quyết cách làm.
- **Muốn chạy song song** → gọi nhiều subagent **trong cùng một phản hồi**.
- Agent điều phối "nói sẽ giao việc" nhưng không subagent nào chạy → thiếu **`Task`** trong allowed tools.
- **Báo cáo cuối thiếu một mảng** trong khi subagent nào cũng làm đúng → lỗi ở **agent điều phối chia việc quá hẹp**. Nó nên đọc lại bản tổng hợp rồi giao thêm việc đúng chỗ thiếu.
- Agent điều phối tự phân tích câu hỏi để chọn subagent, không dùng bảng gán sẵn. Thông tin đã có trong context thì tự trả lời.

### Chặn bằng code hay dặn trong prompt

| | Dặn trong prompt | Chặn bằng code |
|---|---|---|
| Mức bảo đảm | Đúng phần lớn thời gian | **Lần nào cũng đúng** |
| Tên trong đề | prompt-based guidance | **programmatic enforcement**, **prerequisite gate** |

- **Hậu quả dính tới tiền hay danh tính → chặn bằng code.** Ví dụ: chặn `tra_don` và `hoan_tien` cho tới khi `xac_minh_khach` trả về mã khách đã xác minh.
- **Hook `PreToolUse`** chạy **trước** tool: chặn lời gọi vi phạm (ví dụ hoàn tiền vượt hạn mức) và gửi lý do cho Claude. Trả `allow` kèm **`updatedInput`** để thay tham số bằng giá trị đã xác minh.
- **Hook `PostToolUse`** chạy **sau** tool, trước khi Claude đọc kết quả: **chuẩn hoá** dữ liệu (ngày, mã trạng thái) hoặc chạy formatter (matcher `Edit|Write`).
- **Agent bỏ bước xem trước của thao tác nguy hiểm** → **hai tool**: tool xem trước trả **mã xác nhận dùng một lần**, tool thực hiện chỉ chạy khi có mã đó.
  - **Sai:** thêm chỉ dẫn hay few-shot vào mô tả tool; đánh dấu "cần người duyệt" ở tầng điều phối (người bấm duyệt chưa chắc đã xem bản xem trước); server chấp nhận nếu có lời gọi xem trước trong 60 giây.
- **Sai chung:** "viết lại prompt nhấn mạnh hơn"; "thêm ví dụ cho thấy agent luôn xác minh".

### Chia việc lớn thành việc nhỏ

| Tình huống | Chọn |
|---|---|
| Các bước đã biết trước (review theo bảo mật, hiệu năng, style) | **Prompt chaining**: mỗi mặt một bước, cuối cùng một bước gộp |
| Lỗi chưa rõ nằm ở đâu, chạy qua nhiều tầng | **Adaptive decomposition**: bắt đầu từ **một trường hợp lỗi có thật**, tự sinh việc tiếp theo từ từng phát hiện |
| Việc mở ("thêm test cho codebase cũ") | **Glob + Grep** tìm module được nhiều nơi phụ thuộc, ưu tiên vùng ảnh hưởng lớn, sửa kế hoạch dần |
| Review PR nhiều file | **Từng file một**, rồi **một lượt tích hợp** xem dữ liệu chạy qua các file. Lượt này cần tool Read/Grep và giới hạn số lượt |
| Một tin nhắn có nhiều yêu cầu | Tách từng mục, tra song song trên context chung, gộp thành một câu trả lời |

**Sai:** đọc hết mọi file trước; chia đều công sức theo thư mục; nhét thêm file vào prompt; chỉ xử lý vấn đề đầu tiên; bảo khách gửi từng yêu cầu riêng.

### Bàn giao cho người

Khi chuyển ca, gửi **bản bàn giao có cấu trúc**: mã khách, nguyên nhân gốc, số tiền, những gì đã thử, hành động đề xuất. Đặt thành **field bắt buộc** agent phải điền đủ trước khi chuyển.

### Session: resume, fork hay mở mới ⚠️

| Tình huống | Chọn |
|---|---|
| Quay lại việc cũ theo tên | `claude --resume <tên>`. `--continue` chỉ mở session **gần nhất**, không mở theo tên |
| Code đã đổi vài file | **Resume** rồi **báo đúng file nào đã đổi**, để Claude chỉ phân tích lại các file đó |
| Kết quả tool cũ không còn đúng | **Session mới** kèm **bản tóm tắt có cấu trúc** những gì vẫn đúng, rồi gọi tool lại khi cần |
| Thử hai hướng từ cùng một phân tích | **Fork** (`fork_session`), session gốc giữ nguyên |
| Resume xong mà file trên đĩa vẫn là bản đã sửa | Session chỉ lưu hội thoại. Muốn đưa file về bản cũ cần **file checkpointing** |

---

## D2 · Tool và MCP (18%)

### Mô tả tool

Claude chọn tool dựa vào **tên, mô tả, schema** và system prompt. Mô tả tốt nói rõ:

- Tool **làm gì và không làm gì**.
- Đầu vào dạng gì (kèm giá trị mẫu), kết quả trông thế nào.
- **Khi nào dùng tool này thay vì tool gần giống nó.**

Quy tắc:
- **Claude chọn nhầm giữa hai tool → viết lại mô tả trước.** **Sai:** thêm few-shot; thêm lớp định tuyến (một bước chạy trước đoán ý định rồi chọn tool); gộp hai tool làm một.
- Tool **đa năng làm cả chục việc** → **tách** theo mục đích.
- Hai tool **trùng việc** hoặc **luôn được gọi nối nhau** → **gộp** thành một tool có thêm tham số.
- Tham số và kết quả dùng **ID lấy từ tool tra cứu**, không dùng tên dễ trùng.
- System prompt có câu kiểu "thấy chữ X thì dùng tool Y" → sửa luôn câu đó, vì nó kéo Claude chọn sai.

### Phân tool và `tool_choice`

- Mỗi agent hoặc subagent **chỉ giữ tool đúng vai** của nó. Nhiều tool quá thì chọn kém.
- Tool chung chung (gọi URL bất kỳ) → thay bằng **tool có giới hạn** (chỉ tra trên vài nguồn đã duyệt).
- Subagent hay cần một việc nhỏ thuộc vai khác → cho nó **một tool hẹp** làm đúng việc đó. Việc phức tạp vẫn đi qua agent điều phối.
- Bộ tool rất lớn → **`defer_loading: true`** + **tool search**. Vẫn gửi đủ mọi định nghĩa, nhưng chỉ tool được tìm ra mới vào context. Giữ 3–5 tool hay dùng ở dạng nạp sẵn.

| `tool_choice` | Nghĩa | Dùng khi |
|---|---|---|
| `auto` | Claude tự quyết, có thể trả lời bằng chữ | Mặc định |
| `any` | **Phải gọi một tool nào đó** | Phải trích bằng tool nhưng **chưa biết loại tài liệu** |
| `tool` + `name` | **Phải gọi đúng tool này** | Một bước **bắt buộc chạy trước**, ép ở request đầu rồi về `auto` |

- Agent đôi lúc bỏ `extract_metadata` → `tool_choice` loại `tool` với tên đó. **Sai:** xếp tool lên đầu danh sách (Claude không ưu tiên theo thứ tự); `any` kèm lời dặn.

### Lỗi có cấu trúc từ tool MCP ⚠️

Tool gặp lỗi khi chạy thì trả **`isError: true`**, kèm **`errorCategory`**, **`isRetryable`** và một câu chỉ bước tiếp theo.

| Loại lỗi | Ví dụ | Retry |
|---|---|---|
| **transient** | Timeout, dịch vụ bận, API trả 503 | **Tool tự retry** với exponential backoff, vẫn hỏng mới báo lên |
| **validation** | Mã đơn sai định dạng, thiếu tham số | Không, trừ khi sửa đầu vào |
| **business** | Hoàn tiền vượt hạn mức, quá hạn đổi trả | Không (`isRetryable: false`), giải thích cho khách cách khác |
| **permission** | Xem đơn của người khác | Không, trừ khi được cấp quyền |

- **Lỗi lúc tool chạy** (thiếu tham số, 404, 503) đều trả **`isError: true`** trong kết quả tool. **Lỗi JSON-RPC** chỉ dành cho request hỏng cấu trúc hoặc tool không tồn tại.
- Field cho biết **có nên thử lại đúng lời gọi đó** → **`isRetryable`**. Hai field "chuẩn" của phản hồi lỗi trong đề → `isError` và `errorCategory`.
- **Timeout mà không biết lệnh đã chạy chưa** (ví dụ gửi SMS) → nói rõ là **chưa biết**, dặn agent **đừng retry**.
- **Tra xong không có gì khớp = kết quả rỗng hợp lệ, `isError: false`.** Không vào được nguồn = lỗi, `isError: true`. Trả rỗng cho cả hai là sai.
- **Sai:** ném exception; trả "thành công" kèm field trạng thái; trả một lỗi chung cho mọi trường hợp; thêm tool riêng để lấy gợi ý; thêm bước phân loại lỗi trong vòng lặp.

### Gắn MCP server vào Claude Code ⚠️

| Scope | Lưu ở | Chia sẻ |
|---|---|---|
| Local (**mặc định**) | `~/.claude.json`, trong mục của project | Không |
| **Project** | **`.mcp.json`** ở gốc repo, commit lên git | **Có, cả đội** |
| User | `~/.claude.json`, dùng cho mọi project | Không |

- **Server dùng chung** → `claude mcp add ... --scope project`. **Server thử nghiệm của riêng một người** → `--scope user`. Đảo ngược hai cái là sai.
- **Token** → `"Authorization": "Bearer ${GITHUB_TOKEN}"`, mỗi người tự đặt biến trong shell. Đặt giá trị mặc định: `${VAR:-mac_dinh}`.
- **Kiểm tra:** `claude mcp list` báo khi thiếu biến môi trường. Lần đầu clone repo, Claude Code hỏi bạn có đồng ý dùng các server trong `.mcp.json` không.
- Hệ thống phổ biến (GitHub, Jira) đã có server làm sẵn. Chỉ tự viết server cho quy trình riêng.
- **Agent bỏ qua tool MCP**, cứ dùng Grep hay sed → **viết lại mô tả tool MCP**: làm gì, nhận gì, trả gì, tốt hơn tool có sẵn ở đâu.
- **Dữ liệu dạng danh mục** (danh sách issue, cây tài liệu, schema database) → **MCP resource**. Việc có tác dụng phụ → tool. Mẫu hội thoại dựng sẵn → MCP prompt.

### Tool có sẵn của Claude Code ⚠️

| Tool | Dùng để |
|---|---|
| **Grep** | Tìm **nội dung** trong file: chỗ gọi `eval(`, mọi file import một package |
| **Glob** | Tìm file theo **tên**: `*.test.tsx`, `*.spec.tsx` (nhiều mẫu cùng lúc) |
| Read / Write | Đọc cả file / ghi đè cả file |
| **Edit** | Sửa một đoạn, **chỉ khi đoạn đó khớp đúng một chỗ** |
| Bash | Chạy test, build, git. **Không** dùng thay Read, Grep, Glob |

- **Anti-pattern:** `Bash("cat ...")`, `find`, `ls -R | grep` cho việc đã có tool riêng.
- **Edit báo không tìm được chỗ duy nhất** → **Read cả file, sửa, rồi Write lại**.
- **Tìm hiểu hệ thống lớn** → Grep tìm **điểm vào**, đọc các file đó, rồi **lần theo import và lời gọi hàm**. **Sai:** đọc mọi file chứa từ khoá; nhờ người chỉ file; mỗi subagent đọc một service (không ai thấy luồng xuyên qua các service).
- **Hàm được export lại dưới tên khác** → Grep **tiếp từng tên mới**.

---

## D3 · Claude Code (20%)

### `CLAUDE.md` và rule

```
NẠP LÚC MỞ SESSION
  ~/.claude/CLAUDE.md          riêng máy bạn          ─┐
  CLAUDE.md gốc repo           commit, cả nhóm thấy   ─┤
  CLAUDE.md thư mục đang mở    và các thư mục cha     ─┤
                                                       ├─▶ CONTEXT (nối lại, KHÔNG ghi đè)
NẠP KHI CLAUDE ĐỤNG TỚI FILE                           │
  CLAUDE.md thư mục con        file trong thư mục đó  ─┤
  .claude/rules/ có paths      file khớp mẫu glob     ─┘
```

| Hướng dẫn kiểu này | Đặt ở |
|---|---|
| Quy ước cho cả nhóm, đúng mọi lúc | `CLAUDE.md` gốc repo |
| Quy ước chỉ đúng trong một thư mục | `CLAUDE.md` trong thư mục đó |
| Quy ước cho **một loại file rải rác** | **`.claude/rules/`** có field `paths` (ví dụ `**/*.test.tsx`) |
| Quy trình gọi khi cần | Skill hoặc slash command |
| Thói quen riêng | `~/.claude/CLAUDE.md` |
| **Không được phép sai** (cấm sửa `migrations/`) | **`permissions.deny`** |
| **Phải chạy mỗi lần** (Prettier sau khi sửa) | **Hook** `PostToolUse` |

- **`@duong/dan`** trong `CLAUDE.md` kéo thêm file khác vào. Monorepo dùng cách này để mỗi package chỉ kéo đúng quy ước nó cần.
- **Bẫy kinh điển:** người mới vào, Claude không theo quy ước nhóm → quy ước đang nằm ở **`~/.claude/CLAUDE.md` của một người**. Chuyển vào `CLAUDE.md` trong repo.
- Claude lúc theo hướng dẫn lúc không → **trước hết xem session đang nạp những file nào** (`/memory`).

### Slash command và skill

- Lệnh cho cả nhóm → `.claude/commands/` trong repo. Lệnh riêng → `~/.claude/commands/`.
- Skill cho cả nhóm → `.claude/skills/<ten>/SKILL.md`. Skill riêng → `~/.claude/skills/`, **đặt tên khác** để không đè skill của nhóm.
- Frontmatter của `SKILL.md`:
  - **`context: fork`**: skill chạy trong **subagent riêng**, chỉ kết quả cuối quay về. Dùng cho skill có **output dài** (khảo sát).
  - **`allowed-tools`**: các tool liệt kê chạy **không cần hỏi quyền**. **`disallowed-tools`**: cấm hẳn tool khi skill chạy.
  - **`argument-hint`**: gợi ý tham số khi gõ lệnh.

### Plan mode hay làm ngay ⚠️

| Tình huống | Chọn |
|---|---|
| Lỗi cụ thể, stack trace rõ, trong một file | **Làm ngay** |
| Chỉ thêm một câu điều kiện vào hàm có sẵn | **Làm ngay** (đừng bật extended thinking hay plan mode) |
| Đổi thư viện dùng ở 45+ file, đổi schema database | **Plan mode** |
| Nhiều cách làm (WebSockets, SSE, polling), có quyết định kiến trúc | **Plan mode**, trình bày lựa chọn cho đội duyệt trước khi cài |
| Khảo sát dài, sợ đầy context chính | **Subagent Explore** |

**Sai:** làm ngay rồi refactor khi gặp vấn đề; chỉ vào plan mode khi gặp lỗi biên dịch; để Claude tự chọn hướng rồi cài luôn.

### Tinh chỉnh lặp ⚠️

| Tình huống | Chọn |
|---|---|
| Mô tả bằng lời mà Claude hiểu mỗi lần một kiểu | **2–3 ví dụ đầu vào và đầu ra cụ thể** |
| Hành vi và edge case đã rõ | **Viết test trước (TDD)**, đưa test đang fail cho Claude sửa |
| Một edge case cụ thể sai (giá trị null) | **Đưa một test case**: đầu vào mẫu + đầu ra mong đợi |
| Lĩnh vực chưa quen | **Interview pattern**: để Claude hỏi bạn trước khi làm |
| Nhiều lỗi **ảnh hưởng qua lại** | **Gom vào một tin nhắn chi tiết**, có thông số cụ thể từng lỗi |
| Nhiều lỗi **độc lập** | Sửa **lần lượt** |
| Đưa Claude vào quy trình sinh test | Ghi chuẩn test và fixture vào `CLAUDE.md` + đưa **output lỗi cụ thể** của test |

**Sai:** "make it better"; hook `PreToolUse` chặn lưu khi test fail (hook chạy trước khi lưu nên chưa kiểm được); dựa vào coverage; lệnh `/test` (không có thật); viết code trước rồi mới viết test.

### Claude Code trong CI

- **`-p`**: chạy một lần rồi thoát. **Thiếu cờ này thì pipeline treo.**
- **`--output-format json` + `--json-schema`** → script đọc field **`structured_output`** rồi đăng comment lên PR.
- **`--append-system-prompt`** nối thêm vào prompt mặc định. `--system-prompt` **thay hẳn**.
- **`--max-turns`**, **`--max-budget-usd`**: giới hạn số vòng và số tiền.
- Tiêu chí test, fixture có sẵn → ghi vào **`CLAUDE.md`**, vì Claude Code trong CI cũng đọc file này.
- **Review lại sau commit mới** → đưa kết quả lần trước, dặn **chỉ báo lỗi mới hoặc lỗi chưa sửa**. Sinh test → đưa file test đang có để khỏi viết trùng.

---

## D4 · Prompt và structured output (20%)

### Tiêu chí cụ thể

- **Viết tiêu chí cụ thể** ("báo bug và lỗi bảo mật, bỏ qua style nhỏ"). "Hãy thận trọng" không làm review chính xác hơn.
- **Một loại comment báo sai quá nhiều** (dev bỏ qua luôn cả bot) → **tạm tắt riêng loại đó**, sửa tiêu chí, rồi bật lại.
- **Mức nghiêm trọng** → **ví dụ code cho từng mức**.
- System prompt đầy "nếu… thì…" → thay bằng **nguyên tắc chung kèm lý do**, chỉ giữ các điều kiện an toàn.

### Few-shot

- Hướng dẫn đã chi tiết mà kết quả vẫn không đều → **2–4 ví dụ**, **ít nhất một ví dụ nhắm đúng ca mập mờ**, mỗi ví dụ **kèm lý do**.
- Tài liệu nhiều định dạng khác nhau → few-shot **từ từng định dạng**. **Sai:** hook `PreToolUse`; mỗi loại tài liệu một subagent; chỉ dựa vào schema chặt.
- Mô tả dài bằng lời bị bỏ qua dần → **thay bằng vài ví dụ**.
- Bot báo nhầm một mẫu code (khối `except` bắt mọi lỗi ở lớp ngoài cùng) → **hai ví dụ: một chỗ nên báo, một chỗ được phép**, mỗi ví dụ có kết luận.

### JSON đúng khuôn ⚠️

- **Cách chắc nhất:** định nghĩa **một tool có input schema đúng khuôn cần xuất**, rồi lấy dữ liệu từ khối `tool_use`. Thêm **`strict: true`**.
- **Schema bảo đảm CẤU TRÚC, KHÔNG bảo đảm NGHĨA.** Đúng khuôn mà số vẫn sai.
- **Sai:** gọi API hai lần (trích chữ rồi định dạng); chỉ dặn định dạng trong prompt; regex + retry.

**Schema không để Claude bịa:**

| Tình huống | Chọn |
|---|---|
| Field có thể không có trong nguồn | **Cho phép `null`** hoặc để tuỳ chọn. Bắt buộc điền thì Claude bịa |
| Đã cho `null` mà model vẫn bịa | **Thêm câu vào prompt**: trả `null` khi nguồn không ghi trực tiếp |
| Enum có thể gặp giá trị lạ ("studio", "loft") | **`other` + một field chuỗi mô tả** |
| Ca mơ hồ (câu mỉa mai) | Thêm **`unclear`** (đừng thêm `neutral`) |
| "Không có" khác "nguồn không nói" | **`null`**, không dùng mảng rỗng |
| Định dạng lộn xộn ("$12" và "12.00") | **Schema chặt + luật chuẩn hoá định dạng trong prompt** |

**Sai:** đổi mọi field thành bắt buộc; đổi model mạnh hơn; quy giá trị lạ về giá trị gần nhất; đổi enum thành chuỗi tự do; mở rộng enum mãi.

### Kiểm tra và retry ⚠️

```
Kết quả trượt kiểm tra?
   ├── KHÔNG → so calculated_total với stated_total
   │             ├── khớp → dùng kết quả
   │             └── lệch → gắn cờ cho người kiểm
   └── CÓ → tài liệu đã gửi có thông tin đó không?
              ├── CÓ, còn lượt → retry kèm tài liệu + output sai + lỗi cụ thể → kiểm lại
              └── KHÔNG / hết lượt → để null, chuyển người
```

- **Retry phải kèm lỗi cụ thể** ("`invoice_number` là field bắt buộc, output trước bỏ sót"). **Sai:** retry mù; temperature = 0; pipeline với model lớn hơn.
- **Retry vô ích nhất** khi thông tin **không có trong đầu vào** (ví dụ chỉ có "et al."). Lỗi định dạng, cấu trúc thì retry sửa được.
- **Tổng không khớp dòng hàng** → field **`calculated_total`** cạnh **`stated_total`**, kèm cờ (ví dụ `is_total_consistent`).

### Vòng phản hồi ⚠️

- Muốn biết **vì sao dev bỏ qua** phát hiện của bot → thêm field **`detected_pattern`** vào từng phát hiện, ghi lại các lần bị bỏ qua, rồi **nhóm theo field đó**. Sẽ thấy kiểu báo nhầm nằm ở đâu, và sửa prompt đúng chỗ đó.
- Ý chung: **thu metadata có cấu trúc về lỗi** → phân tích theo mẫu → cải thiện prompt, schema hoặc few-shot.
- Người review sửa 847 kết quả, 23% cùng một kiểu lỗi → **few-shot cho đúng kiểu đó**. **Sai:** fine-tune; pattern matching tự điền; thêm enum chỉ để gắn nhãn.

### Đồng bộ hay Batch ⚠️

- **Có người hoặc quy trình đang chờ** (review **chặn merge**, chatbot, cảnh báo trong 30 phút) → **gọi đồng bộ**.
- **Không ai chờ** (chạy đêm, báo cáo lưu trữ, "sáng mai cần") → **Message Batches API**: rẻ **50%**, có thể tới **24 giờ**.
- **Hai loại việc chung một schema** → **tách**: khẩn thì đồng bộ, không gấp thì Batch.
- **Có SLA:** khoảng cách giữa hai lần gửi lô **+ 24 giờ** phải dưới SLA **và còn dư dự phòng**. SLA 30 giờ → **gửi mỗi 4 giờ**. Mỗi 6 giờ là sát nút, gửi cuối ngày có thể mất 48 giờ.
- **Yếu tố quyết định chuyển sang Batch:** kết quả đến muộn tới 24 giờ **có còn dùng được không**.
- **Hai nhận định đúng:** ghép kết quả bằng **`custom_id`**; rẻ 50%. **Sai:** Batch cho chatbot thời gian thực; "có gói cam kết 1 giờ"; "Batch nhanh hơn".
- **Batch không chạy tool của bạn** → agent cần gọi tool nhiều vòng thì phải đồng bộ.
- **Bộ lớn (50.000 tài liệu)** → chạy **đồng bộ trên khoảng 2.000 mẫu** để chỉnh prompt, rồi mới Batch cả bộ.
- **Một phần lô lỗi** → chỉ gửi lại **đúng các `custom_id` lỗi** (cắt nhỏ trước nếu lỗi do quá dài).
- **Giảm chi phí mà giữ model** → Batch. **Sai:** gộp nhiều việc vào một request; đổi sang Haiku; mở nhiều kết nối song song.

### Review nhiều lần

- **Session vừa viết code không tự review code đó.** Dùng **session khác**, chỉ đưa code và tiêu chí.
- **PR lớn** → review **từng file**, rồi **một lượt tích hợp**. **Sai:** model lớn hơn; context dài hơn; bắt dev chia nhỏ PR.
- **Tách bước tìm khỏi bước lọc.** Bước tìm báo hết, kèm độ tự tin và mức nghiêm trọng, rồi bước sau lọc theo ngưỡng. Đặt ngưỡng ngay lúc tìm thì Claude tự giấu bớt phát hiện.

---

## D5 · Context và độ tin cậy (15%)

### API không giữ trạng thái ⚠️

- **Claude "quên"** điều vừa nói → ứng dụng **không gửi lại lịch sử** trong `messages`. **Sai:** "Claude chỉ nhớ 2 lượt"; cần `session_id`; cần vector database; prompt thiếu câu dặn nhớ.
- **Bỏ nguyên tắc từ tin nhắn thứ 7** khi chat mới 2.000 token → **system prompt chỉ được gửi ở request đầu**.
- **Nguyên tắc ổn định** → đặt ở **system prompt**. Không đặt trong biến môi trường, tin nhắn assistant đầu, hay đầu mỗi tin nhắn user.
- **Thông tin mới từ webhook** → thêm vào **system prompt trước lần gọi kế tiếp**. Đừng tạo tin nhắn user giả.

### Hội thoại dài

| Tình huống | Chọn |
|---|---|
| Hội thoại dài, cần giữ ý cũ | **Tóm tắt dần** phần cũ, **giữ nguyên văn** phần gần. Không dùng sliding window |
| Số tiền, ngày, mã đơn bị rơi khi tóm tắt | **Khối case facts** luôn gửi ở đầu context, **không qua tóm tắt** |
| Lệch giọng sau 25–30 tin (context còn dư) | Chèn **message `user` nhắc lại nguyên tắc ở điểm ngắt tự nhiên** |
| Người dùng đổi tiêu chí giữa chừng | **Object trạng thái có cấu trúc**, cập nhật khi đổi, gửi kèm mọi request |
| Thứ phải giữ suốt (lý lịch nhân vật, luật thế giới) | Mục riêng ở đầu context ("story bible"), chỉ tóm tắt phần brainstorm |
| Kết quả tool nhiều field | **Chỉ giữ field liên quan** |
| Kết quả RAG tích luỹ, lấn chỗ lịch sử | Sliding window **chỉ cho phần RAG** (giữ 2–3 truy vấn gần nhất) |
| API trả nhiều trang | Trả trang đầu kèm **tổng số kết quả + cursor** |
| Transcript dài trích kém (dù vừa context) | **Chia đoạn**, trích từng đoạn, gộp và bỏ trùng |
| Đầu vào dài | Tóm tắt phát hiện chính **ở đầu**, chia mục có tiêu đề |

**Sai:** tóm tắt thường hơn; model context lớn hơn; prompt caching (giảm tiền, không chữa được chuyện kém mạch lạc); dựng hệ retrieval riêng.

### Khám phá codebase qua nhiều session ⚠️

| Tình huống | Chọn |
|---|---|
| Trả lời không nhất quán sau khám phá dài | **File ghi chú (scratchpad)** lưu phát hiện, tra lại trước khi trả lời |
| Context đầy output khám phá | **`/compact`**. Không dùng `/clear` (mất phát hiện), không dùng `fork_session` (mang theo cả lịch sử) |
| Giữ context agent chính sạch | **Subagent cho từng câu hỏi cụ thể**, chỉ trả bản tóm tắt |
| Chuyển giai đoạn, phần việc còn lại | **Tóm tắt phát hiện đã có** rồi đưa vào prompt của subagent mới |
| Đang quên dần giữa chừng (đọc 8/15 file) | Subagent khám phá phần còn lại, **kèm bản tóm tắt mẫu đã tìm ra** |
| Hệ nhiều agent bị sập giữa chừng | Mỗi agent lưu **báo cáo có cấu trúc vào vị trí định sẵn** (manifest), agent điều phối nạp lại khi chạy tiếp |
| Câu "chọn 2" về khám phá dài | **File ghi chú + `/compact`** |

**Sai:** tự xoá context định kỳ; model context lớn hơn; tóm tắt mọi file trước; tăng temperature; Batch API.

### Chuyển cho người ⚠️

1. **Khách nói rõ muốn gặp người → chuyển NGAY**, kèm lịch sử chat.
   - **Không** tra đơn trước, **không** hỏi thêm, **không** đề nghị tự giải quyết trước.
   - Áp dụng **cả khi việc rất đơn giản** (đặt lại mật khẩu, trả hàng).
   - "I just want someone who can actually help me", "a real person, not a bot" **đều là đòi gặp người**.
2. **Khách chỉ bực, chưa đòi gặp người**, việc trong khả năng → ghi nhận, đề nghị làm luôn. Khách **nhắc lại** thì mới chuyển.
3. **Tín hiệu chuyển hợp lệ:** khách đòi gặp người; **khoảng trống chính sách** (chưa quy tắc nào phủ tới, hoặc cần ngoại lệ); agent **không tiến triển**.
4. **Không chuyển** khi việc có nhiều bước mà bước nào cũng có chính sách và có tool.
5. **Tool lỗi giữa chừng** (`process_refund` timeout) → làm hết phần làm được, nói rõ hệ thống đang lỗi, đề nghị chuyển người hoặc thử lại sau. **Sai:** chuyển ngay; hứa "tiền sẽ về"; để khách chờ trong lúc backoff.
6. **Anti-pattern:** chuyển theo **cảm xúc tiêu cực**; theo **điểm tự tin Claude tự báo**; sau N lần gọi tool hay N lượt; rules engine; classifier riêng.
7. Agent tự xử lý ngoại lệ phức tạp mà lại chuyển việc đơn giản → **tiêu chí chuyển rõ ràng trong system prompt + few-shot cho cả hai phía**.
8. **Nhiều khách trùng khớp** → **hỏi thêm thông tin nhận dạng**. Không tự chọn, không dừng, không chuyển người.
9. **Yêu cầu mơ hồ** → **nêu giả định**, gợi ý luôn kèm lời mời sửa. Chỉ hỏi trước các thao tác **khó đảo ngược**.

### Lỗi trong hệ nhiều agent

- **Subagent tự retry lỗi tạm thời.** Thành công thì báo kết quả như thường, không báo lỗi lên.
- **Lỗi không tự gỡ được → báo lên có cấu trúc**: loại lỗi, việc đã thử, **kết quả từng phần**, cách khác có thể làm. Agent điều phối chỉ làm lại phần lỗi.
- **Lỗi truy cập khác kết quả rỗng hợp lệ.** Không vào được nguồn thì phải báo lỗi.
- **Báo cáo cuối ghi rõ** phần nào còn thiếu vì lỗi.
- **Sai:** giấu lỗi bằng kết quả rỗng; để một lỗi nhỏ làm dừng cả quy trình.

### Người duyệt và độ tin cậy ⚠️

- Độ chính xác gộp 96–97% mà vẫn có phàn nàn → **đo theo loại tài liệu và theo field**.
- Năng lực duyệt có hạn → **điểm tin cậy từng field + ngưỡng hiệu chỉnh trên tập có nhãn**.
- Output cho bước sau: field kèm điểm, cờ **`requires_review`**, mảng **`review_reasons`**.
- **Ưu tiên đưa người duyệt:** field điểm thấp; tài liệu **mơ hồ hoặc mâu thuẫn**.
- Tài liệu ghi **hai giá trị khác nhau** cho cùng một field → **luôn đưa người duyệt**, bất kể model tự tin thế nào.
- Lỗi tập trung ở một nhóm (ví dụ `weight` thiếu đơn vị) → **chỉ đưa nhóm đó** đi duyệt.
- Vẫn muốn đo lỗi ở nhóm điểm cao → **lấy mẫu ngẫu nhiên phân tầng** mỗi tuần.
- **Sai:** lấy ngẫu nhiên N% để chọn bài duyệt; dựa vào mức tự tin model tự nói; duyệt theo độ dài tài liệu; chờ hệ thống sau báo lỗi.

### Giữ nguồn của thông tin

- **Ánh xạ nhận định với nguồn**: mỗi nhận định kèm URL hoặc tên tài liệu, đoạn trích, ngày. Giữ qua **mọi bước** tóm tắt.
- **Hai nguồn đáng tin vênh nhau** → **giữ cả hai**, ghi nguồn từng giá trị. **Sai:** lấy trung bình; chọn nguồn mới nhất.
- **Ghi ngày** công bố hoặc thu thập trong output có cấu trúc (số 2023 khác 2025 có thể chỉ là thay đổi theo thời gian).
- Báo cáo có **phần riêng** cho phát hiện đã vững và phát hiện còn tranh cãi.
- **Citations** của API gắn nhận định với đoạn trích và vị trí. Nó **không** xử lý chuyện hai nguồn vênh nhau, và **không** ghi ngày.

---

## 10 quy tắc chọn đáp án

1. **Đọc kỹ câu khách nói.** Có đòi gặp người không? Có thì chuyển ngay, mọi đáp án "thử giải quyết trước" đều sai.
2. **Tìm chữ "đang chờ"** (chặn merge, thời gian thực, cảnh báo trong N phút). Có thì gọi đồng bộ, không có thì Batch.
3. **Sửa đúng gốc, cách nhẹ nhất trước.** Loại các đáp án "làm to": model lớn hơn, context dài hơn, classifier riêng, fine-tune, pipeline phụ, vector database.
4. **Việc bắt buộc thì chặn bằng code**: hook, `permissions.deny`, kiểm tra ở tầng điều phối. Không chỉ dặn trong prompt.
5. **Không dùng tín hiệu không đáng tin**: cảm xúc khách, điểm tự tin tự báo, số lượt, lấy mẫu ngẫu nhiên khi năng lực duyệt có hạn.
6. **Không giấu thông tin**: trả rỗng khi lỗi, chọn bừa một trong hai giá trị mâu thuẫn, ép điền field mà nguồn không có.
7. **Retry phải có thông tin mới** (lỗi cụ thể). Không retry mù, không retry khi nguồn thiếu thông tin.
8. **Không đẩy việc sang người dùng hay dev** (bắt chia nhỏ PR, bảo khách gửi từng yêu cầu).
9. **Chọn theo tên trong đề**: `any`/`tool`, 2–4 ví dụ, `Task`, `/memory`, Batch không chạy tool.
10. **Không chọn tính năng không có thật**: `CLAUDE_HEADLESS`, `--batch`, `/test`, `.claude/config.json` có mảng `commands`.
