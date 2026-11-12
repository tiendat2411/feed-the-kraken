# QUY CHUẨN NGHỆ THUẬT VÀ PHƯƠNG PHÁP CHẾ TÁC ASSET CHUẨN VÀNG (GOLDEN BENCHMARK STANDARDS)

> **Mục tiêu cốt lõi:** Lấy trọn vẹn **Bộ 10 Asset Độc Bản đã nghiệm thu hoàn thành xuất sắc tại Task T064 (`CrewAppointment.jsx`) làm TIÊU CHUẨN VÀNG ĐỘC TÔN (EXCLUSIVE GOLDEN BENCHMARK)**. 
> 
> **LƯU Ý QUAN TRỌNG VỀ PHẠM VI (T064 ONLY - KHÔNG BAO GỒM T063):**
> - **Tuyệt đối KHÔNG lấy các asset của Task T063 (`tabletop_captain_desk.png`, `drawer_empty_shell.png`, `card_crew_dossier.png`...) làm quy chuẩn thẩm mỹ hay mẫu tham chiếu chế tác cho các phase gameplay.** Bàn làm việc T063 chỉ là "Sân khấu chứa (Host Container/Stage Frame)" cung cấp khoang rỗng 1466 × 700 px, không mang độ tinh xảo, phong cách mực vẽ tay hay công thái học của UI tương tác.
> - Việc nhầm lẫn lấy asset T063 làm mẫu tham chiếu sẽ làm sai lệch tỷ lệ, gây thô ráp, mất đi chất mực vẽ tay run mộc bản (*organic hand-inked line work*) và phá vỡ cấu trúc công thái học.
> - **Toàn bộ công việc thiết kế và chế tác asset cho các phase tiếp theo (T065 - T068) BẮT BUỘC PHẢI LẤY BỘ ASSET T064 LÀM MỐC THAM CHIẾU NỀN TẢNG (EXCLUSIVE GROUND TRUTH ANCHOR).**

---

## 1. Thư Viện 10 Asset Mẫu Chuẩn Vàng Độc Tôn (T064 Golden Reference Library)

Khi khởi tạo prompt sinh ảnh (`generate_image`), tinh chỉnh chất liệu hoặc chạy script kiểm duyệt ghép thử 1:1, AI **BẮT BUỘC** phải lấy các asset mẫu chuẩn T064 tại `frontend/src/assets/ui/` làm tham chiếu đối chiếu trực tiếp:

| STT | Thành phần / Vai trò | Asset Mẫu Tham Chiếu (T064) | Tiêu Chuẩn Thẩm Mỹ & Công Thái Học Bắt Buộc |
| :---: | :--- | :--- | :--- |
| 1 | **Khay Thao Tác Chuyên Dụng (Command Tray / Vessel)** | `frames/tray_captain_command.png` | - Kích thước chuẩn **1466 × 700 px** (tỷ lệ vàng **2.094 : 1**), khớp khít 1:1 vào khoang Central Stage của bàn.<br>- **Gờ viền kim loại đồng xanh (verdigris) & gỗ mun SIÊU MỎNG (< 25px)** để tối đa hóa diện tích tương tác lòng khay.<br>- Lòng khay bọc da thuộc cao cấp xanh rêu khâu chỉ đôi thủ công, chất da nhăn phong hóa tự nhiên. |
| 2 | **Bục Trưng Bày Đạo Cụ (Display Dais / Cradle)** | `frames/dais_officers_cradle.png` | - Khung gỗ mun nẹp đồng cổ đúc đinh tán, góc nhìn vuông góc 90° Flat Lay.<br>- Các khoang lót nhung sâu thẳm mang sắc thái faction (Nhung đen Thuyền trưởng, Nhung lam Lieutenant, Nhung ngọc lục bảo Navigator). |
| 3 | **Phiến Thẻ Thủy Thủ / Nhân Vật (Plank Tablet)** | `frames/tablet_crew_plank.png` | - Gỗ sồi phong hóa nứt nẻ tự nhiên, mép vát góc 45° nẹp kim loại đinh tán.<br>- Cửa sổ Porthole tròn rỗng lọng xuyên thấu 100% Alpha.<br>- Bảng tên gỗ mun chìm và các ổ cắm chốt kim loại chuyên dụng (Sockets) khoét rãnh đồng tâm. |
| 4 | **Thanh Lệnh Hành Động Dẹt (Low-Profile Action Bar)** | `buttons/btn_ratify_command.png` | - **Tỷ lệ siêu ngang (~6.2 : 1)**, dạng thanh ray ngang dẹt (< 55px chiều cao), không chiếm dụng diện tích hiển thị thẻ.<br>- Thanh đồng thau chải xước, chữ Pirata One khắc nổi, điểm xuyết triện sáp đỏ đúc sọ người chi tiết cao. |
| 5 | **Bộ Ba Chốt Ấn Tam Sắc (Ergonomic Peg Coins)** | `buttons/btn_peg_captain.png`<br>`buttons/btn_peg_lt.png`<br>`buttons/btn_peg_nav.png` | - Đồng thau đúc viền đinh tán tròn đồng dạng, bề mặt trầy xước phong hóa.<br>- Lòng tráng men nhung màu đặc trưng (Đỏ Royal Crimson / Xanh Navy / Xanh Emerald).<br>- Phù hiệu nổi đúc đồng (Mũ thuyền trưởng & kiếm chéo / Mỏ neo & chìa khóa / Bánh lái 8 nan hoa). Khớp hình học 100% đồng tâm vào ổ cắm thẻ. |
| 6 | **Đạo Cụ Bảo Vật Trưng Bày (Sacred Display Regalia)** | `sprites/token_admiralty_key.png`<br>`sprites/token_brass_helm.png` | - Vàng đồng thau xỉn, đồng đúc ăn mòn patina sần sùi, phong cách mộc bản cổ điển.<br>- Hoa văn lọng rỗng xuyên thấu 100% Alpha, bóng đổ nội khối nổi bật trên nền nhung của Dais. |
| 7 | **Xiềng Xích Vô Hiệu Hóa (Stigma Chains)** | `sprites/stigma_iron_chain.png` | - Xích sắt rỉ chéo đan hình chữ X ôm khít phiến thẻ.<br>- Ổ khóa đồng rỉ vảy kèm thẻ đồng khắc chữ "OFF-DUTY" lủng lẳng tự nhiên. |

