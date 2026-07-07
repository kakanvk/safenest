# SafeNest — Nền tảng an toàn trực tuyến ứng dụng AI

> **Tagline:** Detect • Save Evidence • Get Help
> Nền tảng AI phát hiện và hỗ trợ thanh thiếu niên trước bạo lực trên không gian mạng.

Tài liệu này tóm tắt ngữ cảnh, mục tiêu và chức năng của web app **SafeNest** để các AI agent (dev agent, design agent, content agent...) có thể hiểu và triển khai đúng ý tưởng.

---

## 1. Tổng quan dự án

- **Tên dự án:** SafeNest — Nền tảng an toàn trực tuyến ứng dụng AI phát hiện và hỗ trợ thanh thiếu niên trước bạo lực trên không gian mạng
- **Nhóm thực hiện:** SafeNest Team (4 thành viên, Bảng B – Sinh viên/Chuyên nghiệp)
- **Link web hiện tại:** https://safenest.heykaka.dev
- **Địa bàn thí điểm:** Tỉnh Vĩnh Long (02 trường THCS, 02 trường THPT, sinh viên Đại học Trà Vinh)
- **Thời gian thí điểm:** 6 tháng
- **Ngân sách dự kiến:** 30.000.000 VNĐ

---

## 2. Đối tượng người dùng (Target Users)

| Nhóm | Đặc điểm |
|---|---|
| **Nữ sinh THCS–THPT** (trọng tâm) | Nguy cơ cao bị quấy rối, bắt nạt trực tuyến, áp lực tâm lý qua tin nhắn/hình ảnh/bình luận |
| **Sinh viên đại học** | Hiện diện online cao; đối mặt lừa đảo, bôi nhọ danh dự, phát tán ảnh riêng tư, lừa tình cảm, tống tiền; ngại tìm hỗ trợ chính thức |
| **Thanh niên LGBTQ+** | Dễ bị kỳ thị, tấn công danh tính, đe dọa "outing" |
| **Học sinh dân tộc thiểu số / khu vực nông thôn** | Hạn chế kỹ năng số, khó tiếp cận thông tin an toàn mạng |
| **Giáo viên & nhà trường** (thụ hưởng gián tiếp) | Thiếu công cụ phát hiện sớm bạo lực mạng và quy trình hỗ trợ học sinh |

Độ tuổi người dùng chính: **12–22 tuổi**.

---

## 3. Vấn đề cần giải quyết

- Bạo lực mạng gia tăng: bắt nạt qua tin nhắn/bình luận, phát tán ảnh riêng tư, giả mạo tài khoản, lừa tình cảm, đe dọa/tống tiền, cô lập xã hội.
- ~1/3 thanh thiếu niên từng bị bắt nạt/quấy rối trực tuyến nhưng phần lớn không báo cho người lớn vì sợ bị trách mắng hoặc không được tin tưởng.
- Thời gian online 6–8 giờ/ngày trong khi kỹ năng nhận diện rủi ro còn hạn chế.
- Nhà trường thiếu công cụ phát hiện sớm và can thiệp kịp thời.

**Mục tiêu của SafeNest:** phát hiện sớm, cảnh báo, và hỗ trợ kịp thời trước khi hậu quả nghiêm trọng xảy ra (lo âu, trầm cảm, giảm kết quả học tập, tự hại).

---

## 4. Các chức năng chính (Core Features)

### 4.1. Công cụ phân tích AI (NLP Detection Engine)
- Người dùng dán/tải nội dung nghi ngờ: tin nhắn, bình luận, bài đăng, ảnh chụp màn hình.
- Hệ thống dùng **Xử lý ngôn ngữ tự nhiên (NLP)** để nhận diện: quấy rối, xúc phạm, đe dọa, tống tiền, kỳ thị, thao túng tâm lý.
- Phân loại **mức độ nguy cơ: Thấp – Trung bình – Cao** dựa trên từ khóa tiêu cực, ngữ cảnh đe dọa và cấu trúc câu.
- Dữ liệu huấn luyện: tập dữ liệu tiếng Việt phân loại theo ngữ cảnh.
- **Nguyên tắc thiết kế mô hình:** chỉ phân tích *nội dung hành vi* (ngôn ngữ), **không** gán nhãn/suy đoán giới tính, xu hướng tính dục hay đặc điểm cá nhân người dùng — tránh củng cố khuôn mẫu giới.

