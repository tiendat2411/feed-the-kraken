# QUY TRÌNH THỰC HIỆN GIAO DIỆN - TRACK B: TRANG & LINH KIỆN UI CỤ THỂ

Quy trình chuẩn (SOP) 7 bước với **Vòng Lặp Chế Tác & Kiểm Duyệt Tuần Tự Từng Asset Nguyên Tử (Sequential Atomic Asset Loop)** áp dụng cho toàn bộ Task UI (T052-T055, T058-T068) trong dự án Feed The Kraken.

```mermaid
flowchart TD
    B1["B1: Phân tầng & Ma trận Asset ➔ 🎯 CỔNG CHẶN 1"] --> B2["B2: Mockup Phối cảnh Trực quan ➔ 🎯 CỔNG CHẶN 2"]
    B2 --> B3["B3: Vòng Lặp Chế Tác & Kiểm Duyệt Tuần Tự Từng Asset Nguyên Tử ➔ 🎯 KIỂM DUYỆT TỪNG ASSET"]
    
    subgraph B3_MicroLoop ["Vòng Lặp Con 3 Pha Cho TỪNG Asset Trong Ma Trận"]
        direction TB
        B3_1["Pha B3.1: Đề xuất ý tưởng & Đối chiếu Golden Benchmark"] --> B3_2["Pha B3.2: Chế tác độc lập & Tách nền Alpha 100% (Khử Halo)"]
        B3_2 --> B3_3["Pha B3.3: Script Ghép Thử 1:1 (Pre-Composite) & Xuất trình ➔ 🎯 DỪNG CHỜ USER DUYỆT"]
        B3_3 -->|User Duyệt| B3_Next{"Còn Asset Trong Ma Trận?"}
        B3_Next -->|Còn| B3_1
    end
    
    B3 -.-> B3_MicroLoop
    B3_Next -->|Đã duyệt hết| B4["B4: Lưu trữ & Rà soát Tổ chức Asset (frontend/src/assets/ui/)"]
    B4 --> B5["B5: Code JSX & Ghép Layer (Bảo toàn 100% Game Logic)"]
    B5 --> B6["B6: Thẩm định Trực quan 1:1 & Build Check (npm run build)"]
    B6 --> B7["B7: Cập nhật task.md & Đề xuất Commit"]
```

---

## 1. Nguyên Tắc Cốt Lõi (Core Principles)

1. **Tuân thủ quy trình tuần tự, cấm làm gộp:**
   - Sau Bước B1 (Ma trận Asset) ➔ **DỪNG LẠI CHỜ DUYỆT (Cổng chặn 1 🎯)**.
   - Sau Bước B2 (Mockup Phối cảnh) ➔ **DỪNG LẠI CHỜ DUYỆT (Cổng chặn 2 🎯)**.
   - Tại Bước B3 ➔ **TUẦN TỰ TỪNG ASSET (Micro-Loop 3 pha)**: Chế tác xong 1 asset, xử lý Alpha, ghép thử 1:1, xuất trình cho User duyệt rồi MỚI ĐƯỢC làm asset tiếp theo.
2. **Nghiêm cấm tạo toàn bộ asset cùng một lúc (Strict Ban on Batch Generation):**
   - Không sinh đồng loạt nhiều asset trong một lượt vì dễ gây sai lệch art style, quá tải thị giác và không thể căn chỉnh khớp hình học giữa các lớp.
3. **Thứ tự ưu tiên chế tác tuần tự trong Ma trận Asset:**
   - `Layer 1: Base Canvas / Tray` (Tấm nền thao tác, khay chứa trung tâm).
   - `Layer 2: Dais / Holders` (Bục đỡ, giá trưng bày đạo cụ).
   - `Layer 3: Cards / Tablets` (Phiến gỗ, thẻ bài nhân vật).
   - `Layer 4: Standalone Sprites & Pegs` (Đạo cụ bảo vật, chốt ấn công thái học).
   - `Layer 5: Action Buttons` (Thanh lệnh điều hướng, nút ấn hành động dẹt).
