# ⚓ FEED THE KRAKEN — SESSION HANDOFF CONTEXT & ROADMAP

> **Tài liệu lưu trữ ngữ cảnh chuyển giao phiên làm việc (Session Handoff Context)**  
> **Dự án:** Feed The Kraken (Real-time Multiplayer Hidden Role Game)  
> **Ngày cập nhật:** 2026-10-08  
> **Nhánh hiện tại:** `ui-revamp-rebase`  
> **Trạng thái:** **Task T065 ĐÃ HOÀN THÀNH & TINH CHỈNH GIAO DIỆN XONG** ✅ (`MutinyBoard.jsx` + Sandbox `/test/mutiny-board`). Sẵn sàng cho Task T066 (`NavigationPhase.jsx`).

---

## 1. 📋 TỔNG HỢP CÔNG VIỆC ĐÃ HOÀN THÀNH TRONG PHIÊN NÀY

### A. Hoàn Thành Toàn Diện Task T064: Revamp Crew Appointment Phase (`CrewAppointment.jsx`)

1. **Bộ 10 Asset Độc Bản Chuẩn "Eldritch Parchment" & Golden Benchmark:**
   - `frontend/src/assets/ui/frames/tray_captain_command.png`: Khay thao tác bàn chỉ huy bọc da xanh rêu khâu chỉ đôi, gờ viền đồng thau phong hóa siêu mỏng (< 25px), kích thước chuẩn 1466 × 700 px (tỷ lệ vàng 2.094 : 1).
   - `frontend/src/assets/ui/frames/dais_officers_cradle.png`: Bục đỡ 3 khoang sĩ quan lót nhung sâu thẳm: nhung đen Thuyền trưởng, nhung lam Lieutenant, nhung ngọc Navigator.
   - `frontend/src/assets/ui/frames/tablet_crew_plank.png`: Phiến thẻ thủy thủ gỗ sồi phong hóa, cửa sổ porthole lọng lỗ tròn xuyên thấu viền đinh tán, bảng tên gỗ mun chìm và 2 ổ cắm chốt tròn `LT` / `NAV`.
   - `frontend/src/assets/ui/buttons/btn_ratify_command.png`: Thanh lệnh ngang dẹt tỷ lệ 6.2 : 1, chữ nổi Pirata One kèm triện sáp đỏ đúc sọ người, tối ưu chiều cao không lấn át khay.
   - `frontend/src/assets/ui/sprites/token_admiralty_key.png`: Chìa khóa hải quân đồng cổ lọng rỗng 100% Alpha, đạo cụ nghỉ cho Lieutenant khi chưa bổ nhiệm.
   - `frontend/src/assets/ui/sprites/token_brass_helm.png`: Bánh lái đồng thau ăn mòn patina, đạo cụ nghỉ cho Navigator khi chưa bổ nhiệm.
   - `frontend/src/assets/ui/sprites/stigma_iron_chain.png`: Xiềng xích sắt rỉ chéo chữ X và ổ khóa đồng niêm phong cho thành viên trạng thái `OFF-DUTY`.
   - **Bộ ba Chốt ấn Công thái học Đồng dạng (Ergonomic Peg Coins):**
     - `frontend/src/assets/ui/buttons/btn_peg_captain.png`: Chốt Thuyền trưởng (Viền đồng thau đinh tán, nền đỏ nhung hoàng gia Royal Crimson, phù hiệu mũ bicorn + vương miện hải quân + kiếm chéo).
     - `frontend/src/assets/ui/buttons/btn_peg_lt.png`: Chốt Phó thuyền trưởng (Viền đồng đinh tán, nền xanh navy, phù hiệu mỏ neo + 2 chìa khóa chéo).
     - `frontend/src/assets/ui/buttons/btn_peg_nav.png`: Chốt Hoa tiêu (Viền đồng đinh tán, nền xanh ngọc lục bảo, phù hiệu bánh lái 8 nan hoa).

