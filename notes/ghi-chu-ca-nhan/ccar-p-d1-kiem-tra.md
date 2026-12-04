---
title: "CCAR-P · D1 · 10 câu kiểm tra"
exams: [CCAR-P]
---

# CCAR-P · D1 Thiết kế giải pháp · 10 câu kiểm tra

Làm sau khi đọc phần **D1** trong [ccar-p-on-2-gio.md](ccar-p-on-2-gio.md). Mỗi câu là một tình huống riêng, giống đề thật. Câu nhiều đáp án có ghi rõ số đáp án phải chọn.

**Cách làm:** tự chọn đáp án cho cả 10 câu trước (khoảng 15 phút, gần 2 phút một câu như đề thật), rồi mới mở phần **Đáp án**. Đạt **8/10** trở lên thì sang D2. Sai câu nào thì đọc lại mục ghi ở cuối lời giải câu đó.

---

### Câu 1 (chọn 1)

Một công ty phân phối dùng Claude để đọc hoá đơn nhà cung cấp, trích các trường rồi tính thuế VAT phải khấu trừ. System prompt đã mô tả chi tiết công thức tính thuế cho từng loại hàng. Kiểm tra mẫu cho thấy khoảng 4% hoá đơn có **số thuế sai**, trong khi các trường trích ra (mã hàng, đơn giá, số lượng) đều đúng.

Kiến trúc sư nên làm gì?

- A. Thêm vào system prompt 10 ví dụ tính thuế mẫu cho các loại hàng hay sai
- B. Đổi sang model mạnh hơn và đặt effort cao nhất
- C. Bật extended thinking để model tự kiểm lại phép tính trước khi trả kết quả
- D. Chuyển phép tính thuế sang code; Claude chỉ trích các trường đầu vào cho phép tính

<details>
<summary>Đáp án</summary>

**D.** Tính thuế là việc **cần chắc chắn tuyệt đối**, thuộc về code. Phần hiểu ngôn ngữ (đọc, trích trường) đang đúng, nên chỉ cần lấy phép tính ra khỏi model.

- A: vẫn để model làm phép tính, chỉ làm prompt dài hơn. Ghi chú nói rõ: *đừng viết prompt dài hơn*.
- B: đổi model không bỏ được rủi ro sai số, lại tốn hơn.
- C: thinking giúp việc nhiều bước nhưng không biến phép tính thành tất định.

Ôn lại: *D1 → Từ bài toán đến giải pháp*.
</details>

---

### Câu 2 (chọn 2)

Một hãng bảo hiểm dựng pipeline xử lý hồ sơ bồi thường gồm các thành phần: OCR, che dữ liệu cá nhân, Claude trích trường, kiểm schema JSON, đối chiếu số tiền với hạn mức hợp đồng, lưu vào hệ thống lõi, bộ chấm kiểm kết quả. Kiến trúc sư xếp chúng vào các lớp.

Hai phát biểu nào **đúng**?

- A. Kiểm schema JSON thuộc tầng model, vì đó là một phần của bước trích xuất
- B. Che dữ liệu cá nhân thuộc lớp tiền xử lý và phải chạy trước khi gọi model
- C. Che dữ liệu cá nhân nên đặt sau khi Claude trả kết quả, để model có đủ ngữ cảnh khi trích trường
- D. Bộ chấm kiểm kết quả chỉ cần bật khi khách hàng bắt đầu khiếu nại
- E. Đối chiếu số tiền bằng code và lưu vào hệ thống lõi thuộc lớp hậu xử lý

<details>
<summary>Đáp án</summary>

**B, E.**

- A: đây là bẫy chính. Kiểm schema **nghe như** một phần trích xuất nhưng thuộc **hậu xử lý**.
- C: che dữ liệu cá nhân sau khi gọi model nghĩa là dữ liệu đã tới model rồi. Phải che **trước**.
- D: vòng phản hồi chạy thường xuyên, ca người sửa thành ca test. Không chờ khiếu nại.

Ôn lại: *D1 → Kiến trúc đầu cuối*.
</details>

---

### Câu 3 (chọn 1)

