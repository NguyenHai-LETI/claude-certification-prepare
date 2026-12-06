---
title: "CCAO-F · Bản mới v1.1 (từ 07/12/2026)"
exams: [CCAO-F]
---

# CCAO-F · Bản mới v1.1 (từ 07/12/2026)

- Nguồn: https://thoinao.vercel.app/study/ccao-f-v11 (bản mới, Exam Guide v1.1). Tiếng Việt do trang viết sẵn.
- Crawl ngày 2026-12-06. 30 câu (bỏ 2 câu thuộc bản cũ).
- Trọng số domain theo blueprint: D1 Task Definition and Prompting (15%); D2 Output Evaluation and Quality Control (20%); D3 Capability, Model, and Context Selection (15%); D4 Workflow Design and Integration (18%); D5 Configuration and Knowledge Management (15%); D6 Responsible Use, Data Protection, and Governance (17%).
- Câu đánh dấu "mẫu" là câu mẫu trong Exam Guide chính thức.

### Câu 1 (chọn 1) · D1

A finance analyst asks Claude: “Summarize this report.” and attaches a 30-page quarterly report. The summary is accurate but generic, and it misses what the CFO cares about: cash runway and the three largest cost overruns, in a half-page format for a board pre-read. What is the best next step?

> Một chuyên viên tài chính yêu cầu Claude: “Tóm tắt báo cáo này.” và đính kèm báo cáo quý dài 30 trang. Bản tóm tắt chính xác nhưng chung chung, bỏ qua những gì CFO quan tâm: thời gian tồn tại của dòng tiền (cash runway) và ba khoản vượt chi lớn nhất, trong định dạng nửa trang để gửi trước cho hội đồng quản trị. Bước tiếp theo tốt nhất là gì?

- A. Rewrite the request to state the audience (the board), the purpose (pre-read), the priorities (cash runway, top three cost overruns), and the format (half a page with headline figures first).
  - _Viết lại yêu cầu, nêu rõ người đọc (hội đồng quản trị), mục đích (tài liệu đọc trước), ưu tiên (cash runway, ba khoản vượt chi lớn nhất) và định dạng (nửa trang, số liệu chính lên đầu)._
- B. Regenerate the same prompt several times and pick the best version.
  - _Tạo lại với cùng prompt nhiều lần rồi chọn bản tốt nhất._
- C. Switch to the most capable model so that it can infer what the CFO wants.
  - _Chuyển sang model mạnh nhất để nó tự suy ra CFO muốn gì._
- D. Ask Claude to make the summary “more detailed.”
  - _Yêu cầu Claude làm bản tóm tắt “chi tiết hơn”._

**Đáp án: A**

The output was generic because the request was underspecified: Claude did not know the audience, purpose, priorities, or format, which is context it does not have by default. Supplying it produces a first response fit for purpose. Regenerating (B) repeats the same gap. A stronger model (C) cannot guess unstated priorities. “More detailed” (D) moves away from the half-page requirement.

> Kết quả chung chung vì yêu cầu thiếu thông tin: Claude không biết người đọc, mục đích, ưu tiên hay định dạng, những thông tin mà mặc định nó không có. Cung cấp những điều đó sẽ cho ra phản hồi đầu tiên đúng mục đích. Tạo lại (B) vẫn lặp lại chỗ thiếu đó. Model mạnh hơn (C) không thể đoán được những ưu tiên chưa được nói ra. “Chi tiết hơn” (D) đi ngược yêu cầu nửa trang.

### Câu 2 (chọn 1) · D1

A strategy lead asks Claude in a single message to produce a complete 25-page market-entry plan covering market sizing, competitor analysis, pricing, go-to-market, and risks. The result is shallow in every section. Which approach is most likely to produce a usable plan?

> Một trưởng nhóm chiến lược yêu cầu Claude trong một tin nhắn duy nhất tạo một kế hoạch thâm nhập thị trường hoàn chỉnh dài 25 trang, gồm quy mô thị trường, phân tích đối thủ, định giá, chiến lược tiếp cận thị trường và rủi ro. Kết quả hời hợt ở mọi phần. Cách nào nhiều khả năng tạo ra kế hoạch dùng được nhất?

- A. Ask for the same plan again but specify that it should be 50 pages long.
  - _Yêu cầu lại kế hoạch đó nhưng chỉ định dài 50 trang._
- B. Break the work into stages in a Project: agree an outline first, develop each section in its own request with the relevant sources, and review each section before building on it.
  - _Chia công việc thành các giai đoạn trong một Project: thống nhất dàn ý trước, phát triển từng phần trong một yêu cầu riêng kèm nguồn liên quan, và rà soát từng phần trước khi làm tiếp._
- C. Paste all the source material into one message and ask Claude to “be thorough.”
  - _Dán toàn bộ tài liệu nguồn vào một tin nhắn và yêu cầu Claude “làm thật kỹ”._
- D. Ask Claude to write each section in a separate new chat without sharing the outline.
  - _Yêu cầu Claude viết từng phần trong các cuộc chat mới riêng biệt mà không chia sẻ dàn ý._

**Đáp án: B**

A deliverable this large and multifaceted is better decomposed: an agreed outline, section-by-section work with the right sources, and validation checkpoints between steps. A Project keeps the shared context and files available across the stages. Asking for more length (A) or thoroughness (C) does not fix the structure. Separate chats without the outline (D) produce sections that do not fit together.

> Một sản phẩm lớn và nhiều khía cạnh như vậy nên được chia nhỏ: thống nhất dàn ý, làm từng phần với đúng nguồn, và có điểm kiểm tra giữa các bước. Project giữ context và tài liệu dùng chung qua các giai đoạn. Đòi dài hơn (A) hoặc kỹ hơn (C) không sửa được cấu trúc. Các cuộc chat riêng không có dàn ý (D) tạo ra các phần không khớp với nhau.

### Câu 3 (chọn 1) · D1

A UK-based marketing coordinator asks Claude to draft a price list announcement. The draft uses US spelling and shows prices in dollars, although every source document uses pounds sterling. What is the most accurate diagnosis?

> Một điều phối viên marketing ở Anh yêu cầu Claude soạn thông báo bảng giá. Bản nháp dùng chính tả kiểu Mỹ và hiển thị giá bằng đô la, dù mọi tài liệu nguồn đều dùng bảng Anh. Chẩn đoán nào chính xác nhất?

- A. Claude is unreliable for pricing content and should not be used for it.
  - _Claude không đáng tin cậy cho nội dung về giá và không nên dùng cho việc này._
- B. A specification gap: the request lacked explicit constraints on locale, spelling, and currency, so add them to the prompt (or the Project instructions if this recurs).
  - _Thiếu đặc tả: yêu cầu không có ràng buộc rõ ràng về khu vực, chính tả và đơn vị tiền tệ, nên cần thêm vào prompt (hoặc vào Project instructions nếu việc này lặp lại)._
- C. The source documents were too long, so Claude ignored them.
  - _Tài liệu nguồn quá dài nên Claude đã bỏ qua chúng._
- D. The model tier is too small; a larger model would always detect the locale.
  - _Model tier quá nhỏ; model lớn hơn sẽ luôn nhận ra khu vực._

**Đáp án: B**

Attributing a deficiency to its specification gap is the core diagnostic skill. Locale, spelling, and currency were never stated, so Claude fell back to defaults; an explicit constraint fixes it, and recurring requirements belong in persistent instructions. Abandoning the tool (A), blaming document length (C), or blaming model size (D) misattributes the cause.

> Quy một thiếu sót về đúng chỗ thiếu đặc tả là kỹ năng chẩn đoán cốt lõi. Khu vực, chính tả và tiền tệ chưa bao giờ được nêu, nên Claude dùng mặc định; một ràng buộc rõ ràng sẽ sửa được, và các yêu cầu lặp lại nên nằm trong chỉ dẫn lâu dài. Bỏ công cụ (A), đổ lỗi cho độ dài tài liệu (C) hay kích thước model (D) đều quy sai nguyên nhân.

### Câu 4 (chọn 1) · D1

After 70 back-and-forth messages revising a policy document, Claude’s latest drafts mix requirements the team dropped an hour ago with the new ones. What should the user do?

> Sau 70 tin nhắn qua lại để chỉnh sửa một tài liệu chính sách, các bản nháp mới nhất của Claude trộn lẫn những yêu cầu nhóm đã bỏ từ một giờ trước với các yêu cầu mới. Người dùng nên làm gì?

- A. Keep going and correct each mistake as it appears.
  - _Tiếp tục và sửa từng lỗi khi nó xuất hiện._
- B. Start a new chat with a consolidated brief: the current requirements, the latest good draft, and what was explicitly dropped.
  - _Mở cuộc chat mới với một bản tóm tắt tổng hợp: các yêu cầu hiện tại, bản nháp tốt gần nhất, và những gì đã bị bỏ một cách rõ ràng._