2. **Kiến Trúc Component & Độ Tinh Xảo Giao Diện (`CrewAppointment.jsx`):**
   - **Bố cục phân tầng:** Khay lệnh trung tâm `tray_captain_command.png` đặt khít bên trong Central Stage của bàn làm việc Thuyền trưởng (T063).
   - **Đồng bộ Tam Sắc Sĩ Quan trên Bục Dais:** Cả 3 khoang (*Incumbent Captain*, *Lieutenant*, *Navigator*) đều có chốt ấn đại diện ở góc dưới bên phải avatar (`-bottom-1 -right-1 w-[38%] aspect-square`), tạo đối xứng thị giác tuyệt đối và nhận diện rõ nét.
   - **Căn chỉnh tâm học và kích thước hình học chính xác (Socket & Peg Centering):**
     - Đường kính coin tăng lên 204px (~25.37% width của tablet plank, tăng ~5.15% theo yêu cầu người dùng).
     - Trọng tâm Y hạ xuống 878px (79.82%), dịch xuống 6px nằm vừa khít ngay dưới gờ khắc chữ "LT" và "NAV".
     - Căn trục X: LT dịch sang phải (`cx = 240px` / `29.85%`), NAV dịch sang trái (`cx = 560px` / `69.65%`).
     - Nhãn text rỗng `LT` và `NAV` đồng trục tâm với chốt cắm.
   - **Bố trí thích ứng cho 5–11 Thủy thủ:** Chia thành 3 cánh (Top-Left, Top-Right, Bottom-Wing) giúp toàn bộ phiến thẻ hiển thị rõ ràng, không bị chồng lấn hay vỡ layout.
   - **Sandbox Test Route:** Tạo trang [TestCrewAppointment.jsx](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/frontend/src/pages/TestCrewAppointment.jsx) (`/test/crew-appointment`) cho phép kiểm nghiệm visual độc lập với bộ chuyển đổi 5, 7, 8, 10 thủy thủ.

3. **Bảo Toàn Logic Nghiệp Vụ & Độ Bền Vững (State Invariants & Network Resilience):**
   - Thuyền trưởng chỉ được chọn 1 Lieutenant và 1 Navigator; không được chỉ định chính mình; không thể chọn người chơi đang `OFF_DUTY` hoặc `ELIMINATED`.
   - Cơ chế tự giải phóng vai trò cũ nếu chọn người đó sang vai trò khác.
   - Phân quyền nghiêm ngặt: Chỉ Incumbent Captain mới có quyền click bổ nhiệm và bấm Ratify Command.

---

### B. Các Thảo Luận & Quy Chuẩn Quan Trọng Về Phương Pháp Làm Việc Trong Phiên Này

1. **Nguyên Tắc Chống Ô Nhiễm Thư Mục Tuyệt Đối (Strict Anti-Pollution Mandate):**
   - **Quy tắc:** Nghiêm cấm hoàn toàn hành vi tự ý sinh file ảnh test, file crop tạm thời hay script kiểm tra vào thư mục gốc hoặc các thư mục con của dự án (`frontend/`, `spec/`, etc.).
   - **Giải pháp:** Mọi script hỗ trợ và file nháp bắt buộc phải lưu trữ tập trung tại thư mục scratch của agent (`<appDataDir>/brain/<conversation-id>/scratch/`). Workspace dự án luôn phải giữ trạng thái 100% sạch sẽ.

2. **Tối Ưu Hóa Tốc Độ, Tránh Lạm Dụng Browser Subagent:**
   - **Vấn đề đã nhận diện:** Việc mở browser subagent nhiều lần liên tục làm giảm hiệu suất, kéo dài thời gian chờ đợi và gây chậm trễ tiến độ.
   - **Phương pháp chuẩn hóa:** AI phải tận dụng script Python để tính toán tọa độ toán học chính xác (circle fitting, cross-sections luminance, radial boundary detection) và thực hiện **Vòng lặp Ghép thử 1:1 (Pre-Composite Loop)** cục bộ để kiểm tra trực quan pixel-level trước khi xuất trình sản phẩm cho người dùng đánh giá.

3. **Nguyên Tắc Độc Bản & Chống Tái Sử Dụng Tràn Lan (`rule-ui-asset-uniqueness.md`):**
   - Nghiêm cấm bê nguyên xi các tấm bìa, khung thẻ, nút bấm hay background cũ từ các task trước sang phase mới.
   - Mọi màn hình/phase bắt buộc phải chế tác mới các asset cốt lõi (tấm nền thao tác, khung thẻ đặc thù, bảng chỉ dấu, nút bấm mang phong cách riêng của phase đó). Chỉ tái sử dụng sprite nhận diện hệ thống toàn cục (ngọc mạng, icon súng, background buồng lái).

