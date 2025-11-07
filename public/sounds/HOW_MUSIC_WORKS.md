# 🎵 CÁCH HOẠT ĐỘNG CỦA NHẠC NỀN

## 🎯 **Logic Phát Nhạc**

### 1. **Tự Động Phát Khi Vào Trang**
- ✅ Nhạc sẽ **cố gắng tự động phát** ngay khi trang load
- 🔊 Âm lượng mặc định: **30%**
- 🔁 Nhạc tự động **lặp lại** (loop)

### 2. **Nếu Browser Chặn Autoplay**
Một số browser (Chrome, Safari...) chặn autoplay cho đến khi user tương tác:

**Giải pháp tự động:**
- Click chuột bất kỳ → Nhạc tự động phát ✓
- Nhấn phím bất kỳ → Nhạc tự động phát ✓
- Touch màn hình → Nhạc tự động phát ✓

**Giải pháp thủ công:**
- Click button 🎵 ở góc trên phải

### 3. **Nhạc Phát Liên Tục Qua Các Scene**
- Nhạc **KHÔNG** dừng khi chuyển scene
- Chỉ đổi nhạc khi chuyển theme (war → victory)

## 🎼 **Các Loại Nhạc Theo Scene**

### 🔴 **War Theme** (Chiến tranh - Kịch tính)
**Dùng cho các scene:**
- Phòng chờ (waiting-room)
- Quyết định (decision)
- Thắng lợi đầu tiên (first-victories)
- Hà Nội nổi dậy (hanoi-uprising)
- **Báo cáo dồn dập** (nationwide-victory) ← MỚI!

**File:** `/sounds/war-theme.mp3`

### 🌟 **Victory Theme** (Chiến thắng - Huy hoàng)
**Dùng cho:**
- Tuyên ngôn độc lập (independence-day)
- Màn hình Quiz

**File:** `/sounds/victory-theme.mp3`

## 🎮 **Điều Khiển**

### Button Phát/Dừng (🎵)
- ⏸️ (2 thanh): Đang phát → Click để dừng
- ▶️ (tam giác): Đang dừng → Click để phát

### Button Âm Lượng (🔊)
- Hover vào để hiện thanh volume slider
- Kéo để điều chỉnh 0-100%
- Hiển thị % theo thời gian thực

## 📊 **Console Messages**

Khi mở DevTools (F12), bạn sẽ thấy:

### ✅ **Thành công:**
```
✅ Nhạc nền đã tự động phát
✅ Nhạc đã phát sau user interaction
```

### ⚠️ **Cần chú ý:**
```
⚠️ Autoplay bị chặn bởi browser. Click vào trang để phát nhạc.
⚠️ Không tìm thấy file nhạc. Vui lòng xem hướng dẫn...
```

## 🔧 **Troubleshooting**

### ❌ Nhạc không phát?
1. **Chưa có file nhạc** → Xem `MUSIC_README.md`
2. **Browser chặn** → Click vào trang 1 lần
3. **Âm lượng = 0** → Kéo slider lên
4. **Đang mute** → Click button 🔊

### ❌ Nhạc bị ngắt khi đổi scene?
- **KHÔNG nên xảy ra** - đây là bug!
- Nhạc được thiết kế để phát liên tục
- Chỉ đổi file khi chuyển theme (war ↔ victory)

### ❌ Nhạc quá nhỏ/lớn?
- Hover vào 🔊 → Điều chỉnh volume
- Code mặc định: 30% (line 22 trong `background-music.tsx`)

## 💡 **Tips**

1. **Tự động phát tốt nhất trên:**
   - Chrome (sau user interaction)
   - Firefox (thường OK)
   - Edge (thường OK)

2. **Có thể bị chặn trên:**
   - Safari (cần user interaction)
   - Chrome mobile (cần user interaction)

3. **Để test autoplay:**
   - Mở trang mới (Ctrl+Shift+N)
   - Reload trang (Ctrl+R)
   - Check console để xem status

## 🎯 **Tóm Tắt Flow**

```
Vào trang 
  ↓
Cố autoplay
  ↓
  ├─ ✅ Thành công → Phát nhạc war-theme
  └─ ❌ Bị chặn → Chờ user interaction
                   ↓
                   User click/keypress
                   ↓
                   ✅ Phát nhạc

Chuyển scene (war → war)
  ↓
  Nhạc tiếp tục phát (không đổi file)

Chuyển scene (war → victory)
  ↓
  Đổi file nhạc → Tiếp tục phát

User click 🎵
  ↓
  Toggle play/pause
```

---

**Lưu ý:** Nhạc được quản lý bởi component `BackgroundMusic` trong `components/background-music.tsx`