- C. Ask Claude to “forget everything before message 50.”
  - _Yêu cầu Claude “quên mọi thứ trước tin nhắn thứ 50”._
- D. Switch to a faster model so that revisions come back sooner.
  - _Chuyển sang model nhanh hơn để bản chỉnh sửa trả về sớm hơn._

**Đáp án: B**

Long, contradictory conversations carry superseded instructions that keep resurfacing. Knowing when to restart is part of prompt iteration: a fresh chat seeded with a clean, consolidated brief removes the conflicting history. Patching each mistake (A) keeps the conflict in context. Asking Claude to forget (C) does not remove the earlier messages. Speed (D) does not address the cause.

> Các cuộc hội thoại dài và mâu thuẫn mang theo những chỉ dẫn đã lỗi thời nhưng cứ xuất hiện lại. Biết khi nào nên bắt đầu lại là một phần của việc lặp prompt: một cuộc chat mới với bản tóm tắt gọn, tổng hợp sẽ loại bỏ lịch sử mâu thuẫn. Vá từng lỗi (A) vẫn giữ mâu thuẫn trong context. Bảo Claude quên (C) không xoá được các tin nhắn cũ. Tốc độ (D) không xử lý nguyên nhân.

### Câu 5 (chọn 1) · D1

A product manager asks Claude for “the best tagline” for a new feature and gets one safe, bland line. What prompting strategy fits this kind of creative task better?

> Một product manager yêu cầu Claude đưa ra “câu tagline hay nhất” cho một tính năng mới và nhận được một câu an toàn, nhạt nhẽo. Chiến lược prompt nào phù hợp hơn với loại tác vụ sáng tạo này?

- A. Ask for many varied options in different tones, give the audience and brand constraints, then narrow down and refine the strongest ones.
  - _Yêu cầu nhiều phương án đa dạng với các giọng điệu khác nhau, cung cấp người đọc mục tiêu và ràng buộc thương hiệu, rồi thu hẹp và tinh chỉnh các phương án tốt nhất._
- B. Ask the same question again with “please be creative.”
  - _Hỏi lại câu đó kèm “hãy sáng tạo nhé”._
- C. Ask Claude to explain why its tagline is the best.
  - _Yêu cầu Claude giải thích vì sao tagline của nó là hay nhất._
- D. Use the same strict, single-answer format that works for data extraction.
  - _Dùng định dạng nghiêm ngặt, một đáp án duy nhất như khi trích xuất dữ liệu._

**Đáp án: A**

Prompting strategy differs by task type. Creative work benefits from divergence (many options, varied styles, clear constraints) followed by convergence through selection and refinement. A vague “be creative” (B) adds little. Asking for a justification (C) defends one option instead of exploring. A single-answer extraction format (D) suits factual tasks, not ideation.

> Chiến lược prompt khác nhau theo loại tác vụ. Việc sáng tạo được lợi từ giai đoạn mở rộng (nhiều phương án, phong cách đa dạng, ràng buộc rõ ràng) rồi thu hẹp bằng cách chọn lọc và tinh chỉnh. “Hãy sáng tạo” chung chung (B) không thêm được bao nhiêu. Yêu cầu giải thích (C) chỉ bảo vệ một phương án thay vì khám phá. Định dạng một đáp án như trích xuất (D) hợp với tác vụ dữ kiện, không hợp với việc lên ý tưởng.

### Câu 6 (chọn 1) · D2 · mẫu

A marketing manager asks Claude to draft a one-page competitive brief for a client meeting tomorrow, uploading two internal research PDFs as source material. The draft reads well and includes three market-share percentages with named analyst-firm citations, a quotation attributed to a competitor’s CEO, and a summary of the client’s own product line. The manager has not yet opened the PDFs. Which action should the manager take before the brief goes to the client?

> Một marketing manager yêu cầu Claude soạn bản tóm tắt cạnh tranh một trang cho buổi gặp khách hàng ngày mai, upload hai file PDF nghiên cứu nội bộ làm tài liệu nguồn. Bản nháp viết tốt và có ba tỉ lệ thị phần kèm trích dẫn tên công ty phân tích, một câu trích dẫn được cho là của CEO đối thủ, và phần tóm tắt dòng sản phẩm của chính khách hàng. Manager chưa mở hai file PDF. Manager nên làm gì trước khi gửi bản tóm tắt cho khách hàng?

- A. Send the brief as drafted; the named analyst citations and the uploaded source material make the figures trustworthy enough for a first meeting, and the client can request corrections.
  - _Gửi bản tóm tắt như đã soạn; các trích dẫn có tên công ty phân tích và tài liệu nguồn đã upload khiến số liệu đủ tin cậy cho buổi gặp đầu tiên, và khách hàng có thể yêu cầu sửa._
- B. Check each cited percentage and the CEO quotation against the uploaded PDFs or an authoritative source, and remove or flag anything that cannot be confirmed.
  - _Đối chiếu từng tỉ lệ được trích dẫn và câu nói của CEO với các file PDF đã upload hoặc một nguồn có thẩm quyền, và xoá hoặc đánh dấu những gì không xác nhận được._
- C. Ask Claude to confirm that all figures and quotations in the brief are accurate and to add a note stating that the content has been verified.
  - _Yêu cầu Claude xác nhận mọi số liệu và trích dẫn trong bản tóm tắt là chính xác và thêm ghi chú rằng nội dung đã được kiểm chứng._
- D. Delete every number and quotation from the brief so that nothing in it can be wrong, and present the qualitative summary alone.
  - _Xoá mọi con số và trích dẫn khỏi bản tóm tắt để không có gì sai, và chỉ trình bày phần tóm tắt định tính._

**Đáp án: B**

Official sample (Exam Guide v1.1). Precise figures with named citations and an attributed quotation are exactly the pattern in which fabricated or confidently invented detail appears, and the brief is an external deliverable for which the manager remains accountable. Independent verification against the uploaded sources or an authoritative source separates verified claims from unverified ones. Sending unchecked (A) relies on the presence of citations rather than their accuracy; asking Claude to confirm its own output (C) is not independent confirmation; stripping every specific (D) discards value without distinguishing what is supported.

> Câu mẫu chính thức (Exam Guide v1.1). Số liệu chính xác kèm trích dẫn có tên và câu nói được gán cho một người chính là kiểu nội dung dễ bị bịa ra một cách tự tin, và bản tóm tắt là sản phẩm gửi ra ngoài mà manager phải chịu trách nhiệm. Kiểm chứng độc lập với tài liệu đã upload hoặc nguồn có thẩm quyền giúp tách thông tin đã xác minh khỏi thông tin chưa xác minh. Gửi đi không kiểm tra (A) dựa vào việc có trích dẫn thay vì trích dẫn có đúng không; bảo Claude tự xác nhận output của nó (C) không phải xác nhận độc lập; xoá mọi chi tiết (D) làm mất giá trị mà không phân biệt được cái gì có căn cứ.

### Câu 7 (chọn 1) · D2

A support lead asks Claude to draft a reply to a customer about the refund policy, attaching the official policy document. The draft is clear and polite and matches the policy, except that it states a 45-day refund window where the policy says 30 days. How should the draft be classified?

> Một trưởng nhóm hỗ trợ yêu cầu Claude soạn thư trả lời khách hàng về chính sách hoàn tiền, đính kèm tài liệu chính sách chính thức. Bản nháp rõ ràng, lịch sự và khớp với chính sách, ngoại trừ việc ghi thời hạn hoàn tiền 45 ngày trong khi chính sách ghi 30 ngày. Bản nháp nên được phân loại thế nào?

- A. Ready to use, since the tone and structure are correct and the customer will rarely check the exact number.
  - _Dùng được ngay, vì giọng điệu và cấu trúc đã đúng và khách hàng hiếm khi kiểm tra con số chính xác._
- B. Requires revision: correct the refund window to match the policy, then send.
  - _Cần chỉnh sửa: sửa thời hạn hoàn tiền cho khớp chính sách rồi mới gửi._
- C. Unusable: discard it and write the reply from scratch without Claude.
  - _Không dùng được: bỏ đi và tự viết lại từ đầu không dùng Claude._
- D. Ready to use, because it was generated from the official policy document.
  - _Dùng được ngay, vì nó được tạo từ tài liệu chính sách chính thức._

**Đáp án: B**

Evaluating fitness for purpose means checking the output against its source. The draft is mostly correct but contains a factual error that would create a commitment the company does not offer, so it needs a targeted revision before it goes out. Sending it as is (A, D) passes on the error; having a source attached does not guarantee every detail matches it. Discarding it entirely (C) wastes a draft that needs only one fix.

