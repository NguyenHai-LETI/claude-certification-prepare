# Thêm hình minh hoạ ví dụ tồn kho, bài 20 mục 3 — 2026-11-23
Người làm: Claude Opus 5.5 (claude-opus-5-5), theo yêu cầu người học.

## Sửa đổi tay trong `notes/lessons/20-integration.html`
- Mục 3 "Chọn cơ chế tích hợp": thêm **Hình 2** (SVG, marker `m2309`) ngay sau danh sách "Ví dụ chạy từng bước", trước hộp Sai/Đúng. Hình vẽ ba nhánh của ví dụ: ① bốn client (Claude Code, claude.ai, hai app API) cùng nối một MCP server remote có OAuth tới dịch vụ tồn kho; ② Claude Code dùng CLI `aws` với role chỉ đọc; ③ agent mua hàng giao tác vụ qua A2A cho agent hộp đen của nhà cung cấp, có vạch ranh giới tổ chức, và cũng đọc tồn kho qua MCP.
- Đánh số lại chú thích: Pipeline RAG Hình 2 → **Hình 3**, Ngân sách độ trễ Hình 3 → **Hình 4**. Trong bài không có câu nào nhắc tới số hình.

Lưu ý: `scripts/import-lessons.ts` ghi đè file bài học. Lần nhập sau phải port lại hình này (nếu upstream chưa có).