Một tập đoàn 5.000 nhân viên muốn trợ lý trả lời câu hỏi về chính sách nhân sự. Câu trả lời phải kèm **trích dẫn** điều khoản. Yêu cầu ưu tiên là **độ trễ thấp** và **chi phí dễ dự đoán**. Kho chính sách quá lớn để đưa hết vào prompt.

Mẫu kiến trúc nào phù hợp nhất?

- A. Một agent tự lập kế hoạch tìm kiếm qua nhiều vòng cho đến khi đủ thông tin
- B. Augmented LLM với RAG: một lần gọi có truy xuất, hiển thị trích dẫn
- C. Orchestrator-workers: mỗi worker tìm trong chính sách của một phòng ban
- D. Vòng evaluator-optimizer để một model khác kiểm câu trả lời trước khi gửi

<details>
<summary>Đáp án</summary>

**B.** Theo thứ tự quyết định, luôn thử trước: **một lần gọi có truy xuất đã giải được chưa?** Hỏi đáp có trích dẫn, ưu tiên độ trễ và chi phí là đúng trường hợp của augmented LLM với RAG.

- A: agent nhiều vòng làm độ trễ và chi phí khó đoán, trái với yêu cầu.
- C: việc con không tuỳ vào đầu vào, không cần orchestrator.
- D: thêm vòng gọi model, tăng độ trễ mà đề không có vấn đề chất lượng cần sửa.

Ôn lại: *D1 → Augmented LLM, workflow hay agent*.
</details>

---

### Câu 4 (chọn 1)

Bộ phận pháp chế cần rà mỗi hợp đồng theo **bốn tiêu chí cố định**: điều khoản thanh toán, bảo mật, giới hạn trách nhiệm, luật áp dụng. Bốn tiêu chí độc lập với nhau, hợp đồng nào cũng rà đủ bốn. Yêu cầu: trả kết quả nhanh, chi phí dễ dự đoán.

Thiết kế nào phù hợp nhất?

- A. Parallelization kiểu **sectioning**: bốn lời gọi, mỗi lời gọi một tiêu chí, chạy cùng lúc rồi gộp kết quả
- B. Parallelization kiểu **voting**: chạy cùng một prompt rà cả bốn tiêu chí bốn lần rồi so kết quả
- C. Orchestrator-workers: một orchestrator đọc hợp đồng rồi quyết định giao việc cho các worker
- D. Một agent tự rà, vì agent luôn cho kết quả chính xác hơn workflow viết sẵn

<details>
<summary>Đáp án</summary>

**A.** Bốn việc **khác nhau**, **biết trước**, độc lập → sectioning.

- B: voting là **cùng một việc** chạy nhiều lần. Ở đây là bốn việc khác nhau.
- C: orchestrator chỉ cần khi việc con **tuỳ vào đầu vào**. Ở đây việc con cố định.
- D: "agent luôn chính xác hơn workflow" là khẳng định tuyệt đối, sai.

Ôn lại: *D1 → Augmented LLM, workflow hay agent*.
</details>

---

### Câu 5 (chọn 1)

Trong tài liệu thiết kế cho quy trình xử lý đơn hoàn hàng (năm bước cố định: kiểm đơn, phân loại lý do, tra chính sách, soạn phản hồi, ghi hệ thống), một kỹ sư viết:

> "Chúng tôi chọn workflow prompt chaining thay vì agent, vì agent không gọi được tool bên ngoài."

Kiến trúc sư review nên nhận xét thế nào?

- A. Đúng cả mẫu lẫn lý do, giữ nguyên
- B. Sai mẫu: nên dùng agent, vì agent linh hoạt hơn nên luôn tốt hơn workflow
- C. Mẫu có thể đúng nhưng lý do sai: agent gọi được tool; lý do đúng là các bước cố định, biết trước và cần chi phí dễ đoán
- D. Sai mẫu: nên dùng nhiều agent song song để vừa nhanh hơn vừa rẻ hơn

<details>
<summary>Đáp án</summary>

**C.** Đây là **bẫy lý do**: mẫu đúng, lý do sai. Agent dùng tool là chuyện bình thường. Workflow hợp ở đây vì năm bước **biết trước, cố định**.

