# 🎵 Nhạc Nền Cho Website Cách Mạng Tháng Tám

Website đã được thiết kế để hỗ trợ nhạc nền cho từng loại cảnh. Để sử dụng tính năng này, hãy thêm các file nhạc vào thư mục này với tên sau:

## 📁 Tên File Nhạc Cần Thêm

### 1. `war-theme.mp3` (Nhạc chiến tranh)
**Được sử dụng cho các cảnh:**
- Phòng chờ (waiting-room)
- Quyết định (decision)
- Thắng lợi đầu tiên (first-victories)
- Hà Nội nổi dậy (hanoi-uprising)

**Đề xuất phong cách:**
- Nhạc kịch tính, căng thẳng
- Tempo nhanh, dramatic
- Âm thanh hùng tráng, mạnh mẽ
- Có thể dùng nhạc film epic hoặc nhạc hành quân

**Gợi ý tìm nhạc miễn phí:**
- YouTube Audio Library (tìm "Epic" hoặc "Dramatic")
- Free Music Archive
- Incompetech (Kevin MacLeod)

### 2. `victory-theme.mp3` (Nhạc chiến thắng)
**Được sử dụng cho cảnh:**
- Ngày Độc lập (independence-day)

**Đề xuất phong cách:**
- Nhạc hào hùng, vinh quang
- Tempo vừa phải, trang trọng
- Có thể dùng nhạc khải hoàn ca
- Nên có cảm giác hân hoan, phấn khích

**Gợi ý:**
- Nhạc chiến thắng kiểu Hollywood
- Nhạc tráng ca dân tộc
- Nhạc kỷ niệm lịch sử

### 3. `neutral-theme.mp3` (Nhạc trung tính)
**Được sử dụng cho các cảnh:**
- Các cảnh chuyển tiếp
- Cảnh tổng kết

**Đề xuất phong cách:**
- Nhạc ambient, không quá dramatic
- Tempo chậm, êm dịu hơn
- Tạo không khí trang trọng nhưng dễ nghe

## ⚙️ Cài Đặt Âm Lượng

Âm lượng mặc định được set ở 30% (0.3) trong code. Bạn có thể điều chỉnh trong file:
`components/background-music.tsx` dòng 20

## 🎮 Sử dụng

Sau khi thêm file nhạc:
1. Tải lại trang web
2. Click nút 🎵 ở góc dưới bên phải để bật/tắt nhạc
3. Click nút 🔊/🔇 để bật/tắt âm thanh

## 📝 Lưu Ý

- File nhạc nên có định dạng MP3 để tương thích tốt nhất
- Dung lượng file không nên quá lớn (< 5MB)
- Đảm bảo bạn có quyền sử dụng nhạc (miễn phí hoặc đã mua bản quyền)
- Nhạc sẽ tự động lặp lại (loop)

## 🎼 Đề Xuất Nhạc Miễn Phí

### War Theme:
- "Epic Battle" by Royalty Free Music
- "March to Victory" by Kevin MacLeod
- "Dystopia" by Scott Buckley

### Victory Theme:
- "Heroic Triumph" by Audionautix
- "Triumphant Return" by Kevin MacLeod
- "Victory" by Scott Buckley

### Neutral Theme:
- "Ambient Piano" by Various Artists
- "Meditation" by Kevin MacLeod
- "Reflections" by Audionautix

---

**Nếu không thêm file nhạc:** Tính năng nhạc nền vẫn hoạt động nhưng không phát âm thanh. Nút điều khiển vẫn hiển thị.