4. **Bộ Chuẩn Vàng & Quy Tắc Ổ Cắm - Chốt (`rule-ui-golden-benchmark-standards.md`):**
   - Lấy trọn vẹn bộ 10 asset độc bản đã nghiệm thu ở Task T064 (loại trừ T063) làm mốc tham chiếu chuẩn vàng độc tôn (Exclusive Ground Truth Anchor): tỷ lệ khay 1466 × 700 px (2.094:1), gờ viền siêu mỏng (<25px), nét mực vẽ tay run mộc bản, nút bấm thanh ray ngang dẹt.
   - Áp dụng nguyên tắc tách biệt đạo cụ lớn trên giá đỡ (Dais) và chốt ấn cầm tay (Pegs) cắm vào thẻ nhân vật.

---

## 2. 🗂️ CÁC ASSET & TÀI LIỆU CỐT LÕI HIỆN TẠI

### Asset Đồ Họa Đã Sẵn Sàng (Kế Thừa & Mới Bổ Sung):
- **Không gian bàn làm việc:** `tabletop_captain_desk.png`, `cabin_room_bg.jpg`, `scroll_action_desk_trigger.png`, `drawer_empty_shell.png`, `drawer_radar_base.png`.
- **Khung & Bục thao tác T064:** `tray_captain_command.png`, `dais_officers_cradle.png`, `tablet_crew_plank.png`.
- **Nút bấm & Chốt ấn T064:** `btn_ratify_command.png`, `btn_peg_captain.png`, `btn_peg_lt.png`, `btn_peg_nav.png`.
- **Đạo cụ & Ấn ký T064:** `token_admiralty_key.png`, `token_brass_helm.png`, `stigma_iron_chain.png`.
- **Sprite hệ thống toàn cục:** `gem_emerald_online.png`, `gem_ruby_offline.png`, `icon_flintlock_pistol.png`, `icon_silence_cut_tongue.png`, `badge_captain_hat.png`.

### Tài Liệu & Hệ Thống Rules Đã Cập Nhật:
- `task.md`: Đã đánh dấu hoàn thành `[x] T063` và `[x] T064`.
- `.agents/rules/root-rule.md`: Đã bổ sung Quy tắc 10 (Nguyên tắc Độc bản & Chống tái sử dụng tràn lan) và Quy tắc 11 (Bộ chuẩn vàng & Vòng lặp ghép thử 1:1).
- `.agents/rules/rule-ui-asset-uniqueness.md`: Quy định bắt buộc chế tác asset độc bản cho từng phase.
- `.agents/rules/rule-ui-golden-benchmark-standards.md`: Bộ chuẩn vàng về góc nhìn 90°, tỷ lệ khay 2.094:1, socket & peg principle.
- `spec/features/007-frontend-ui-revamp/art-direction-guide.md` (v1.2): Cập nhật Mục 11 - The Golden Benchmark Standard.

---

## 3. 🎯 LỘ TRÌNH TIẾP THEO (NEXT TASKS ROADMAP)

| Task ID | Component / Màn hình | Trạng thái & Mô tả công việc |
| :--- | :--- | :--- |
| **T062** | `RoleReveal.jsx` | *(Đã hoàn thành ✅)* Thẻ Tarot cổ 3D Flip 180°, mặt sau da thuộc nứt + xúc tu la bàn đồng cổ, Night overlay mắt Kraken tím eldritch-pulse. |
| **T063** | `Game.jsx`, `CrewSeatingDrawer.jsx` | *(Đã hoàn thành ✅ - Commit `245ac30`)* Nền khoang buồng thuyền (`cabin_room_bg.jpg`), Bàn Thuyền trưởng Flat Lay 90° (`tabletop_captain_desk.png`), Central Stage xen kẽ MapBoard/Action Desk, Hộc ngăn kéo gầm bàn. |
| **T064** | `CrewAppointment.jsx` | *(Đã hoàn thành ✅ - Commit `c1ca24f`)* Khay thao tác da thuộc xanh rêu (`tray_captain_command.png`), Bục bọc nhung 3 sĩ quan (`dais_officers_cradle.png`), Phiến thẻ thủy thủ gỗ sồi (`tablet_crew_plank.png`), Bộ ba chốt ấn tròn đồng dạng (Captain/LT/NAV), Thanh lệnh ngang dẹt. |
| **T065** | `MutinyBoard.jsx` | **(NHIỆM VỤ TIẾP THEO 🎯)** Giao diện Bỏ phiếu Nổi loạn (Mutiny Vote Phase): Bàn gỗ cược súng bí mật, cơ chế chọn và khóa súng an toàn, hiệu ứng rung màn hình kịch tính (`gunShake`) khi mở súng, bảng xếp hạng kết quả minh bạch và lễ tôn vinh Mũ Thuyền trưởng mới. |
| **T066** | `NavigationPhase.jsx` | *(Chờ thực hiện)* Bàn điều hướng hải trình, 3 thẻ bài da dê cổ mực phai (Blue Sailor, Red Pirate, Yellow Cult), hiệu ứng chọn viền vàng + firelight glow, loại thẻ trượt mờ. |
| **T067** | `MapBoardUI.jsx` | *(Chờ thực hiện)* Hoàn thiện toàn diện Hải đồ cổ da dê (gradient parchment-dim, vệt ố, mép rêu moss-dim), đường mực lông vũ SVG nét run, ô sự kiện SVG + popover, tàu buồm gỗ tối `shipBob`. |
| **T068** | `EndGame.jsx` | *(Chờ thực hiện)* Màn hình chiến thắng theo từng phe, lật mở đồng loạt vai trò trên bàn gỗ mục, nút quay lại/rời phòng `ButtonWood`. |
| **T069** | **Polish & Verification** | *(Chờ thực hiện)* Kiểm tra responsive 375px-1920px+, 60 FPS performance, `prefers-reduced-motion`, WCAG AA contrast, chạy `npm run build` xác nhận không lỗi. |