### 4.2. Bộ công cụ lưu bằng chứng (Evidence Toolkit)
- Hướng dẫn chụp màn hình, lưu liên kết, ghi nhận thời gian.
- Tạo **"Hồ sơ sự việc"** / biên bản dưới dạng file **PDF** để báo cáo nhà trường hoặc cơ quan chức năng.
- Mục tiêu: giúp nạn nhân không lúng túng khi xử lý tình huống, tăng khả năng bảo vệ quyền lợi hợp pháp.

### 4.3. Chatbot hỗ trợ tinh thần 24/7 (ẩn danh)
- Thông điệp trấn an, bài tập thở ngắn, hướng dẫn ổn định cảm xúc, giảm hoảng loạn ban đầu.
- Kết nối danh bạ tổ chức hỗ trợ tâm lý, pháp lý, đường dây nóng.

### 4.4. Đề xuất xử lý theo mức độ rủi ro
- Dựa trên phân loại nguy cơ, hệ thống gợi ý hành động: chặn tài khoản, báo cáo nền tảng, lưu bằng chứng, hoặc liên hệ hỗ trợ tâm lý/pháp lý.

### 4.5. Dashboard cho nhà trường
- Dữ liệu ẩn danh tổng hợp để giáo viên/nhà trường theo dõi xu hướng rủi ro, phục vụ xây dựng chương trình giáo dục an toàn số.

### 4.6. Nội dung giáo dục an toàn số
- Tài liệu/infographic/video hướng dẫn cho học sinh, sinh viên, giáo viên.

---

## 5. Cơ chế hoạt động (User Flow)

1. **Bước 1 – Thu thập:** Người dùng gặp tình huống nghi ngờ bạo lực mạng → sao chép nội dung hoặc tải ảnh chụp màn hình lên hệ thống (không cần đăng ký tài khoản).
2. **Bước 2 – Phân tích AI:** Công cụ NLP phân tích nội dung, nhận diện từ khóa tiêu cực/ngữ cảnh đe dọa/thao túng tâm lý → phân loại mức độ rủi ro (Thấp/Trung bình/Cao).
3. **Bước 3 – Xử lý & hỗ trợ:** Hệ thống đề xuất hành động phù hợp (chặn, báo cáo, lưu bằng chứng, liên hệ hỗ trợ tâm lý/pháp lý); người dùng có thể tạo "Hồ sơ sự việc". Song song, chatbot 24/7 hỗ trợ ổn định cảm xúc và kết nối giáo viên/tổ chức hỗ trợ khi cần.

---

## 6. Yêu cầu kỹ thuật & thiết kế (Technical/UX Requirements)

- **Không yêu cầu đăng ký tài khoản** — truy cập ẩn danh.
- **Hạn chế lưu trữ dữ liệu cá nhân** — ưu tiên riêng tư.
- **Nút "Thoát nhanh"** để đảm bảo an toàn khi sử dụng (ví dụ: khi có người khác nhìn màn hình).
- Hoạt động ổn định trên **điện thoại cấu hình thấp / mạng yếu** (tối ưu hiệu năng, dung lượng nhẹ).
- **Đa ngôn ngữ:** Việt – Khmer – Anh (mở rộng tiếp cận Đồng bằng sông Cửu Long).
- Giao diện thân thiện, đơn giản, dễ tiếp cận với người có trình độ công nghệ thấp.
- **Nguyên tắc đạo đức dữ liệu:** không thu thập thông tin nhận dạng cá nhân, không công khai dữ liệu người dùng, không chia sẻ dữ liệu cho bên thứ ba vì mục đích thương mại.
- Ngôn ngữ giao diện/nội dung trung tính về giới — không mặc định nạn nhân là nữ hay người gây hại là nam; tình huống minh họa đa dạng giới tính/vai trò xã hội.

---

## 7. Yếu tố giới & bao trùm (Gender & Inclusion)