> Đánh giá mức độ phù hợp nghĩa là đối chiếu output với nguồn. Bản nháp gần như đúng nhưng có một lỗi dữ kiện tạo ra cam kết mà công ty không đưa ra, nên cần sửa đúng chỗ trước khi gửi. Gửi nguyên trạng (A, D) sẽ truyền lỗi đi; có đính kèm nguồn không đảm bảo mọi chi tiết đều khớp với nguồn. Bỏ hẳn (C) lãng phí một bản nháp chỉ cần sửa một chỗ.

### Câu 8 (chọn 1) · D2

Claude’s research summary for a policy memo cites “a 2024 Harvard study (Lee et al.) showing a 37% productivity gain,” with a journal name. A quick search finds no such study, author, or figure. What should the analyst do?

> Bản tóm tắt nghiên cứu của Claude cho một bản ghi nhớ chính sách trích dẫn “một nghiên cứu năm 2024 của Harvard (Lee và cộng sự) cho thấy năng suất tăng 37%”, kèm tên tạp chí. Tìm kiếm nhanh không thấy nghiên cứu, tác giả hay con số nào như vậy. Chuyên viên phân tích nên làm gì?

- A. Keep the citation but soften the wording to “studies suggest.”
  - _Giữ trích dẫn nhưng làm mềm cách diễn đạt thành “các nghiên cứu cho thấy”._
- B. Treat the citation as unsupported: remove it or replace it with a verified source, and check the summary’s other specific claims the same way.
  - _Coi trích dẫn là không có căn cứ: xoá đi hoặc thay bằng nguồn đã kiểm chứng, và kiểm tra các khẳng định cụ thể khác trong bản tóm tắt theo cách tương tự._
- C. Ask Claude whether the study is real and keep it if Claude says yes.
  - _Hỏi Claude nghiên cứu đó có thật không và giữ lại nếu Claude nói có._
- D. Keep it, because a specific journal name indicates the citation is real.
  - _Giữ lại, vì có tên tạp chí cụ thể chứng tỏ trích dẫn là thật._

**Đáp án: B**

A precise, confident citation that cannot be found is a classic sign of fabrication. The right response is to treat it as unsupported, replace or remove it, and apply the same source checking to the rest of the output, since one fabricated detail suggests others may exist. Softening the wording (A) still relies on a claim with no basis. Asking Claude to vouch for its own output (C) is not independent verification. Specificity (D) is not evidence.

> Một trích dẫn chính xác, tự tin nhưng không tìm thấy là dấu hiệu điển hình của nội dung bịa đặt. Cách xử lý đúng là coi nó không có căn cứ, thay thế hoặc xoá đi, và kiểm tra nguồn tương tự cho phần còn lại, vì một chi tiết bịa đặt gợi ý rằng có thể còn những chi tiết khác. Làm mềm cách diễn đạt (A) vẫn dựa vào một khẳng định không có cơ sở. Bảo Claude tự bảo đảm cho output của nó (C) không phải kiểm chứng độc lập. Sự cụ thể (D) không phải bằng chứng.

### Câu 9 (chọn 1) · D2

A team uses Claude for two outputs this week: (1) a list of brainstormed names for an internal hackathon, and (2) revenue figures and growth projections for the board’s quarterly deck. How should review depth differ?

> Tuần này một nhóm dùng Claude cho hai output: (1) danh sách tên gợi ý cho một cuộc thi hackathon nội bộ, và (2) số liệu doanh thu và dự báo tăng trưởng cho slide báo cáo quý gửi hội đồng quản trị. Mức độ rà soát nên khác nhau thế nào?

- A. Review both identically with full independent verification.
  - _Rà soát cả hai như nhau với kiểm chứng độc lập đầy đủ._
- B. Light review for the internal brainstorm; independent verification of every figure against source systems and accountable human sign-off for the board deck.
  - _Rà soát nhẹ cho danh sách brainstorm nội bộ; kiểm chứng độc lập từng con số với hệ thống nguồn và có người chịu trách nhiệm ký duyệt cho slide gửi hội đồng quản trị._
- C. No review for either, since both were generated from company data.
  - _Không cần rà soát cái nào, vì cả hai đều được tạo từ dữ liệu công ty._
- D. Full review for the brainstorm, since it will be seen by more employees, and light review for the board deck.
  - _Rà soát kỹ danh sách brainstorm vì nhiều nhân viên sẽ thấy, và rà soát nhẹ slide gửi hội đồng quản trị._

**Đáp án: B**

Review depth should follow the consequence of error and the accountability attached to the output. A wrong hackathon name costs nothing, while wrong board figures can mislead governance decisions, so they need independent verification and an accountable human reviewer. Uniform maximum review (A) wastes effort, no review (C) is unsafe, and option D inverts the risk.

> Mức độ rà soát nên theo hậu quả nếu sai và trách nhiệm gắn với output. Một tên hackathon sai không gây thiệt hại gì, còn số liệu sai gửi hội đồng quản trị có thể làm sai lệch quyết định quản trị, nên cần kiểm chứng độc lập và có người chịu trách nhiệm rà soát. Rà soát tối đa cho mọi thứ (A) lãng phí công sức, không rà soát (C) là không an toàn, còn phương án D đảo ngược mức độ rủi ro.

### Câu 10 (chọn 1) · D2

An operations manager needs the exact total of late-delivery penalties across a 6,000-row spreadsheet, broken down by supplier, for an invoice dispute. Which approach is most appropriate?

> Một quản lý vận hành cần tổng chính xác các khoản phạt giao hàng trễ trong một bảng tính 6.000 dòng, chia theo từng nhà cung cấp, để giải quyết tranh chấp hoá đơn. Cách nào phù hợp nhất?

- A. Paste the spreadsheet into the chat and ask Claude to add up the figures in its response.
  - _Dán bảng tính vào chat và yêu cầu Claude cộng các con số ngay trong phản hồi._
- B. Upload the file and have Claude compute the totals with code execution, then spot-check a few suppliers against the source.
  - _Upload file và để Claude tính tổng bằng code execution, sau đó kiểm tra ngẫu nhiên vài nhà cung cấp với dữ liệu gốc._
- C. Ask Claude to estimate the totals based on a sample of 100 rows.
  - _Yêu cầu Claude ước tính tổng dựa trên mẫu 100 dòng._
- D. Ask Claude to write a narrative summary of which suppliers were late most often.
  - _Yêu cầu Claude viết một đoạn tóm tắt về những nhà cung cấp hay giao trễ nhất._

**Đáp án: B**

Computation that must be exact belongs in code-executed analysis, which calculates rather than predicts the numbers; a spot-check against the source confirms the setup. Arithmetic over thousands of rows in a free-text response (A) is error-prone. An estimate (C) is unacceptable in a dispute. A narrative (D) does not produce the required totals.

> Những phép tính phải chính xác tuyệt đối nên được làm bằng phân tích có chạy code, vì code tính toán thật chứ không dự đoán con số; kiểm tra ngẫu nhiên với dữ liệu gốc xác nhận cách thiết lập là đúng. Cộng hàng nghìn dòng trong một phản hồi văn bản (A) dễ sai. Một con số ước tính (C) không chấp nhận được trong tranh chấp. Một đoạn tóm tắt (D) không cho ra các tổng cần thiết.

### Câu 11 (chọn 1) · D2

Claude produced a detailed technical analysis of a system outage for the engineering team. The COO now wants to understand it before a customer call in an hour. What is the best way to adapt the output?

> Claude đã tạo một bản phân tích kỹ thuật chi tiết về sự cố hệ thống cho nhóm kỹ sư. COO giờ muốn hiểu nó trước cuộc gọi với khách hàng trong một giờ nữa. Cách tốt nhất để điều chỉnh output là gì?

- A. Forward the technical analysis unchanged so that nothing is lost.
  - _Chuyển tiếp nguyên bản phân tích kỹ thuật để không mất thông tin nào._
- B. Ask Claude to rewrite it for the COO: plain language, lead with customer impact, cause, and what is being done, with the key facts preserved and checked against the original.
  - _Yêu cầu Claude viết lại cho COO: ngôn ngữ dễ hiểu, mở đầu bằng ảnh hưởng tới khách hàng, nguyên nhân và những gì đang được làm, giữ nguyên các dữ kiện chính và đối chiếu với bản gốc._
- C. Ask Claude to shorten the analysis to 50 words.
  - _Yêu cầu Claude rút gọn bản phân tích còn 50 từ._
- D. Convert the analysis into a spreadsheet of error codes.
  - _Chuyển bản phân tích thành bảng tính các mã lỗi._

**Đáp án: B**

Output adaptation fits the content to its audience and channel. An executive preparing for a customer call needs impact, cause, and remediation in plain language, while the facts stay accurate, so checking the rewrite against the original matters. The raw analysis (A) is the wrong register. An arbitrary word limit (C) may drop essential facts. Error codes (D) suit engineers, not this audience.