- B: "luôn tốt hơn" là đáp án cực đoan.
- D: "song song nhanh hơn và rẻ hơn" sai cả hai vế. Song song tốn token hơn, và các bước ở đây phụ thuộc nhau.

Ôn lại: *D1 → Augmented LLM, workflow hay agent* (dòng "Bẫy lý do").
</details>

---

### Câu 6 (chọn 2)

Một đội đang có **một agent** nghiên cứu thị trường chạy ổn định, context chưa bị quá tải, các bước chủ yếu tuần tự. Trưởng nhóm đề xuất tách thành bốn agent theo vai trò: **Planner, Researcher, Reviewer, Approver**, cả bốn đọc chung một kho tài liệu.

Hai nhận định nào **đúng**?

- A. Nên giữ một agent; chỉ tách khi context bị nhiễu, có việc chạy song song được, hoặc cần chuyên môn hoá
- B. Tách thành bốn agent sẽ vừa nhanh hơn vừa rẻ hơn nhờ chạy song song
- C. Agent Reviewer chỉ đọc, nên để trống danh sách tool cho gọn cấu hình
- D. Nếu sau này cần tách, nên chia theo ranh giới context (mỗi agent một mảng thông tin) thay vì theo vai trò
- E. Thêm agent Approver luôn tăng độ chính xác vì có thêm một bước kiểm

<details>
<summary>Đáp án</summary>

**A, D.**

- B: sai cả hai vế. Hệ nhiều agent tốn token hơn, agent chậm nhất quyết định tốc độ, lỗi từng bước cộng dồn.
- C: **bỏ trống danh sách tool = subagent nhận mọi tool**. Subagent chỉ đọc phải liệt kê đúng các tool đọc.
- E: "luôn" là cực đoan; thêm bước cũng thêm chỗ lỗi cộng dồn, và đề không cho thấy vấn đề chất lượng.

Ôn lại: *D1 → Hệ nhiều agent*.
</details>

---

### Câu 7 (chọn 1)

Một ngân hàng đang tự host agent đối soát giao dịch và cân nhắc chuyển sang **managed agent** (nhà cung cấp chạy vòng lặp agent và môi trường thực thi). Chính sách nội bộ quy định dữ liệu khách hàng **chỉ được xử lý trong vùng mạng đã được phê duyệt**.

Câu hỏi nào cần trả lời **trước tiên** khi đánh giá việc chuyển đổi?

- A. Managed agent xử lý dữ liệu ở đâu, và nơi đó có nằm trong vùng mạng đã được phê duyệt không
- B. Giá token khi chạy managed agent so với chi phí tự host hiện tại
- C. Nên dùng mẫu orchestrator-workers hay prompt chaining trên managed agent
- D. Managed agent có hỗ trợ model mới nhất hay không

<details>
<summary>Đáp án</summary>

**A.** Quy tắc 1: **ràng buộc cứng xét trước**. Vi phạm yêu cầu vùng mạng là loại ngay, nên giá cả, mẫu kiến trúc hay phiên bản model đều chưa cần bàn.

- B, C, D: đều là câu hỏi hợp lý nhưng chỉ có nghĩa **sau khi** ràng buộc vùng mạng đã đạt.

Ôn lại: *D1 → Hệ nhiều agent* (dòng cuối) và *10 quy tắc chọn đáp án*, quy tắc 1.
</details>

---

### Câu 8 (chọn 1)

Agent điều phối kho xử lý mỗi đơn hàng bằng khoảng **40 lần gọi tool liên tiếp**: tra tồn kho từng mã hàng, lọc kho còn hàng, cộng tổng khối lượng. Mỗi kết quả tool đều quay về context của model. Độ trễ mỗi đơn cao và token tiêu tốn lớn.

Cách nào giải quyết đúng gốc vấn đề?

- A. Gửi các đơn qua Message Batches API để giảm chi phí và rút ngắn vòng gọi tool
- B. Bật fast mode để model sinh chữ nhanh hơn ở mỗi lượt
- C. Tăng `max_tokens` để model xử lý hết 40 kết quả trong một lượt
- D. Dùng programmatic tool calling: Claude viết code gọi tool theo vòng lặp, chỉ đưa kết quả cuối vào context

<details>
<summary>Đáp án</summary>