- Thiết kế theo nguyên tắc **"an toàn – trung lập – tôn trọng đa dạng"**.
- AI không gán nhãn giới tính/xu hướng tính dục; chỉ phân tích hành vi ngôn ngữ.
- Kiểm thử sản phẩm với nhiều nhóm người dùng đa dạng (nam, nữ, LGBTQ+, sinh viên, giáo viên) để phát hiện thiên lệch (bias) tiềm ẩn.
- Tích hợp nội dung giáo dục về tôn trọng sự khác biệt và trách nhiệm công dân số.

---

## 8. Kế hoạch triển khai thí điểm (6 tháng)

**Sản phẩm:**
- Phiên bản beta gồm: phân tích nội dung bạo lực mạng, cảnh báo nguy cơ, hướng dẫn xử lý, lưu trữ bằng chứng.
- Chatbot hỗ trợ cơ bản + bộ tài liệu hướng dẫn phản ứng an toàn.
- Mục tiêu: tối thiểu 1.000 lượt truy cập thử nghiệm.

**Tiếp cận người dùng:**
- 300–500 học sinh THCS/THPT, 100 sinh viên (trực tiếp tại trường)
- 150 người qua workshop online
- 30–50 giáo viên/cán bộ trường học

**Đào tạo & truyền thông:**
- 04 buổi truyền thông trực tiếp tại trường
- 03 workshop online
- 01 bộ tài liệu giáo dục an toàn số (PDF + infographic)

**Đánh giá & cải tiến:**
- Tối thiểu 100 phiếu khảo sát phản hồi
- Ghi nhận cảnh báo nguy cơ (ẩn danh) để hiệu chỉnh thuật toán
- Mục tiêu: tăng ít nhất 30% mức hiểu biết an toàn số của học sinh tham gia

**Kết quả kỳ vọng:**
- Quy trình triển khai chuẩn có thể nhân rộng
- Báo cáo đánh giá tác động xã hội, đề xuất mở rộng ra Đồng bằng sông Cửu Long và cả nước
- Tìm kiếm đối tác: Sở GD&ĐT, tổ chức thanh niên, tổ chức bảo vệ trẻ em

---

## 9. Ngân sách dự kiến (30.000.000 VNĐ)

| Hạng mục | Chi phí |
|---|---|
| Phát triển nền tảng công nghệ (website, AI, hosting/tên miền, bảo trì 6 tháng) | 10.000.000 VNĐ |
| Nội dung & tài liệu giáo dục | 5.000.000 VNĐ |
| Triển khai thí điểm tại Vĩnh Long | 8.000.000 VNĐ |
| 03 workshop online | 3.000.000 VNĐ |
| Quản lý & dự phòng | 4.000.000 VNĐ |

---

## 10. Đội ngũ (Team)

| Thành viên | Vai trò | Chuyên môn |
|---|---|---|
| Nguyễn Thanh Hạnh Nguyên | Founder – Quản lý vận hành & Chiến lược | Ngôn ngữ Anh; quản trị dự án, chiến lược, truyền thông |
| Ka Ka (Cao Ka Ka) | Co-Founder – Phát triển hệ thống phần mềm | CNTT; kiến trúc hệ thống, phát triển nền tảng, bảo mật dữ liệu |
| Vi Thị Thu Hà | Co-Founder – Quản lý tài chính | Kinh tế học/Toán ứng dụng; ngân sách, dòng tiền |
| Nguyễn Thanh Nguyên | Co-Founder – Đối ngoại & Truyền thông | Sinh viên Răng-Hàm-Mặt; đối ngoại, truyền thông, thu thập phản hồi |

---

## 11. Ghi chú cho AI agent triển khai

- Đây là **web app**, ưu tiên trải nghiệm mobile-first, nhẹ, nhanh, không cần tài khoản.
- Tính năng lõi cần build trước: (1) form/API nhận nội dung nghi ngờ → (2) engine phân loại rủi ro (NLP tiếng Việt) → (3) hiển thị kết quả + gợi ý hành động → (4) xuất "Hồ sơ sự việc" dạng PDF.
- Chatbot hỗ trợ tinh thần là module riêng, hoạt động độc lập/song song với engine phân loại.
- Cần cân nhắc quy tắc an toàn dữ liệu (không lưu PII, ẩn danh mặc định, nút thoát nhanh) ngay từ giai đoạn thiết kế kiến trúc, không phải thêm sau.
- Đa ngôn ngữ (Việt/Khmer/Anh) nên được thiết kế như một layer i18n từ đầu.