> Điều chỉnh output là làm cho nội dung phù hợp với người đọc và kênh truyền tải. Một lãnh đạo chuẩn bị cho cuộc gọi với khách hàng cần biết ảnh hưởng, nguyên nhân và biện pháp khắc phục bằng ngôn ngữ dễ hiểu, trong khi dữ kiện vẫn phải chính xác, nên việc đối chiếu bản viết lại với bản gốc là quan trọng. Bản phân tích thô (A) sai văn phong. Giới hạn số từ tuỳ tiện (C) có thể làm mất dữ kiện cần thiết. Mã lỗi (D) hợp với kỹ sư, không hợp với người đọc này.

### Câu 12 (chọn 1) · D3

A business-development manager needs a comparison of three competitors’ recently announced pricing changes, with links to the sources, for a meeting tomorrow. Which Claude capability fits best?

> Một quản lý phát triển kinh doanh cần so sánh các thay đổi giá vừa được công bố của ba đối thủ, kèm link tới nguồn, cho cuộc họp ngày mai. Năng lực nào của Claude phù hợp nhất?

- A. A regular chat relying on Claude’s training knowledge.
  - _Một cuộc chat thông thường dựa vào kiến thức huấn luyện của Claude._
- B. Research, which searches current sources and returns a report with citations to check.
  - _Research, tính năng tìm kiếm các nguồn hiện hành và trả về báo cáo có trích dẫn để kiểm tra._
- C. An Artifact containing a pricing table typed from memory.
  - _Một Artifact chứa bảng giá được gõ từ trí nhớ._
- D. Memory, so Claude remembers the competitors for next time.
  - _Memory, để Claude nhớ các đối thủ cho lần sau._

**Đáp án: B**

The task needs recent information and verifiable sources, which is what research provides: it gathers current material and cites it so the manager can check claims before the meeting. Training knowledge (A, C) may be out of date for recent announcements. Memory (D) stores user context; it does not retrieve new information.

> Tác vụ cần thông tin mới và nguồn kiểm chứng được, đó chính là thứ Research cung cấp: nó thu thập tài liệu hiện hành và trích dẫn để manager kiểm tra các khẳng định trước cuộc họp. Kiến thức huấn luyện (A, C) có thể đã lỗi thời với các thông báo gần đây. Memory (D) lưu context của người dùng; nó không truy xuất thông tin mới.

### Câu 13 (chọn 1) · D3

An analyst has two tasks: (1) reformat 300 short product descriptions into a fixed template, and (2) assess risks in a complex 80-page partnership contract for the legal team. Which model and effort choice is best justified?

> Một chuyên viên phân tích có hai việc: (1) định dạng lại 300 mô tả sản phẩm ngắn theo một template cố định, và (2) đánh giá rủi ro trong một hợp đồng đối tác phức tạp dài 80 trang cho nhóm pháp lý. Lựa chọn model và mức effort nào có cơ sở nhất?

- A. The most capable model at the highest effort for both, to be safe.
  - _Model mạnh nhất với effort cao nhất cho cả hai, cho chắc ăn._
- B. A faster, lower-cost model at low effort for the reformatting; the most capable model with higher effort for the contract risk assessment.
  - _Model nhanh, chi phí thấp với effort thấp cho việc định dạng lại; model mạnh nhất với effort cao hơn cho việc đánh giá rủi ro hợp đồng._
- C. The fastest model for both, since speed matters most.
  - _Model nhanh nhất cho cả hai, vì tốc độ quan trọng nhất._
- D. The most capable model for the reformatting, because there are more items, and a faster model for the contract.
  - _Model mạnh nhất cho việc định dạng lại vì có nhiều mục hơn, và model nhanh hơn cho hợp đồng._

**Đáp án: B**

Match the tier and effort to task complexity and stakes. Simple, repetitive formatting is well within a faster, cheaper model’s ability, and that is the right choice; complex, high-stakes legal analysis warrants the most capable model and more reasoning effort. Using the top tier everywhere (A) adds cost and time without benefit, the fastest everywhere (C) risks quality where it matters, and option D inverts the logic.

> Hãy chọn tier và effort theo độ phức tạp và mức độ hệ trọng của tác vụ. Việc định dạng đơn giản, lặp lại nằm gọn trong khả năng của model nhanh, rẻ, và đó là lựa chọn đúng; phân tích pháp lý phức tạp, hệ trọng cần model mạnh nhất và nhiều effort suy luận hơn. Dùng tier cao nhất mọi nơi (A) tốn chi phí và thời gian mà không có lợi, dùng model nhanh nhất mọi nơi (C) gây rủi ro chất lượng ở chỗ quan trọng, còn phương án D đảo ngược logic.

### Câu 14 (chọn 1) · D3

A consultant uses Claude with memory turned on for client work. She now wants to ask a one-off question about a sensitive personal medical matter and does not want it to influence future conversations or be saved to memory. What should she use?

> Một chuyên gia tư vấn dùng Claude với memory được bật cho công việc với khách hàng. Cô ấy giờ muốn hỏi một câu riêng lẻ về một vấn đề y tế cá nhân nhạy cảm và không muốn nó ảnh hưởng đến các cuộc hội thoại sau hay được lưu vào memory. Cô ấy nên dùng gì?

- A. A normal chat, then ask Claude not to remember it.
  - _Một cuộc chat bình thường, rồi bảo Claude đừng nhớ._
- B. An incognito chat, which is not saved to chat history or used for memory.
  - _Một cuộc chat ẩn danh (incognito), không được lưu vào lịch sử chat và không được dùng cho memory._
- C. A Project dedicated to medical questions.
  - _Một Project dành riêng cho các câu hỏi y tế._
- D. Her client Project, since it already has memory scoped to it.
  - _Project của khách hàng, vì nó đã có memory được giới hạn trong đó._

**Đáp án: B**

Incognito chats exist for exactly this: conversations that should not be saved to history or feed memory. Asking Claude to forget (A) is not a reliable control over what is stored. A dedicated Project (C) still persists the conversation and may build memory. Using the client Project (D) mixes personal and client contexts.

> Chat ẩn danh tồn tại chính cho trường hợp này: những cuộc hội thoại không nên được lưu vào lịch sử hay đưa vào memory. Bảo Claude quên (A) không phải cách kiểm soát đáng tin cậy những gì được lưu. Một Project riêng (C) vẫn lưu cuộc hội thoại và có thể tạo memory. Dùng Project của khách hàng (D) trộn lẫn context cá nhân và khách hàng.

### Câu 15 (chọn 1) · D3

For three weeks, a product manager has started each day by pasting the same product spec, style guide, and background into a new chat before working on release documentation. What is the better setup?

> Suốt ba tuần, một product manager bắt đầu mỗi ngày bằng việc dán cùng một bản đặc tả sản phẩm, hướng dẫn văn phong và thông tin nền vào một cuộc chat mới trước khi làm tài liệu phát hành. Cách thiết lập nào tốt hơn?

- A. Keep one endless chat open so that nothing has to be pasted again.
  - _Giữ một cuộc chat kéo dài mãi để không phải dán lại gì._
- B. Create a Project with the spec and style guide as knowledge and the recurring guidance as Project instructions, and start each task as a new chat in the Project.
  - _Tạo một Project với bản đặc tả và hướng dẫn văn phong làm knowledge, các hướng dẫn lặp lại làm Project instructions, và bắt đầu mỗi việc bằng một chat mới trong Project._
- C. Rely on memory to recall the full spec each day.
  - _Dựa vào memory để nhớ toàn bộ bản đặc tả mỗi ngày._
- D. Shorten the spec so it is faster to paste.
  - _Rút gọn bản đặc tả để dán nhanh hơn._

**Đáp án: B**

Multi-session work with stable reference material is what Projects are for: the knowledge and instructions persist, and each new chat starts clean but grounded. One endless chat (A) accumulates noise. Memory (C) captures useful facts and preferences, not complete reference documents. Shortening the spec (D) loses information.

> Công việc kéo dài nhiều phiên với tài liệu tham khảo ổn định chính là lý do Project tồn tại: knowledge và instructions được giữ lại, mỗi chat mới bắt đầu sạch sẽ nhưng vẫn có nền tảng. Một cuộc chat kéo dài mãi (A) tích tụ nhiễu. Memory (C) ghi nhận các thông tin và sở thích hữu ích, không phải toàn bộ tài liệu tham khảo. Rút gọn bản đặc tả (D) làm mất thông tin.

### Câu 16 (chọn 1) · D4

A planning lead must produce a recommendation on whether to open a second warehouse. The inputs are stakeholder interviews, public data on regional demand, and three years of internal shipment data. Which workflow uses Claude most effectively across the deliverable?