---

## 2. Các Nguyên Tắc Công Thái Học & Thẩm Mỹ Cốt Lõi

### 2.1. Nguyên Tắc Ổ Cắm & Chốt (Socket & Peg Principle)
- Khi thiết kế thẻ nhân vật hoặc khay thao tác có vị trí chọn/bổ nhiệm/cược (Sockets):
  - **Tuyệt đối không nhồi nhét đạo cụ lớn, cồng kềnh hoặc không đồng dạng** vào các lỗ chốt tròn hay khe cắm thẻ.
  - **BẮT BUỘC chế tác các chốt ấn tròn đồng dạng (Peg Coins/Seals):** Khối kim loại tròn đúc viền đinh tán, lòng tráng men faction, biểu tượng dập nổi thu nhỏ, kích thước vừa vặn chính xác với ổ cắm trên thẻ.

### 2.2. Phân Cấp: Đạo Cụ Trưng Bày vs Đạo Cụ Kích Hoạt (Display Regalia vs Active Pegs)
- **Đạo cụ Trưng Bày (Sacred Regalia):** Là các vật phẩm biểu trưng kích thước lớn (chìa khóa hải quân, bánh lái lớn, rương súng, hải đồ cuộn...) đặt trang trọng trên bục Dais hoặc khay trưng bày để tạo không khí cốt truyện và thẩm mỹ.
- **Đạo cụ Kích Hoạt (Interactive Pegs):** Là các đồng xu chốt/con dấu cầm tay nhỏ gọn, cấp cho người chơi để thao tác ghim, ấn, đặt cược vào thẻ.

### 2.3. Tối Ưu Diện Tích: Gờ Viền Siêu Mỏng & Thanh Lệnh Dẹt
- Mọi khay thao tác trung tâm phải duy trì **gờ viền siêu mỏng (< 25px)**, nhường tối đa không gian cho lòng khay.
- Nút bấm hành động xác nhận phải là **thanh ray ngang dẹt (low-profile bar, tỷ lệ ~6.2 : 1)** nằm nép sát mép đáy khay, tuyệt đối không dùng nút khối chữ nhật to cao làm che khuất hoặc ép nhỏ thẻ bài.

