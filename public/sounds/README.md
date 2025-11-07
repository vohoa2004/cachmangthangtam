# Audio Files for August Revolution Website

## Required Audio Files

Place the following audio files in this directory (`public/sounds/`):

### 1. `telegram-beep.mp3`
**Hiệu ứng âm thanh máy điện tín**
- Âm thanh "tạch tạch" của máy điện tín
- Thời lượng: 1-2 giây
- Nguồn gợi ý:
  - Tìm kiếm "telegraph sound effect" trên các trang royalty-free
  - Morse code beep sound
  - Typewriter sound (có thể dùng thay thế)

**Nguồn tải miễn phí:**
- https://freesound.org (tìm: "telegraph", "morse code", "beep")
- https://pixabay.com/sound-effects/ (tìm: "telegraph")
- https://mixkit.co/free-sound-effects/

### 2. `background-music.mp3` (Tùy chọn)
**Nhạc nền**
- Thể loại: Nhạc không lời, bi tráng, mang tính lịch sử
- Thời lượng: 2-5 phút (sẽ lặp lại)
- Âm lượng: Nhẹ nhàng, không át tiếng hiệu ứng
- Gợi ý:
  - Nhạc cách mạng Việt Nam instrumental
  - Nhạc không lời mang tính sử thi
  - Nhạc dân tộc Việt Nam remix nhẹ nhàng

**Nguồn gợi ý:**
- YouTube Audio Library (Creative Commons)
- Bensound.com (miễn phí với attribution)
- Incompetech.com (Kevin MacLeod - royalty free)
- NhacCuaTui (tìm nhạc cách mạng không lời)

## Cách thêm file âm thanh

1. Tải các file âm thanh về
2. Đặt vào thư mục `public/sounds/`
3. Đảm bảo tên file khớp với tên trong code:
   - `telegram-beep.mp3` - Hiệu ứng điện tín
   - `background-music.mp3` - Nhạc nền (tùy chọn)

## Lưu ý

- File âm thanh nên có dung lượng nhỏ (< 5MB) để tải nhanh
- Định dạng MP3 được hỗ trợ tốt nhất trên mọi trình duyệt
- Nếu không muốn dùng nhạc nền, có thể bỏ file `background-music.mp3` và component vẫn hoạt động bình thường

## Testing

Nếu chưa có file âm thanh thật, bạn có thể:
1. Tạm thời comment dòng backgroundMusicUrl trong `app/page.tsx`
2. Hoặc sử dụng file âm thanh mẫu từ các trang miễn phí ở trên