> Một trưởng nhóm kế hoạch phải đưa ra khuyến nghị có nên mở kho hàng thứ hai không. Đầu vào gồm phỏng vấn các bên liên quan, dữ liệu công khai về nhu cầu theo khu vực, và dữ liệu vận chuyển nội bộ ba năm. Workflow nào dùng Claude hiệu quả nhất xuyên suốt sản phẩm này?

- A. Ask Claude in one message to recommend yes or no based on general knowledge of logistics.
  - _Hỏi Claude trong một tin nhắn để khuyến nghị có hay không dựa trên kiến thức chung về logistics._
- B. Clarify the decision criteria from the interviews, use research with cited sources for regional demand, analyze the shipment data with code execution, then synthesize into a recommendation that the lead verifies before presenting.
  - _Làm rõ tiêu chí quyết định từ các buổi phỏng vấn, dùng Research có trích nguồn cho nhu cầu khu vực, phân tích dữ liệu vận chuyển bằng code execution, rồi tổng hợp thành khuyến nghị để trưởng nhóm kiểm chứng trước khi trình bày._
- C. Paste the shipment data into a chat and ask for a recommendation without the interviews.
  - _Dán dữ liệu vận chuyển vào chat và yêu cầu khuyến nghị mà không cần các buổi phỏng vấn._
- D. Ask Claude to write a persuasive memo in favor of the new warehouse.
  - _Yêu cầu Claude viết một bản ghi nhớ thuyết phục ủng hộ kho hàng mới._

**Đáp án: B**

An end-to-end deliverable uses the right capability at each stage: requirements analysis to define what matters, research with citations for external facts, code execution for exact data analysis, and synthesis into an actionable plan with human verification. A one-shot opinion (A) ignores the evidence. Skipping the interviews (C) loses the decision criteria. A one-sided memo (D) presumes the answer.

> Một sản phẩm đầu-cuối dùng đúng năng lực ở mỗi giai đoạn: phân tích yêu cầu để xác định điều gì quan trọng, Research có trích dẫn cho dữ kiện bên ngoài, code execution cho phân tích dữ liệu chính xác, và tổng hợp thành kế hoạch hành động có con người kiểm chứng. Hỏi ý kiến một lần (A) bỏ qua bằng chứng. Bỏ các buổi phỏng vấn (C) mất tiêu chí quyết định. Bản ghi nhớ một chiều (D) mặc định sẵn câu trả lời.

### Câu 17 (chọn 1) · D4

A customer-care team is redesigning complaint handling with Claude. The steps are: categorize incoming complaints, draft responses, approve goodwill credits above $200, and respond to complaints involving a bereavement. Which assignment best applies Delegation criteria?

> Một nhóm chăm sóc khách hàng đang thiết kế lại quy trình xử lý khiếu nại với Claude. Các bước gồm: phân loại khiếu nại đến, soạn phản hồi, phê duyệt khoản bồi thường thiện chí trên 200 USD, và phản hồi các khiếu nại liên quan đến người có tang. Cách phân công nào áp dụng tốt nhất tiêu chí Delegation?

- A. Claude executes all four steps, with a weekly audit.
  - _Claude thực hiện cả bốn bước, có kiểm tra hằng tuần._
- B. Categorization: AI-executed. Drafting: AI-executed and human-reviewed. Credits above $200: human-retained. Bereavement responses: human-retained, optionally with a Claude draft as a starting point.
  - _Phân loại: AI thực hiện. Soạn phản hồi: AI thực hiện, con người rà soát. Bồi thường trên 200 USD: con người giữ lại. Phản hồi người có tang: con người giữ lại, có thể dùng bản nháp của Claude làm điểm khởi đầu._
- C. Humans do all four steps, because complaints are sensitive.
  - _Con người làm cả bốn bước, vì khiếu nại là việc nhạy cảm._
- D. Claude approves all credits automatically, and humans do the categorization.
  - _Claude tự động phê duyệt mọi khoản bồi thường, còn con người làm việc phân loại._

**Đáp án: B**

Delegation weighs reversibility, stakes, the need for human judgment or empathy, and accountability. Categorizing is low-stakes and correctable; drafts benefit from Claude but need review before reaching customers; financial approvals carry accountability; and bereavement calls for human empathy. Full automation (A, D) over-delegates, and doing everything manually (C) under-uses a low-risk step.

> Delegation cân nhắc khả năng đảo ngược, mức độ hệ trọng, nhu cầu phán đoán hoặc sự đồng cảm của con người, và trách nhiệm. Phân loại ít rủi ro và sửa được; bản nháp được lợi từ Claude nhưng cần rà soát trước khi tới khách hàng; phê duyệt tài chính gắn với trách nhiệm; còn việc chia buồn cần sự đồng cảm của con người. Tự động hoá hoàn toàn (A, D) là giao quá mức, còn làm thủ công mọi thứ (C) không tận dụng được một bước ít rủi ro.

### Câu 18 (chọn 1) · D4

A manager proposes having Claude write each employee’s annual performance-review feedback from their project data and send it directly to the employee, to save time. What is the main problem?

> Một quản lý đề xuất để Claude viết nhận xét đánh giá hiệu suất hằng năm của từng nhân viên dựa trên dữ liệu dự án và gửi thẳng cho nhân viên, để tiết kiệm thời gian. Vấn đề chính là gì?

- A. Claude cannot write feedback in a professional tone.
  - _Claude không viết được nhận xét với giọng văn chuyên nghiệp._
- B. It is over-delegation: performance feedback carries high stakes, needs human judgment and context, and the manager is accountable for it, so Claude may draft but the manager must review, own, and deliver it.
  - _Đây là giao việc quá mức: nhận xét hiệu suất rất hệ trọng, cần phán đoán và context của con người, và quản lý phải chịu trách nhiệm, nên Claude có thể soạn nháp nhưng quản lý phải rà soát, chịu trách nhiệm và tự gửi._
- C. Project data is too large to upload.
  - _Dữ liệu dự án quá lớn để upload._
- D. It would take longer than writing the reviews manually.
  - _Việc này sẽ tốn thời gian hơn tự viết đánh giá._

**Đáp án: B**

Recognizing over-delegation is a key skill. A performance review affects someone’s career, depends on context that data alone does not capture, and is the manager’s responsibility; sending it without human ownership removes judgment and accountability from a high-stakes step. Tone (A), file size (C), and speed (D) are not the core issue.

> Nhận ra việc giao quá mức là một kỹ năng then chốt. Một bản đánh giá hiệu suất ảnh hưởng tới sự nghiệp của một người, phụ thuộc vào context mà riêng dữ liệu không nắm được, và là trách nhiệm của quản lý; gửi đi mà không có con người chịu trách nhiệm là loại bỏ phán đoán và trách nhiệm khỏi một bước hệ trọng. Giọng văn (A), kích thước file (C) và tốc độ (D) không phải vấn đề cốt lõi.

### Câu 19 (chọn 1) · D4

Each Monday, an analyst produces a sales summary by pasting numbers from a shared Drive sheet into a chat and typing roughly the same request. Results vary from week to week, and next month a colleague will take over the task permanently. What should the analyst set up?

> Mỗi thứ Hai, một chuyên viên phân tích làm bản tóm tắt doanh số bằng cách dán số liệu từ một sheet trên Drive dùng chung vào chat và gõ một yêu cầu gần như giống nhau. Kết quả mỗi tuần một khác, và tháng sau một đồng nghiệp sẽ tiếp quản hẳn công việc này. Chuyên viên nên thiết lập gì?

- A. Save the prompt in a personal notes file and email it to the colleague.
  - _Lưu prompt vào file ghi chú cá nhân và email cho đồng nghiệp._
- B. A shared Project with instructions defining the summary format, a Drive connector to the sheet, a Skill (or code-executed step) for the calculations, and a short handoff note so the colleague owns it.
  - _Một Project dùng chung với instructions định nghĩa định dạng bản tóm tắt, connector Drive tới sheet, một Skill (hoặc bước chạy code) cho phần tính toán, và một ghi chú bàn giao ngắn để đồng nghiệp tiếp quản._
- C. Ask the colleague to figure out their own prompt.
  - _Để đồng nghiệp tự nghĩ ra prompt của họ._
- D. Continue as before; variation between weeks is normal.
  - _Cứ tiếp tục như trước; kết quả khác nhau giữa các tuần là bình thường._

**Đáp án: B**

A recurring task that varies between runs and must be handed off calls for a repeatable workflow: a Project for persistent instructions, a connector for the live source, a Skill or code execution for consistent calculations, and documentation so the new owner can run it. A saved prompt (A) or starting over (C) keeps the inconsistency. Accepting the variation (D) ignores the problem.

> Một việc lặp lại, kết quả mỗi lần một khác, lại phải bàn giao, thì cần một workflow lặp lại được: Project cho các chỉ dẫn lâu dài, connector cho nguồn dữ liệu trực tiếp, Skill hoặc code execution cho phép tính nhất quán, và tài liệu để người tiếp quản có thể vận hành. Lưu prompt (A) hay bắt đầu lại từ đầu (C) vẫn giữ sự thiếu nhất quán. Chấp nhận kết quả khác nhau (D) là bỏ qua vấn đề.