**D.** **Vòng gọi tool dày đặc → chuyển sang code.** Code chạy vòng lặp, lọc và cộng; context chỉ nhận kết quả cần thiết, nên bớt cả số lượt lẫn token.

- A: Batch làm rẻ hơn nhưng **không rút ngắn được vòng gọi tool**, vì các request trong lô chạy độc lập. Batch còn tăng độ trễ.
- B: fast mode giá gấp đôi, không giảm số lần gọi tool hay lượng token.
- C: `max_tokens` giới hạn đầu ra, không liên quan đến số vòng gọi tool.

Ôn lại: *D1 → Chia nhỏ bài toán*, bước 5.
</details>

---

### Câu 9 (chọn 1)

Sau ba tháng triển khai trợ lý đối soát, thời gian đối soát **một hoá đơn** giảm từ 20 phút xuống 3 phút. Tuy vậy, **tổng số hoá đơn** đội đối soát mỗi tháng **không đổi**, và đội vẫn chốt sổ theo lịch cuối tháng như trước.

Trong báo cáo cho ban điều hành, kết quả nên được xếp vào trụ cột giá trị nào?

- A. Đạt transformation, vì quy trình đối soát đã có AI tham gia
- B. Đạt efficiency; productivity chưa đạt
- C. Đạt productivity, vì mỗi người làm nhanh hơn gần bảy lần
- D. Đạt cả efficiency và productivity

<details>
<summary>Đáp án</summary>

**B.** Từng việc nhanh hơn = **efficiency**. Tổng kết quả không tăng nên **productivity chưa đạt**. Cách làm việc vẫn là chốt sổ cuối tháng nên **chưa phải transformation** (transformation là chuyển sang đối soát liên tục mỗi ngày).

- A: có AI tham gia không đồng nghĩa cách làm việc đổi hình dạng.
- C, D: nhầm "mỗi người làm nhanh hơn" với "tổng kết quả nhiều hơn".

Ghi nhớ thêm: lợi ích thực = giờ tiết kiệm **trừ đi** thời gian người kiểm lại.

Ôn lại: *D1 → Năm trụ cột giá trị*.
</details>

---

### Câu 10 (chọn 1)

Trợ lý chat chăm sóc khách hàng có SLA: **p95 độ trễ tổng ≤ 2 giây**, độ chính xác tối thiểu **90%**. Đội đánh giá ba phương án trên cùng bộ dữ liệu thật:

| Phương án | p95 | Độ chính xác | Chi phí mỗi việc xong |
|---|---|---|---|
| X | 3,4 s | 95% | $0,008 |
| Y | 1,7 s | 91% | $0,012 |
| Z (Message Batches API) | vài giờ | 95% | $0,004 |

Kiến trúc sư nên chọn phương án nào?

- A. X, vì chất lượng cao nhất và rẻ hơn Y; độ trễ có thể tối ưu sau khi lên production
- B. Z, vì chi phí thấp nhất mà chất lượng vẫn cao nhất
- C. Y, vì là phương án duy nhất đạt cả SLA độ trễ và ngưỡng chất lượng; chỉ so chi phí giữa các phương án đã đạt SLA
- D. Kết hợp X và Y, định tuyến ngẫu nhiên 50/50 để cân bằng chi phí và chất lượng

<details>
<summary>Đáp án</summary>

**C.** So hai kiến trúc có SLA → **loại phương án vi phạm SLA trước**, rồi mới so chi phí. X và Z vi phạm độ trễ nên bị loại, chỉ còn Y.

- A: "chọn vì chất lượng rồi tối ưu sau" là đáp án sai đã nêu trong ghi chú.
- B: Batch đổi độ trễ lấy giá rẻ, **không dùng cho việc có người chờ** như chat.
- D: kết hợp mà không phân tích; một nửa lưu lượng đi qua X vẫn vi phạm SLA.

Ôn lại: *D1 → Năm trụ cột giá trị* (các dòng về SLA, batch, fast mode).
</details>

---

## Bảng đáp án nhanh

| Câu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Đáp án | D | B, E | B | A | C | A, D | A | D | B | C |

Câu nhiều đáp án chỉ tính đúng khi chọn **đủ và đúng** cả hai, giống đề thật.