### 2.4. Quy Chuẩn Biểu Tượng Chỉ Huy: Mũ Hải Tặc Thay Vì Vương Miện (Captain Symbolism: Pirate Hat Mandate)
- Trong bối cảnh thế kỷ 18, thời kỳ vàng của cướp biển trong *Feed The Kraken*, vị trí Thuyền trưởng (Captain) **BẮT BUỘC PHẢI ĐƯỢC BIỂU THỊ BẰNG MŨ THUYỀN TRƯỞNG HẢI TẶC (Captain's Bicorn hoặc Tricorn Pirate Hat)** (chạm khắc gỗ, đúc đồng thau hoặc thêu chỉ vàng, có thể gắn lông vũ hoặc huy hiệu mỏ neo/đầu lâu nhỏ).
- **TUYỆT ĐỐI NGHIÊM CẤM SỬ DỤNG VƯƠNG MIỆN HOÀNG GIA (Crown):** Việc dùng vương miện hoàng gia là sai lệch hoàn toàn về bối cảnh lịch sử và art style của trò chơi, làm giao diện biến chất sang thể loại hiệp sĩ/vua chúa fantasy thời trung cổ, gây lạc tông nghiêm trọng với thế giới hải tặc, hải quân và tà giáo biển sâu.

---

## 3. Quy Trình Chế Tác & Vòng Lặp Ghép Thử 1:1 (Pre-Composite Loop)

Mọi asset mới khi được chế tác phải trải qua vòng lặp kiểm nghiệm ghép thử bằng script Python:

1. **Sinh Asset Đơn Lập (Standalone on Neutral Background):**
   - Sinh độc lập trên nền đơn sắc (trắng sạch hoặc đen tuyền), tuyệt đối không crop từ mockup.
   - Tách nền Alpha 100% bằng script chuyên dụng, khử triệt để viền sáng/halo.
2. **Kiểm Nghiệm Ghép Thử 1:1 Bắt Buộc (Mandatory Pre-Composite Test):**
   - Chạy script Python ghép thử asset mới vào bộ asset nền tảng T064 đã duyệt:
     - Ghép Khay mới vào khoang Central Stage (1466 × 700 px) để đo độ khớp từng pixel.
     - Ghép Thẻ/Bục vào lòng Khay để kiểm tra độ thoáng, lề đệm (padding) và góc nhìn 90° Flat Lay.
     - Ghép Chốt/Đạo cụ vào Thẻ để kiểm chứng độ đồng tâm 100% của ổ cắm.
   - Xuất trình cả ảnh Standalone và ảnh Ghép thử 1:1 cho User đánh giá trước khi chuyển bước.

---

## 4. Công Thức Prompt Chuẩn Vàng (Golden Prompting Formula - Dựa Trên T064)

Khi viết prompt tạo asset cho phong cách "Eldritch Parchment", AI BẮT BUỘC sử dụng cấu trúc prompt đã tạo nên thành công của T064:

- **Cụm từ bắt buộc (Positive Mandates):**
  `"Orthographic 90-degree perpendicular flat lay top-down view"`, `"isolated standalone UI game asset on pure neutral background"`, `"hand-drawn ink outlines with gouache and watercolor texture, slight organic ink tremor, dark fantasy eldritch parchment aesthetic, Darkest Dungeon style"`, `"antique weathered materials: aged oak wood grain, verdigris brass bevel with circular dome rivets, tarnished copper patina, cracked enamel, hand-stitched leather"`, `"warm candlelight chiaroscuro lighting, soft directional shadows"`.
- **Cụm từ cấm kỵ (Negative Constraints):**
  `"NO isometric perspective"`, `"NO tilted 3D angle"`, `"NO modern glossy digital gradient"`, `"NO neon glow"`, `"NO floating disconnected props"`, `"NO white halo edge"`, `"NO thick bulky borders"`.

---

## 5. Bản Đồ Áp Dụng Chuẩn Vàng T064 Cho Các Phase Gameplay Tiếp Theo

| Task ID | Tên Phase / Màn Hình | Khay Thao Tác Chuyên Biệt (Chuẩn 1466×700, Gờ <25px) | Thẻ Tương Tác (Chuẩn Gỗ/Da T064) | Đạo Cụ Trưng Bày & Chốt Ấn Độc Bản (Chuẩn Peg T064) |
| :---: | :--- | :--- | :--- | :--- |
| **T065** | **Mutiny Phase** (`MutinyBoard.jsx` - Bỏ phiếu nổi loạn) | Khay gỗ sồi bọc da thuộc cược súng đen/đỏ thẫm, nẹp sắt rỉ | Thẻ cược súng của từng thủy thủ (khoét ổ cắm súng tròn) | Hòm đạn niêm phong, chốt cược súng tròn đồng dạng, thanh lệnh chốt phiếu dẹt |
| **T066** | **Navigation Phase** (`NavigationPhase.jsx` - Điều hướng hải trình) | Khay hải đồ da dê viền đồng cổ chạm hoa văn | Thẻ bài hải đồ (Navigation Cards: Vàng/Đỏ/Xanh) | La bàn dẫn hướng đồng thau, khay rút 3 lá & hòm hủy bài bí mật |
| **T067** | **MapBoardUI** (`MapBoardUI.jsx` - Hải đồ toàn cảnh) | Nền giấy da dê phong hóa toàn diện, vệt ố, mép rêu | Hải trình mực lông vũ nét run, ô sự kiện đồng cổ | Tàu buồm gỗ sẫm màu, kim la bàn chỉ phương hướng |
| **T068** | **EndGame** (`EndGame.jsx` - Kết thúc ván đấu) | Khay gỗ mục chiến thắng theo phe (Hải quân / Hải tặc / Tà giáo) | Thẻ lật mở toàn bộ vai trò người chơi | Vương miện chiến thắng, huy hiệu faction vàng đúc, nút lệnh gỗ mun |