### Câu 20 (chọn 1) · D4

A department head with little AI experience asks whether Claude can “handle all our contract reviews automatically with 100% accuracy so we can stop involving legal.” What is the most appropriate response?

> Một trưởng phòng ít kinh nghiệm về AI hỏi liệu Claude có thể “tự động xử lý mọi việc rà soát hợp đồng với độ chính xác 100% để chúng tôi không cần nhờ pháp chế nữa” không. Câu trả lời phù hợp nhất là gì?

- A. Yes, Claude is highly capable at legal analysis and can replace the legal review.
  - _Có, Claude rất giỏi phân tích pháp lý và có thể thay thế việc rà soát của pháp chế._
- B. Claude can speed reviews by summarizing contracts and flagging clauses against a checklist, but it can make mistakes; the legal team keeps the final review and sign-off, and you can expect faster first passes rather than eliminated review.
  - _Claude có thể đẩy nhanh việc rà soát bằng cách tóm tắt hợp đồng và đánh dấu các điều khoản theo danh mục kiểm tra, nhưng nó có thể mắc lỗi; nhóm pháp chế vẫn giữ việc rà soát và ký duyệt cuối cùng, và kỳ vọng hợp lý là vòng đọc đầu nhanh hơn chứ không phải bỏ hẳn bước rà soát._
- C. No, AI cannot help with contracts at all.
  - _Không, AI hoàn toàn không giúp được gì với hợp đồng._
- D. Avoid the question and suggest a pilot without discussing limitations.
  - _Tránh câu hỏi và đề xuất chạy thử mà không nói gì về giới hạn._

**Đáp án: B**

Capability communication means stating what Claude can and cannot reliably do for the use case, the oversight that stays with people, and realistic outcomes, without overstating (A) or understating (C) its value. Skipping the limitations (D) sets the stakeholder up for misplaced trust.

> Truyền đạt năng lực nghĩa là nói rõ Claude làm được và không làm được gì một cách đáng tin cậy cho trường hợp sử dụng đó, phần giám sát vẫn thuộc về con người, và kết quả thực tế có thể kỳ vọng, không phóng đại (A) cũng không đánh giá thấp (C) giá trị của nó. Lờ đi các giới hạn (D) khiến bên liên quan đặt niềm tin sai chỗ.

### Câu 21 (chọn 1) · D5 · mẫu

A team’s Client Proposals Project has produced consistent, well-formatted drafts for six months. Over the past three weeks, drafts have begun citing a pricing schedule the company retired last quarter and occasionally use terminology from a different client’s engagement. The Project instructions have not been edited, and the proposal-formatting Skill attached to the Project is unchanged. Which action should the team take first?

> Project “Client Proposals” của một nhóm đã tạo ra các bản nháp nhất quán, định dạng tốt suốt sáu tháng. Ba tuần gần đây, các bản nháp bắt đầu trích dẫn một bảng giá công ty đã ngừng dùng từ quý trước và đôi khi dùng thuật ngữ từ hợp đồng của một khách hàng khác. Project instructions không bị sửa, và Skill định dạng đề xuất gắn với Project vẫn không đổi. Nhóm nên làm gì trước tiên?

- A. Rewrite the Project instructions with stricter formatting and terminology rules, since instruction drift is the usual cause of inconsistent drafts.
  - _Viết lại Project instructions với quy tắc định dạng và thuật ngữ chặt hơn, vì instructions bị lệch thường là nguyên nhân khiến bản nháp không nhất quán._
- B. Remove the formatting Skill and rely on per-request prompting until a new version of the Skill is published.
  - _Gỡ Skill định dạng và dựa vào prompt cho từng yêu cầu cho đến khi có phiên bản Skill mới._
- C. Replace the retired pricing document in the Project’s knowledge and delete the memories that reference the other client.
  - _Thay tài liệu bảng giá đã ngừng dùng trong knowledge của Project và xoá các memory nhắc đến khách hàng kia._
- D. Switch to a more capable model, raise the effort level, and regenerate the recent drafts to see whether quality recovers.
  - _Chuyển sang model mạnh hơn, tăng mức effort và tạo lại các bản nháp gần đây để xem chất lượng có phục hồi không._

**Đáp án: C**

Official sample (Exam Guide v1.1). The two symptoms point to two configuration layers. Citing a retired pricing schedule is the signature of a stale knowledge source; terminology from another client’s engagement is the signature of memory accumulated across workstreams. Replacing the document and clearing the cross-client memories addresses both. The instructions (A) and the Skill (B) are unchanged, so they cannot explain a change in output; a different model or effort level (D) affects reasoning quality, not whether the Project is grounded in current, correctly scoped knowledge.

> Câu mẫu chính thức (Exam Guide v1.1). Hai triệu chứng chỉ ra hai lớp cấu hình. Trích dẫn bảng giá đã ngừng dùng là dấu hiệu của nguồn knowledge cũ; thuật ngữ từ hợp đồng của khách hàng khác là dấu hiệu của memory tích tụ xuyên các luồng công việc. Thay tài liệu và xoá các memory chéo khách hàng xử lý được cả hai. Instructions (A) và Skill (B) không đổi nên không thể giải thích sự thay đổi của output; đổi model hay mức effort (D) ảnh hưởng tới chất lượng suy luận, không quyết định Project có dựa trên knowledge hiện hành và đúng phạm vi hay không.

### Câu 22 (chọn 1) · D5

A marketing team is configuring a Project for pitch decks. Requirements: (1) always follow the brand voice rules, (2) draw on the current product catalog, and (3) build each deck through a fixed multi-step procedure that produces a formatted slide document. Which mapping is best?

> Một nhóm marketing đang cấu hình một Project để làm slide thuyết trình. Yêu cầu: (1) luôn tuân theo quy tắc giọng văn thương hiệu, (2) dựa trên danh mục sản phẩm hiện hành, và (3) tạo mỗi bộ slide theo một quy trình nhiều bước cố định, cho ra tài liệu slide đã định dạng. Cách ánh xạ nào tốt nhất?

- A. (1) Project instructions, (2) knowledge source, (3) Skill.
  - _(1) Project instructions, (2) knowledge source, (3) Skill._
- B. (1) Skill, (2) Project instructions, (3) knowledge source.
  - _(1) Skill, (2) Project instructions, (3) knowledge source._
- C. All three in the Project instructions as one long block of text.
  - _Cả ba vào Project instructions thành một khối văn bản dài._
- D. All three typed into each chat request.
  - _Cả ba được gõ vào mỗi yêu cầu chat._

**Đáp án: A**

Choose the layer that fits each requirement. Behavioral rules that apply to every response belong in instructions; reference content that Claude should consult belongs in knowledge; a repeatable procedure that produces a formatted output is what a Skill packages. Cramming everything into instructions (C) mixes rules with data and procedure, and retyping it per request (D) is inconsistent.

> Hãy chọn lớp phù hợp với từng yêu cầu. Quy tắc hành vi áp dụng cho mọi phản hồi thuộc về instructions; nội dung tham khảo Claude cần tra cứu thuộc về knowledge; một quy trình lặp lại cho ra output đã định dạng là thứ Skill đóng gói. Nhồi mọi thứ vào instructions (C) trộn quy tắc với dữ liệu và quy trình, còn gõ lại mỗi lần (D) thì không nhất quán.

### Câu 23 (chọn 1) · D5

An HR team’s policy documents live in Google Drive and are updated most weeks. Today the team uploads copies of the documents into its HR Project. A month later, answers sometimes quote outdated rules. What is the better approach?

> Tài liệu chính sách của một nhóm nhân sự nằm trên Google Drive và được cập nhật hầu như hằng tuần. Hiện nhóm upload bản sao các tài liệu vào HR Project. Một tháng sau, câu trả lời đôi khi trích dẫn quy định đã lỗi thời. Cách tiếp cận nào tốt hơn?

- A. Re-upload every document daily.
  - _Upload lại mọi tài liệu mỗi ngày._
- B. Connect the Drive folder through the Google Drive connector so that Claude works from the current versions, and remove the stale uploaded copies.
  - _Kết nối thư mục Drive qua connector Google Drive để Claude làm việc với phiên bản hiện hành, và xoá các bản sao cũ đã upload._
- C. Add an instruction telling Claude to ignore outdated rules.
  - _Thêm chỉ dẫn yêu cầu Claude bỏ qua các quy định đã lỗi thời._
- D. Ask employees to double-check every answer against Drive.
  - _Yêu cầu nhân viên tự kiểm tra lại mọi câu trả lời với Drive._

**Đáp án: B**