4. **Vòng lặp Ghép thử 1:1 bắt buộc (Pre-Composite Loop):**
   - Trước khi xuất trình bất kỳ asset nào cho User ở Bước B3, AI bắt buộc phải chạy script Python ghép thử asset đó vào nền tảng đã duyệt để kiểm tra tỷ lệ, góc nhìn, và độ khớp viền (Socket & Peg Fit).
5. **Nghiêm cấm tuyệt đối sinh file rác vào workspace (Strict Anti-Pollution Mandate):**
   - Toàn bộ script Python phân tích, kiểm thử và các file ảnh crop tạm thời BẮT BUỘC phải lưu trữ ngoài workspace dự án, tại thư mục scratch của agent (`<appDataDir>/brain/<conversation-id>/scratch/`).
   - Thư mục dự án (`frontend/`, `spec/`, etc.) luôn phải giữ trạng thái sạch 100%.
6. **Tối ưu hóa tốc độ, tránh lạm dụng Browser Review:**
   - Không mở browser subagent nhiều lần liên tục làm gián đoạn tiến độ; chủ động dùng Python tính toán hình học (circle fitting, luminance profiling, bounding box) và ghép thử 1:1.
7. **Cấm code JSX trước khi hoàn tất kiểm duyệt toàn bộ Asset:**
   - Chỉ được chuyển sang Bước B5 (Code JSX) sau khi toàn bộ asset trong ma trận đã được User nghiệm thu chính thức.
8. **Tuân thủ Bộ Chuẩn Vàng (Golden Benchmark Standards - `rule-ui-golden-benchmark-standards.md`):**
   - Góc nhìn 90° phẳng (`orthographic top-down flat lay`), khay trung tâm khớp tỷ lệ 1466 × 700 px (2.094 : 1), gờ viền siêu mỏng (< 25px), nút bấm thanh ray ngang dẹt (< 55px).
9. **Ngôn ngữ hiển thị UI:** 100% Tiếng Anh (`en-US`), font `Pirata One` / `Cinzel`, nghiêm cấm stock emoji.

---

## 2. Chi Tiết 7 Bước Thực Hiện

### Bước B1: Phân Tích Phân Tầng & Ma Trận Asset (CỔNG CHẶN 1 🎯)
- **Mục tiêu:** Phân rã cấu trúc giao diện thành các layer Z-Index độc lập và xác lập danh mục asset độc bản cho phase.
- **Skills kích hoạt:** `image-to-code`, `stitch-design-taste`, `high-end-visual-design`.
- **Hành động bắt buộc:**
  1. **Bản đồ phân tầng Z-Index:** Xác định rõ từng lớp từ nền buồng tàu ➔ bàn làm việc ➔ khay thao tác ➔ bục đỡ ➔ thẻ nhân vật ➔ chốt ấn/đạo cụ ➔ nút lệnh.
  2. **Ma trận Asset Độc Bản (Bespoke Asset Matrix):** Lập bảng danh mục theo thứ tự ưu tiên chế tác (Base ➔ Frames ➔ Cards ➔ Pegs/Sprites ➔ Buttons). Bảng phải ghi rõ:
     - Tên Layer / Asset, Tên file dự kiến, Z-Index, Render Type (JSX/PNG/SVG).
     - Kích thước chuẩn & Tỷ lệ (khớp chuẩn 1466 × 700 px của khay bàn).
     - Vai trò (Canvas sạch / Sprite lọng phông 100% Alpha / Chốt ấn).
  3. **CỔNG CHẶN 1 🎯:** Xuất trình bản phân tầng và ma trận vào chat. **DỪNG LẠI CHỜ USER DUYỆT**.

---