---

## 4. 📌 CÁC NGUYÊN TẮC & LƯU Ý QUAN TRỌNG KHI BẮT ĐẦU TASK T065 (MUTINY REVAMP)

Khi bắt tay vào thực hiện **Task T065** (`MutinyBoard.jsx`), AI **BẮT BUỘC PHẢI TUÂN THỦ CÁC QUY TẮC SAU**:

1. **Tuân thủ SOP Track B & 3 Điểm Dừng Phê Duyệt:**
   - **Bước B1 (Cổng chặn 1 🎯):** Phân tích Z-Index & Ma trận Asset (Độc bản cho Phase Mutiny) ➔ **DỪNG LẠI CHỜ USER DUYỆT**.
   - **Bước B2 (Cổng chặn 2 🎯):** Sinh Mockup trực quan bố cục bỏ phiếu Nổi loạn ➔ **DỪNG LẠI CHỜ USER DUYỆT THIẾT KẾ**.
   - **Bước B3 (Kiểm duyệt Asset 🎯):** Chế tác độc lập từng asset nguyên tử, tách nền 100% Alpha, chạy script ghép thử nghiệm 1:1 ➔ **DỪNG LẠI XUẤT TRÌNH BỘ ASSET CHO USER**. Tuyệt đối không tự ý viết code JSX khi chưa duyệt asset.

2. **Chế Tác Asset Độc Bản Cho Mutiny Phase (`rule-ui-asset-uniqueness.md`):**
   - Không tái sử dụng nguyên xi khay `tray_captain_command.png` của T064. Bắt buộc thiết kế khay/bàn gỗ bỏ phiếu cược súng riêng biệt mang không khí căng thẳng, đe dọa và âm mưu cướp quyền.
   - Các asset dự kiến cần chế tác mới: Khay/Bàn cược súng bí mật, Hộp đựng súng cược niêm phong, Khung hiển thị công bố kết quả nổi loạn, Nút khóa phiếu cược súng mang phong cách riêng.

3. **Áp Dụng Bộ Chuẩn Vàng (`rule-ui-golden-benchmark-standards.md`):**
   - Giữ góc nhìn chuẩn 90° Flat Lay trực diện từ trên xuống.
   - Khay trung tâm phải khớp vừa vặn với kích thước khoang Central Stage (1466 × 700 px, tỷ lệ 2.094 : 1).
   - Tối ưu gờ viền mỏng (< 25px) và các nút thao tác ngang dẹt để dành tối đa không gian cho khu vực chọn súng của người chơi.

4. **Bảo Toàn Logic Cược Súng & Trạng Thái Mutiny:**
   - Bảo mật số súng cược trong quá trình vote; chỉ công bố khi toàn bộ người chơi hợp lệ đã khóa phiếu hoặc hết thời gian.
   - Tính toán chính xác người thắng cuộc có số súng cược cao nhất để trao quyền Thuyền trưởng mới; xử lý đúng trường hợp hòa súng (Captain đương nhiệm giữ quyền).
   - 100% Text hiển thị tiếng Anh hàng hải (`en-US`), font `Pirata One`.