Uploads are snapshots that go stale; a connector reads the live source, which suits frequently changing content. Removing the old copies also eliminates conflicting versions. Daily re-uploads (A) are manual and error-prone. Claude cannot tell which rules are outdated from an instruction alone (C). Pushing verification onto every user (D) treats the symptom.

> Tài liệu upload là bản chụp tại một thời điểm và sẽ cũ đi; connector đọc trực tiếp từ nguồn, phù hợp với nội dung thay đổi thường xuyên. Xoá các bản sao cũ cũng loại bỏ các phiên bản mâu thuẫn. Upload lại hằng ngày (A) là thủ công và dễ sai. Chỉ dựa vào một chỉ dẫn (C) thì Claude không thể biết quy định nào đã lỗi thời. Bắt mọi người dùng tự kiểm chứng (D) chỉ xử lý triệu chứng.

### Câu 24 (chọn 1) · D5

A compliance team wants every response in its Project to use the company’s citation style and end with a standard disclaimer. Team members currently remember to request this in most prompts, but not all. What should they do?

> Một nhóm tuân thủ muốn mọi phản hồi trong Project của họ dùng kiểu trích dẫn của công ty và kết thúc bằng một câu miễn trừ trách nhiệm chuẩn. Hiện các thành viên nhớ yêu cầu điều này trong hầu hết prompt, nhưng không phải tất cả. Họ nên làm gì?

- A. Put the citation style and disclaimer requirement in the Project instructions, and keep per-request prompts for the specific task.
  - _Đưa yêu cầu về kiểu trích dẫn và câu miễn trừ vào Project instructions, còn prompt cho từng yêu cầu chỉ dành cho tác vụ cụ thể._
- B. Send a reminder email asking everyone to include the requirement in every prompt.
  - _Gửi email nhắc mọi người đưa yêu cầu này vào mọi prompt._
- C. Upload a document describing the citation style and hope Claude finds it.
  - _Upload một tài liệu mô tả kiểu trích dẫn và hy vọng Claude tìm thấy nó._
- D. Rely on memory to learn the requirement over time.
  - _Dựa vào memory để dần học được yêu cầu này._

**Đáp án: A**

Persistent instructions handle requirements that must apply to every interaction, while per-request prompts carry what is specific to the task. That division keeps outputs uniform regardless of who is asking. Reminders (B) still depend on every person remembering. A reference document (C) is consulted as content, not enforced as a rule. Memory (D) is not a reliable way to guarantee a format.

> Chỉ dẫn lâu dài xử lý các yêu cầu phải áp dụng cho mọi tương tác, còn prompt cho từng yêu cầu chứa những gì riêng của tác vụ đó. Sự phân chia này giữ cho output đồng nhất bất kể ai hỏi. Nhắc nhở (B) vẫn phụ thuộc vào việc từng người có nhớ hay không. Tài liệu tham khảo (C) được tra cứu như nội dung, không được thực thi như quy tắc. Memory (D) không phải cách đáng tin cậy để đảm bảo một định dạng.

### Câu 25 (chọn 1) · D5

An account manager uses a single Project for two competing clients, Northwind and Contoso. Recently, a Contoso draft referenced Northwind’s product roadmap. What is the right fix?

> Một quản lý khách hàng dùng một Project duy nhất cho hai khách hàng cạnh tranh nhau là Northwind và Contoso. Gần đây, một bản nháp cho Contoso nhắc đến lộ trình sản phẩm của Northwind. Cách sửa đúng là gì?

- A. Add an instruction: “Never mix clients.”
  - _Thêm chỉ dẫn: “Không bao giờ trộn lẫn khách hàng.”_
- B. Use a separate Project for each client, each with only that client’s knowledge, and review the memory associated with the shared Project for cross-client details.
  - _Dùng Project riêng cho từng khách hàng, mỗi Project chỉ chứa knowledge của khách hàng đó, và rà soát memory gắn với Project dùng chung để tìm các chi tiết bị lẫn giữa hai khách hàng._
- C. Rename the uploaded files so they start with the client’s name.
  - _Đổi tên các file đã upload để bắt đầu bằng tên khách hàng._
- D. Switch to a more capable model that keeps clients separate.
  - _Chuyển sang model mạnh hơn để tách biệt các khách hàng._

**Đáp án: B**

Unrelated workstreams, especially confidential ones for competing clients, should be isolated so that knowledge and memory cannot cross over. Separate Projects achieve this structurally, and reviewing memory removes what has already leaked. An instruction (A), file naming (C), or a stronger model (D) leaves both clients’ material in the same context.

> Các luồng công việc không liên quan, đặc biệt là những luồng bảo mật cho các khách hàng cạnh tranh, cần được tách biệt để knowledge và memory không thể lẫn sang nhau. Project riêng làm được điều này về mặt cấu trúc, và rà soát memory loại bỏ những gì đã bị lẫn. Một chỉ dẫn (A), đặt tên file (C) hay model mạnh hơn (D) vẫn để tài liệu của cả hai khách hàng trong cùng một context.

### Câu 26 (chọn 1) · D6 · mẫu

An HR business partner wants to use Claude’s code-executed analysis to identify attrition patterns in a spreadsheet export that contains employee names, home addresses, salaries, performance ratings, and free-text exit-interview comments. Organizational policy classifies employee personal data as confidential and permits AI analysis only on de-identified data. Which approach is consistent with policy?

> Một chuyên viên đối tác nhân sự muốn dùng tính năng phân tích có chạy code của Claude để tìm xu hướng nghỉ việc trong một bảng tính xuất ra, chứa tên nhân viên, địa chỉ nhà, lương, đánh giá hiệu suất và nhận xét tự do từ buổi phỏng vấn nghỉ việc. Chính sách của tổ chức xếp dữ liệu cá nhân của nhân viên là bảo mật và chỉ cho phép phân tích bằng AI trên dữ liệu đã khử định danh. Cách nào phù hợp với chính sách?

- A. Upload the file as-is in an incognito chat, since incognito chats are excluded from conversation history and memory and leave no record after the session.
  - _Upload nguyên file trong một cuộc chat ẩn danh, vì chat ẩn danh không được lưu vào lịch sử hội thoại và memory, không để lại dấu vết sau phiên._
- B. De-identify the export before uploading — remove names and addresses, replace identifiers with codes, and screen the exit-interview comments — and set memory controls to match the sensitivity of the work.
  - _Khử định danh file trước khi upload: xoá tên và địa chỉ, thay mã định danh bằng mã số, và rà soát các nhận xét phỏng vấn nghỉ việc, đồng thời đặt chế độ memory phù hợp với mức độ nhạy cảm của công việc._
- C. Upload the full file to a Project restricted to the HR team so that only authorized colleagues can see the data and the results.
  - _Upload toàn bộ file vào một Project chỉ giới hạn cho nhóm nhân sự để chỉ những đồng nghiệp được phép mới thấy dữ liệu và kết quả._
- D. Ask Claude to anonymize the data itself after upload, then delete the original file from the conversation.
  - _Yêu cầu Claude tự ẩn danh dữ liệu sau khi upload, rồi xoá file gốc khỏi cuộc hội thoại._

**Đáp án: B**

Official sample (Exam Guide v1.1). Policy requires de-identification before AI analysis, so the data must be transformed before it is shared, and free-text comments are a non-obvious source of identifying detail that must be reviewed. Incognito chats (A) control retention and memory but do not change what is disclosed. Restricting a Project to the HR team (C) controls who sees results but still uploads identifiable data. Asking Claude to anonymize after upload (D) shares the confidential data before any protection is applied.

> Câu mẫu chính thức (Exam Guide v1.1). Chính sách yêu cầu khử định danh trước khi phân tích bằng AI, nên dữ liệu phải được xử lý trước khi chia sẻ, và các nhận xét tự do là nguồn thông tin định danh khó nhận ra cần được rà soát. Chat ẩn danh (A) kiểm soát việc lưu giữ và memory nhưng không thay đổi những gì bị tiết lộ. Giới hạn Project cho nhóm nhân sự (C) kiểm soát ai thấy kết quả nhưng vẫn upload dữ liệu có thể định danh. Bảo Claude ẩn danh sau khi upload (D) đã chia sẻ dữ liệu bảo mật trước khi có bất kỳ biện pháp bảo vệ nào.

### Câu 27 (chọn 1) · D6

A recruiting manager proposes that Claude score all applicants and automatically reject everyone below a threshold, with no human review, to speed up hiring. How should this use case be classified?

> Một quản lý tuyển dụng đề xuất để Claude chấm điểm mọi ứng viên và tự động loại tất cả những người dưới ngưỡng, không có con người rà soát, để đẩy nhanh việc tuyển dụng. Trường hợp sử dụng này nên được phân loại thế nào?

- A. Appropriate, since it is consistent and saves time.
  - _Phù hợp, vì nó nhất quán và tiết kiệm thời gian._