### Bước B2: Khởi Tạo Mockup Phối Cảnh & Chốt Thiết Kế (CỔNG CHẶN 2 🎯)
- **Mục tiêu:** Tạo bản vẽ phối cảnh tổng thể thể hiện quan hệ không gian, ánh sáng chiaroscuro, chất liệu gỗ sần và da dê cổ của phase.
- **Skills kích hoạt:** `imagegen-frontend-web`, `image-to-code`, `brandkit`.
- **Hành động bắt buộc:**
  - Sinh ảnh Mockup tổng quan (Toàn cảnh khay thao tác, thẻ bài, nút lệnh và các trạng thái tương tác chính).
  - Xuất trình hình ảnh Mockup và phân tích bố cục cho User xem.
  - **CỔNG CHẶN 2 🎯:** **DỪNG LẠI CHỜ USER DUYỆT THIẾT KẾ**.

---

### Bước B3: Vòng Lặp Chế Tác & Kiểm Duyệt Tuần Tự Từng Asset Nguyên Tử (KIỂM DUYỆT TỪNG ASSET 🎯)

Thay vì sinh toàn bộ asset cùng một lúc, AI **bắt buộc phải thực hiện vòng lặp con 3 pha (Micro-Loop) độc lập cho TỪNG ASSET** theo đúng thứ tự ma trận đã chốt ở Bước B1:

```
[Bắt đầu ma trận]
       │
       ▼
 ┌─────────────┐
 │  Asset i    │ ──► [Pha B3.1: Đề xuất ý tưởng] ──► [Pha B3.2: Chế tác & Tách Alpha] ──► [Pha B3.3: Ghép thử 1:1 & Trình User]
 └─────────────┘                                                                                               │
       ▲                                                                                                       │ (User Duyệt)
       │                                                                                                       ▼
       └───────────────────────────── [Chuyển sang Asset i+1] ◄────────────────────────────────────────────────┘
```

#### Chi tiết 3 Pha của Vòng lặp Micro-Loop:

1. **Pha B3.1: Đề xuất ý tưởng & Đối chiếu chuẩn (Concept Proposal):**
   - Nêu rõ ý tưởng thiết kế của asset: tên file, kích thước mục tiêu, tỷ lệ hình học, chất liệu (gỗ mun, đồng thau xỉn, da thuộc khâu chỉ, nhung thẫm), màu sắc nhận diện.
   - Chỉ rõ điểm neo (anchor) và quan hệ không gian với các asset đã hoàn thành trước đó.

2. **Pha B3.2: Chế tác Độc lập & Xử lý Alpha 100% (Generation & Alpha Extraction):**
   - **NGHIÊM CẤM CẮT CÚP TỪ MOCKUP B2 (STRICT BAN ON LAZY CROPPING):** Mọi asset phải được sinh độc lập (`generate_image`) trên nền đơn sắc trung tính hoặc nền trắng sạch.
   - Sử dụng script Python (chạy ngầm trong thư mục scratch) để bóc tách kênh Alpha 100% trong suốt:
     - Khử triệt để viền trắng (anti-halo/fringe) bằng cách nội suy biên contour ink đen.
     - Lọng rỗng hoàn toàn các khoảng trống bên trong (spokes của bánh lái, quai chìa khóa, kẽ hở dây xích).
     - Kiểm tra bounding box (`getbbox()`), kích thước, độ phân giải sắc nét.

3. **Pha B3.3: Vòng Lặp Ghép Thử 1:1 & Kiểm Duyệt (Pre-Composite Verification & Gate):**
   - Dùng script Python ghép thử asset vừa chế tác vào cụm asset nền tảng đã duyệt trước đó (ví dụ: ghép chốt peg vào thẻ gỗ, ghép thẻ gỗ vào lòng khay da).
   - Kiểm tra trực quan: góc nhìn vuông góc 90°, tỷ lệ kích thước tương quan, độ khít của gờ viền và ổ cắm (Socket & Peg Fit).
   - **Xuất trình đồng thời 2 hình ảnh vào chat cho User đánh giá:**
     1. Ảnh Standalone của asset (kênh Alpha trong suốt).
     2. Ảnh Pre-Composite ghép thử 1:1 trong ngữ cảnh thực tế.
   - **ĐIỂM DỪNG BẮT BUỘC 🎯:** **DỪNG LẠI CHỜ USER PHÊ DUYỆT**.
   - *Tuyệt đối chỉ chuyển sang chế tác asset tiếp theo khi asset hiện tại đã được User đồng ý chính thức.*

