import type { Scene } from "@/types/scene"

export const scenesData: Scene[] = [
  {
    id: "waiting-room",
    title: "BỘ CHỈ HUY - TÂN TRÀO THÁNG 8 NĂM 1945",
    date: "ĐANG CHỜ TÍN HIỆU... KẾT NỐI...",
    telegrams: [
      {
        title: "THÔNG BÁO KHỞI ĐỘNG",
        date: "13/08/1945",
        content: "HỆ THỐNG LIÊN LẠC ĐƯỢC KÍCH HOẠT.\n\nCHỜ LỆNH TỪ T.Ư...\n\nTẤT CẢ ĐƠN VỊ SẴN SÀNG.",
      },
    ],
  },
  {
    id: "decision",
    title: "THỜI CƠ VÀ QUYẾT ĐỊNH",
    date: "13/08/1945",
    telegrams: [
      {
        title: "TỐI KHẨN - TỪ TRUNG ƯƠNG",
        date: "13/08/1945",
        content:
          "P.X NHẬT TUYÊN BỐ ĐẦU HÀNG ĐỒNG MINH KHÔNG ĐIỀU KIỆN.\n\nT.Ư CHỈ THỊ.\n\nGIỜ TỔNG KHỞI NGHĨA ĐÃ ĐẾN.\n\nCƠ HỘI CHỈ CÓ MỘT.\n\nLẬP TỨC HÀNH ĐỘNG. STOP.",
        mediaButton: "XEM HỒ SƠ: QUYẾT ĐỊNH LỊCH SỬ",
        media: [
          {
            type: "image",
            src: "/quan_lenh_so_1.jpg",
            caption: "Quân lệnh số 1 của Uỷ ban Khởi nghĩa toàn quốc, ngày 13-8-1945.",
          },
          {
            type: "image",
            src: "/lan_na_nua.png",
            caption: "Lán Nà Nưa - nơi diễn ra Hội nghị cán bộ toàn quốc của Đảng 13-8",
          },
          {
            type: "image",
            src: "/vo_nguyen_giap_ho_chi_minh.jpg",
            caption: "Chủ tịch Hồ Chí Minh và Đại tướng Võ Nguyên Giáp",
          }
        ],
      },
    ],
    nextButtonLabel: "TIẾP TỤC CHIẾN DỊCH",
  },
  {
    id: "first-victories",
    title: "NHỮNG THẮNG LỢI ĐẦU TIÊN",
    date: "18/08/1945",
    telegrams: [
      {
        title: "BÁO CÁO TỪ QUÂN GIẢI PHÓNG",
        date: "16/08/1945",
        content:
          "ĐỘI QUÂN DO ĐỒNG CHÍ VÕ NGUYÊN GIÁP CHỈ HUY ĐÃ XUẤT PHÁT TỪ TÂN TRÀO.\n\nTIẾN VỀ THÁI NGUYÊN.\n\nMỞ ĐƯỜNG VỀ HÀ NỘI. STOP.",
        media: [
          {
            type: "image",
            src: "/hoi_nghi_tan_trao.jpg",
            caption: "Hội nghị Tân Trào",
          },
          {
            type: "image",
            src: "/tan_trao_3.jpg",
            caption: "Đại hội đại biểu Quốc dân họp dưới cây đa Tân Trào ngày 16/8/1945",
          },
          {
            type: "image",
            src: "/nhan_dan_khoi_nghia_1.jpg",
            caption: "Quân đội Nhân Dân Việt Nam",
          },
          {
            type: "image",
            src: "/quan_doi_vn.jpg",
            caption: "Quân đội Nhân Dân Việt Nam",
          }
          //https://www.youtube.com/watch?v=u7kjhRCfj2o
        ]
      },
      {
        title: "BÁO CÁO DỒN DẬP",
        date: "18/08/1945",
        content:
          "BỐN TỈNH GIÀNH CHÍNH QUYỀN SỚM NHẤT:\n\n• BẮC GIANG \n• HẢI DƯƠNG \n• HÀ TĨNH \n• QUẢNG NAM \n\nTHẾ THẮNG ĐANG MỞ RỘNG. STOP.",
        mediaButton: "XEM HỒ SƠ: KHÍ THẾ CÁC TỈNH",
        media: [
          {
            type: "image",
            src: "/soiden.jpg",
            caption: "Soi Đền - địa điểm huấn luyện quân sự và chính trị của Đảng tại Bắc Giang trong thời kỳ Cách mạng Tháng Tám",
          },
          {
            type: "image",
            src: "/hai_duong.jpg",
            caption: "Mít tinh chào mừng Cách mạng Tháng Tám thành công năm 1945 tại thị xã Hải Dương",
          },
          {
            type: "image",
            src: "/hatinh.jpg",
            caption: "Trận địa pháo phòng không dưới Núi Nài bảo vệ thị xã Hà Tĩnh",
          },
          {
            type: "image",
            src: "/quangnam.jpg",
            caption: "Nhân dân Hội An khởi nghĩa giành chính quyền ngày 18.8.1945",
          },

        ],
      },

    ],
    nextButtonLabel: "TRỌNG TÂM: HƯỚNG VỀ HÀ NỘI",
  },
  {
    id: "hanoi-uprising",
    title: "HÀ NỘI SÔI SỤC VÀ TOÀN THẮNG",
    date: "19/08/1945",
    telegrams: [
      {
        title: "HỎA TỐC - TỪ HÀ NỘI",
        date: "19/08/1945",
        content:
          "MÍT TINH TẠI NHÀ HÁT LỚN TRỞ THÀNH BIỂU TÌNH QUY MÔ LỚN.\n\nQUẦN CHÚNG ĐÃ ĐÁNH CHIẾM BẮC BỘ PHỦ VÀ CÁC CÔNG SỞ ĐỊCH.\n\nHÀ NỘI TOÀN THẮNG! STOP.",
        mediaButton: "XEM HỒ SƠ: HÀ NỘI NỔI DẬY",
        media: [
          {
            type: "image",
            src: "/mit_tinh_nha_hat_lon_2.jpg",
            caption: "Biển người mít-tinh khổng lồ trước Nhà hát Lớn Hà Nội",
          },
          {
            type: "image",
            src: "/bac_bo_phu.jpg",
            caption: "Ngày 19/8/1945, sau cuộc mít tinh tại Quảng trường Nhà hát Lớn, quần chúng nhân dân Thủ đô đã đánh chiếm Bắc Bộ phủ, cơ quan đầu não của chính quyền tay sai Pháp ở Bắc Bộ",
          }
        ],
      },
    ],
    nextButtonLabel: "TIẾP TỤC CÁC MẶT TRẬN",
  },
  {
    id: "nationwide-victory",
    title: "CÁC TRUNG TÂM KHÁC VÀ TỔNG KẾT",
    date: "23-28/08/1945",
    telegrams: [
      {
        title: "BÁO CÁO DỒN DẬP - TỪ TRUNG BỘ VÀ NAM BỘ",
        date: "23-25/08/1945",
        content:
          "HUẾ GIÀNH CHÍNH QUYỀN (23/8).\n\nVUA BẢO ĐẠI XIN THOÁI VỊ.\n\nSÀI GÒN GIÀNH CHÍNH QUYỀN (25/8). STOP.",
        media: [
          {
            type: "image",
            src: "/bao_dai_thoai_vi.jpg",
            caption: "Vua Bảo Đại trao ấn kiếm tại Ngọ Môn (30/8/1945)",
          }
        ],
      },
      {
        title: "BÁO CÁO TỔNG KẾT - TỔNG BỘ",
        date: "28/08/1945",
        content:
          "TỔNG KHỞI NGHĨA ĐÃ THÀNH CÔNG TRONG CẢ NƯỚC.\n\nTIẾN TRÌNH NHANH CHÓNG, ÍT ĐỔ MÁU, THẮNG LỢI TRONG VÒNG 15 NGÀY.\n\nCHUẨN BỊ CHO ĐẠI LỄ ĐỘC LẬP. STOP.",
        mediaButton: "XEM HỒ SƠ: TOÀN DÂN VÙNG LÊN",
        media: [
          {
            type: "image",
            src: "/sai_gon_1.jpg",
            caption: "Khởi nghĩa giành chính quyền tại Sài Gòn ngày 25/8/1945",
          }
        ],
      },
    ],
    nextButtonLabel: "TIẾN ĐẾN NGÀY ĐỘC LẬP - 02/09/1945",
  },
  {
    id: "independence-day",
    title: "NGÀY ĐỘC LẬP VĨ ĐẠI",
    date: "02/09/1945",
    telegrams: [
      {
        title: "TUYÊN NGÔN ĐỘC LẬP",
        date: "02/09/1945 - QUẢNG TRƯỜNG BA ĐÌNH",
        content:
          '"NƯỚC VIỆT NAM CÓ QUYỀN HƯỞNG TỰ DO VÀ ĐỘC LẬP, VÀ SỰ THẬT ĐÃ THÀNH MỘT NƯỚC TỰ DO, ĐỘC LẬP.\n\nTOÀN THỂ DÂN TỘC VIỆT NAM QUYẾT ĐEM TẤT CẢ TINH THẦN VÀ LỰC LƯỢNG, TÍNH MẠNG VÀ CỦA CẢI ĐỂ GIỮ VỮNG QUYỀN TỰ DO, ĐỘC LẬP ẤY!"\n\n- CHỦ TỊCH HỒ CHÍ MINH',
        mediaButton: "XEM HỒ SƠ: NGÀY ĐỘC LẬP",
        media: [
          {
            type: "video",
            src: "/tuyen_ngon_doc_lap.mp4",
            caption: "Toàn cảnh Quảng trường Ba Đình ngày 2/9/1945",
          }
        ],
      },
    ],
  },
]