- B. Inappropriate as proposed: automated final decisions about people’s employment need human judgment and accountability. Appropriate with safeguards if Claude summarizes applications against job criteria and a recruiter makes every decision, with checks for bias.
  - _Không phù hợp như đề xuất: các quyết định cuối cùng về việc làm của con người cần phán đoán và trách nhiệm của con người. Phù hợp khi có biện pháp bảo vệ nếu Claude tóm tắt hồ sơ theo tiêu chí công việc, chuyên viên tuyển dụng ra mọi quyết định, và có kiểm tra thiên lệch._
- C. Appropriate, as long as the threshold is set conservatively.
  - _Phù hợp, miễn là ngưỡng được đặt một cách thận trọng._
- D. Inappropriate in any form; Claude should never be used in recruiting.
  - _Không phù hợp dưới mọi hình thức; không bao giờ nên dùng Claude trong tuyển dụng._

**Đáp án: B**

Use-case appropriateness is classified as appropriate, appropriate with safeguards, or inappropriate, with a rationale. Fully automated decisions that significantly affect people go beyond sensible delegation limits and raise bias and accountability concerns, whereas assisting a human decision-maker with safeguards can be appropriate. Options A and C ignore the delegation limit, and a blanket ban (D) misses the legitimate assisted use.

> Mức độ phù hợp của trường hợp sử dụng được phân loại là phù hợp, phù hợp khi có biện pháp bảo vệ, hoặc không phù hợp, kèm lý do. Quyết định hoàn toàn tự động ảnh hưởng đáng kể tới con người vượt quá giới hạn giao việc hợp lý và gây lo ngại về thiên lệch và trách nhiệm, trong khi hỗ trợ người ra quyết định với các biện pháp bảo vệ có thể phù hợp. Phương án A và C bỏ qua giới hạn giao việc, còn cấm tuyệt đối (D) bỏ lỡ cách dùng hỗ trợ chính đáng.

### Câu 28 (chọn 1) · D6

An employee finds a free third-party Skill online that promises to “auto-reply to your inbox” and asks for access to their work Gmail through a connector. What should they do before using it?

> Một nhân viên tìm thấy trên mạng một Skill miễn phí của bên thứ ba hứa hẹn “tự động trả lời hộp thư” và yêu cầu quyền truy cập Gmail công việc của họ qua connector. Họ nên làm gì trước khi dùng?

- A. Install it; Skills are reviewed by default and safe to use.
  - _Cài đặt luôn; Skill mặc định đã được kiểm duyệt và an toàn._
- B. Evaluate its source and what it does, check the access it requires against organizational policy, and get approval through the organization’s process before connecting work accounts.
  - _Đánh giá nguồn gốc và chức năng của nó, đối chiếu quyền truy cập nó yêu cầu với chính sách của tổ chức, và xin phê duyệt theo quy trình của tổ chức trước khi kết nối tài khoản công việc._
- C. Install it but only use it on Fridays.
  - _Cài đặt nhưng chỉ dùng vào thứ Sáu._
- D. Install it in an incognito chat, which isolates it from email.
  - _Cài đặt trong một cuộc chat ẩn danh, vốn cách ly nó khỏi email._

**Đáp án: B**

Third-party Skills and connectors carry trust risk: they can act on data and accounts. Before granting access to work email, assess the provider, the behavior, and the permissions against policy, and follow the organization’s approval process. Assuming safety (A) is unfounded, limiting the days (C) does not reduce exposure, and incognito mode (D) controls memory and history, not connector access.

> Skill và connector của bên thứ ba mang rủi ro về độ tin cậy: chúng có thể tác động lên dữ liệu và tài khoản. Trước khi cấp quyền vào email công việc, hãy đánh giá nhà cung cấp, cách hoạt động và quyền truy cập so với chính sách, và tuân theo quy trình phê duyệt của tổ chức. Mặc định là an toàn (A) là không có cơ sở, giới hạn ngày dùng (C) không giảm rủi ro, còn chế độ ẩn danh (D) kiểm soát memory và lịch sử, không kiểm soát quyền truy cập của connector.

### Câu 29 (chọn 1) · D6

An audit finds that several analysts paste client financial data into personal Claude accounts. The company already has a written AI policy that prohibits this and provides an approved enterprise workspace, but most analysts say they did not know it existed. What is the corrective action?

> Một đợt kiểm tra phát hiện vài chuyên viên phân tích dán dữ liệu tài chính của khách hàng vào tài khoản Claude cá nhân. Công ty đã có chính sách AI bằng văn bản cấm việc này và cung cấp một workspace doanh nghiệp được phê duyệt, nhưng hầu hết chuyên viên nói họ không biết điều đó. Hành động khắc phục là gì?

- A. Write a new, stricter AI policy, since the current one has failed.
  - _Viết một chính sách AI mới, chặt hơn, vì chính sách hiện tại đã thất bại._
- B. Treat it as a training gap: communicate the existing policy, train analysts on the approved workspace and data rules, and confirm understanding.
  - _Coi đây là lỗ hổng về đào tạo: truyền đạt chính sách hiện có, đào tạo chuyên viên về workspace được phê duyệt và các quy tắc dữ liệu, và xác nhận họ đã hiểu._
- C. Ban Claude use entirely.
  - _Cấm hoàn toàn việc dùng Claude._
- D. Take no action, since the analysts acted in good faith.
  - _Không làm gì, vì các chuyên viên hành động với thiện chí._

**Đáp án: B**

Distinguish a policy gap (no rule covers the behavior) from a training gap (the rule exists but people do not know or apply it). Here the policy and an approved tool already exist, so awareness and training close the gap. Rewriting the policy (A) does not reach people who never read the first one. A ban (C) is disproportionate and removes the approved option. Inaction (D) leaves client data exposed.

> Cần phân biệt lỗ hổng chính sách (chưa có quy định nào bao quát hành vi) với lỗ hổng đào tạo (quy định đã có nhưng mọi người không biết hoặc không áp dụng). Ở đây chính sách và công cụ được phê duyệt đã có sẵn, nên nâng cao nhận thức và đào tạo sẽ khắc phục được. Viết lại chính sách (A) không đến được với những người chưa từng đọc bản đầu tiên. Cấm hoàn toàn (C) là quá mức và loại bỏ cả lựa chọn đã được phê duyệt. Không làm gì (D) để dữ liệu khách hàng tiếp tục bị lộ.

### Câu 30 (chọn 1) · D6

A communications team uses Claude to draft a technical article and publishes it under a senior engineer’s byline. The engineer never reviewed it, and readers later point out two incorrect technical claims. Which lapse does this represent, and what should change?

> Một nhóm truyền thông dùng Claude soạn một bài viết kỹ thuật và đăng dưới tên một kỹ sư cấp cao. Kỹ sư đó chưa từng xem bài, và sau đó độc giả chỉ ra hai khẳng định kỹ thuật sai. Đây là thiếu sót gì, và cần thay đổi điều gì?

- A. A Diligence and transparency lapse: the named author must review, correct, and take ownership of the content before publication, and AI involvement should be disclosed where organizational policy requires it.
  - _Thiếu sót về Diligence và tính minh bạch: tác giả đứng tên phải rà soát, sửa và chịu trách nhiệm về nội dung trước khi đăng, và việc dùng AI cần được công bố khi chính sách của tổ chức yêu cầu._
- B. A model-quality problem: switch to a more capable model for technical articles.
  - _Vấn đề chất lượng model: chuyển sang model mạnh hơn cho bài viết kỹ thuật._
- C. A prompting problem: add “be technically accurate” to the prompt.
  - _Vấn đề prompt: thêm “hãy chính xác về kỹ thuật” vào prompt._
- D. No lapse: the errors were small, and AI-drafted content is expected to contain some mistakes.
  - _Không có thiếu sót: lỗi nhỏ, và nội dung do AI soạn vốn được dự đoán là có một số lỗi._

**Đáp án: A**

Diligence means taking responsibility for AI-assisted work: verifying it and being transparent about how it was produced. Publishing under an expert’s name without the expert’s review misrepresents authorship and skips accountable verification. A better model (B) or prompt (C) may reduce errors but cannot replace the named author’s review. Dismissing the errors (D) ignores accountability for published content.

> Diligence nghĩa là chịu trách nhiệm về công việc có AI hỗ trợ: kiểm chứng nó và minh bạch về cách nó được tạo ra. Đăng dưới tên một chuyên gia mà chuyên gia chưa xem là trình bày sai về tác giả và bỏ qua bước kiểm chứng có người chịu trách nhiệm. Model tốt hơn (B) hay prompt tốt hơn (C) có thể giảm lỗi nhưng không thay được việc tác giả đứng tên rà soát. Gạt bỏ các lỗi (D) là bỏ qua trách nhiệm với nội dung đã đăng.