---

### Bước B4: Lưu Trữ & Rà Soát Tổ Chức Asset Khoa Học
- Sau khi toàn bộ asset trong ma trận đã được duyệt qua Vòng lặp B3, tiến hành rà soát cấu trúc lưu trữ trong `frontend/src/assets/ui/`:
  - `backgrounds/`: Nền bàn làm việc, khoang buồng thuyền (`tabletop_captain_desk.png`, `cabin_room_bg.jpg`).
  - `frames/`: Khay thao tác, bục trưng bày, phiến thẻ (`tray_captain_command.png`, `dais_officers_cradle.png`, `tablet_crew_plank.png`).
  - `sprites/`: Đạo cụ bảo vật, xiềng xích, vết chém, huy hiệu (`token_admiralty_key.png`, `stigma_iron_chain.png`).
  - `buttons/`: Chốt ấn công thái học, thanh lệnh ngang dẹt (`btn_peg_captain.png`, `btn_ratify_command.png`).
- Đảm bảo 100% asset đã nằm đúng thư mục đích, không còn sót file tạm trong scratch.

---

### Bước B5: Code Component & Kỹ Thuật Ghép Layer
- **Skills kích hoạt:** `image-to-code`, `redesign-existing-projects`, `gpt-taste`, `full-output-enforcement`.
- **Quy chuẩn kỹ thuật:**
  - Ghép các layer asset theo đúng Z-Index và vị trí đã hoạch định ở Bước B1.
  - Sử dụng tỷ lệ phần trăm tương đối (`%`) kết hợp `aspect-ratio` hoặc tọa độ pixel chuẩn theo khung mẹ để đảm bảo giữ nguyên tỷ lệ vàng, không bị méo lệch khi co giãn màn hình.
  - **Bảo toàn 100% Game Logic:** Giữ nguyên toàn bộ React state, props, Socket.io listeners, invariants và sound effects.
  - Tích hợp các trạng thái vi tương tác (micro-interactions): hover effect, active scale (0.95), drop-shadow ánh nến, animation ghim chốt/khóa súng.
  - Xuất code đầy đủ 100%, nghiêm cấm viết tắt hoặc dùng placeholder `/* ... */`.

---

### Bước B6: Thẩm Định Trực Quan 1:1 & Build Check
- **Skills kích hoạt:** `image-to-code`, `design-taste-frontend`.
- **Hành động bắt buộc:**
  - Tạo hoặc cập nhật route Sandbox (ví dụ: `TestCrewAppointment.jsx`, `TestMutinyBoard.jsx`) để kiểm nghiệm toàn diện trên trình duyệt với các số lượng người chơi khác nhau (5, 7, 8, 10+).
  - Đối chiếu 1:1 giao diện thực tế với bản Pre-Composite B3 và Mockup B2.
  - Kiểm tra responsive (375px đến 1920px+), zero horizontal overflow, 60 FPS mượt mà.
  - Chạy lệnh `npm run build` trong `frontend/`, đảm bảo **0 lỗi biên dịch**.

---

### Bước B7: Cập Nhật task.md & Đề Xuất Git Workflow
- Cập nhật file `task.md` (chuyển `[ ]` thành `[x]`).
- Cập nhật nhật ký bàn giao ngữ cảnh trong `session_context.md`.
- Lập báo cáo Tự đánh giá Code (Self-Review Report) theo `rule-code-quality.md`.
- Soạn sẵn câu lệnh `git commit` chuẩn Conventional Commits theo `rule-git-workflow.md`, trình bày cho User xem trước và xin phép trước khi thực hiện commit/push.
