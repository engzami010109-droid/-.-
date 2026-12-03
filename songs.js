// ==========================================
// CẤU HÌNH THÔNG TIN & MÃ QR GÓP GẠO NUÔI CỪU
// ==========================================
const DONATE_CONFIG = {
  bankId: "MB",
  accountNo: "0386307769",
  accountName: "LE PHU MINH",
  template: "compact2",
  // Đặt tệp ảnh QR của bạn cùng thư mục trên GitHub với tên "qr.png"
  customQrImage: "qr.png"
};

// ==========================================
// DANH SÁCH BÀI HÁT CHIA THEO THỨ TIẾNG (259 bài)
// ==========================================
const SONG_LIST = [
  {
    "title": "1 PHÚT",
    "lang": "Tiếng Việt"
  },
  {
    "title": "5 THÁNG - THSH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "50 CUỘC GỌI NHỠ - TINH HÀ SAY HI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "ANH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Anh Đã Quen Với Cô Đơn",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Bạc Phận",
    "lang": "Tiếng Việt"
  },
  {
    "title": "BÁNH TRÔI NƯỚC",
    "lang": "Tiếng Việt"
  },
  {
    "title": "bao tiền một mớ bình yên",
    "lang": "Tiếng Việt"
  },
  {
    "title": "BẮC BLING",
    "lang": "Tiếng Việt"
  },
  {
    "title": "BÈO ĐẠT MÂY TRỜI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "BÓNG PHÙ HOA",
    "lang": "Tiếng Việt"
  },
  {
    "title": "BÔNG HOA ĐẸP NHẤT",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Buồn Thì Cứ Khóc Đi",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CÓ CHÀNG TRAI VIẾT LÊN CÂY",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Có Không Giữ Mất Đừng Tìm",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Con Cò",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CON ĐƯỜNG HẠNH PHÚC",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CÒN GÌ ĐẸP HƠN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CÔ ĐƠN ANH CŨNG VUI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Cô Đơn trên Sofa",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Cô gái m52",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Cơn Mơ Băng Giá",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Chạm Đáy Nỗi Đau",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Chàng Trai Sơ Mi Hồng",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Chắc ai đó sẽ về",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHÂN TÌNH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHIẾC KHĂN PIÊU",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Chờ Anh Nhé",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHÚNG TA CỦA HIỆN TẠI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHÚNG TA CỦA TƯƠNG LAI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHUYỆN ĐÔI TA",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHUYỆN RẰNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "CHƯA BAO GIỜ - HOÀNG DŨNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Dancing In The Dark",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Dạo Bước HongKong 1999",
    "lang": "Tiếng Việt"
  },
  {
    "title": "DỄ ĐẾN DỄ ĐI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "DIỄM XƯA",
    "lang": "Tiếng Việt"
  },
  {
    "title": "DÙ CHO TẬN THẾ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đã Lỡ Yêu Em Nhiều",
    "lang": "Tiếng Việt"
  },
  {
    "title": "ĐẠI KHẢI HOÀN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đại Lộ Mặt Trời",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đạp Vỡ Cây Đàn",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đất Phương Nam",
    "lang": "Tiếng Việt"
  },
  {
    "title": "ĐI ĐỂ TRỞ VỀ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đi Giữa Trời Rực Rỡ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đoạn Đường Sao Băng",
    "lang": "Tiếng Việt"
  },
  {
    "title": "đưa em về nhà",
    "lang": "Tiếng Việt"
  },
  {
    "title": "ĐỪNG LÀM TRÁI TIM ANH ĐAU",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đừng Như Thói Quen",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Đừng Quên Tên Anh",
    "lang": "Tiếng Việt"
  },
  {
    "title": "ĐƯỜNG TỚI CHỢ EM VỀ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Em Có Nghe",
    "lang": "Tiếng Việt"
  },
  {
    "title": "EM GÁI MƯA",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Em Không Sai, Chúng Ta Sai",
    "lang": "Tiếng Việt"
  },
  {
    "title": "EM XINH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Ghen",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Gói Con Tim Làm Quà",
    "lang": "Tiếng Việt"
  },
  {
    "title": "giá như",
    "lang": "Tiếng Việt"
  },
  {
    "title": "GIẤC MƠ TRƯA",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Gieo Quẻ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Gió Đánh Đò Đưa",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Gió vẫn hát",
    "lang": "Tiếng Việt"
  },
  {
    "title": "GIỮ LẤY LÀM GÌ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Giữa Đại Lộ Đông Tây",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HÀ LAN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HÃY VỀ ĐÂY BÊN ANH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Hẹn ước Từ Hư Vô",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HẾT DUYÊN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HẾT THƯƠNG CẠN NHỚ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HOA HẢI ĐƯỜNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Hoa Nở Không Màu",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HongKong1",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Hồng Nhan",
    "lang": "Tiếng Việt"
  },
  {
    "title": "HƠN CẢ YÊU",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Hương Ngọc Lan",
    "lang": "Tiếng Việt"
  },
  {
    "title": "I do",
    "lang": "Tiếng Việt"
  },
  {
    "title": "IM ĐỢI NGƯỜI ANH THƯƠNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "KÉM DUYÊN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "KIẾP CHỒNG CHUNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Khế ước",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Không Cần",
    "lang": "Tiếng Việt"
  },
  {
    "title": "KHÔNG RA GÌ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Khuôn Mặt Đáng Thương",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Lạ lùng",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Lạc nhau có phải muôn đời",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Lạc Trôi",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Lâu Đài Tình Ái",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Lâu Lắm Ba",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Lời Yêu Ngây Dại",
    "lang": "Tiếng Việt"
  },
  {
    "title": "LỚN RỒI CÒN KHÓC NHÈ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "MADE IN VIETNAM",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Mascara",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Mất Kết Nối",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Mẹ Yêu con",
    "lang": "Tiếng Việt"
  },
  {
    "title": "MỘNG CHIỀU XUÂN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "MỘNG DUYÊN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Một Bước Yêu Vạn Dặm Đau",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Một Vòng Việt Nam",
    "lang": "Tiếng Việt"
  },
  {
    "title": "MRT",
    "lang": "Tiếng Việt"
  },
  {
    "title": "mùa đông",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Mưa thu cho em",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Mùa Xuân Đầu Tiên",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Muộn Rồi Mà Sao Còn",
    "lang": "Tiếng Việt"
  },
  {
    "title": "MƯA VỘI PHÓNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NÀNG THƠ XỨ HUẾ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Nàng Thơ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Niềm Vui Của Em",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NỖI ĐAU GIỮA HÒA BÌNH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Nơi Này Có Anh",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NƠI TÌNH YÊU BẮT ĐẦU",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Nửa Thập Kỷ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Ngàn Năm Ánh Sáng",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Ngày Chưa Giông Bão",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NGÀY ĐẦU TIÊN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Ngày Mai Người Ta Lấy Chồng",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Ngày Này Năm Ấy",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NGÔI NHÀ HẠNH PHÚC",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NHẠT",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Nhất Bái Thiên Địa",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NHỨC TIỀM THỨC",
    "lang": "Tiếng Việt"
  },
  {
    "title": "NHỮNG KẺ MỘNG MƠ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Phép Màu",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Phía Sau Một Cô Gái",
    "lang": "Tiếng Việt"
  },
  {
    "title": "QUA CẦU VÍA BAY",
    "lang": "Tiếng Việt"
  },
  {
    "title": "SAO EM VÔ TÌNH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "SAU LỜI TỪ KHƯỚC",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Sau Tất Cả",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Say You Do",
    "lang": "Tiếng Việt"
  },
  {
    "title": "SECRET",
    "lang": "Tiếng Việt"
  },
  {
    "title": "SIMPLE LOVE",
    "lang": "Tiếng Việt"
  },
  {
    "title": "SÓNG GIÓ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Tàn Dư",
    "lang": "Tiếng Việt"
  },
  {
    "title": "tiny love",
    "lang": "Tiếng Việt"
  },
  {
    "title": "TÌNH CỜ YÊU EM",
    "lang": "Tiếng Việt"
  },
  {
    "title": "TÔI THẤY HOA VÀNG TRÊN CỎ XANH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Túy Âm",
    "lang": "Tiếng Việt"
  },
  {
    "title": "TỨ ĐỔ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Từ Thích Thích Thành Thương Thương",
    "lang": "Tiếng Việt"
  },
  {
    "title": "TỪNG LÀ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "TỪNG QUEN",
    "lang": "Tiếng Việt"
  },
  {
    "title": "THÁNG NĂM",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Tháng Tư Là Lời Nói Dối Của Em",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Thay Tôi Yêu Cô Ấy",
    "lang": "Tiếng Việt"
  },
  {
    "title": "THẾ GIỚI CỦA ANH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Thịnh Vượng Việt Nam Sáng Ngời",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Thuỷ Thần",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Thương em là điều anh không thể ngờ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Tràn Bộ Nhớ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "vai cau noi co khien nguoi thay doi",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Vầng Trăng Khóc",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Vẽ",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Vết Mưa",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Việt Nam Tinh Hoa",
    "lang": "Tiếng Việt"
  },
  {
    "title": "VÔ TÌNH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "WAITING FOR YOU",
    "lang": "Tiếng Việt"
  },
  {
    "title": "W-n - 3107",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Xin Đừng Lặng Im",
    "lang": "Tiếng Việt"
  },
  {
    "title": "XOAY VÒNG",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Xuân Thì",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Xương rồng",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Yêu 5",
    "lang": "Tiếng Việt"
  },
  {
    "title": "YẾU ĐUỐI",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Yêu đương khó quá thì CHẠY VỀ KHÓC VỚI ANH",
    "lang": "Tiếng Việt"
  },
  {
    "title": "Sao mình chưa nắm tay nhau",
    "lang": "Tiếng Việt"
  },
  {
    "title": "3D",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "AT MY WORST",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Attention",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Baby",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Baby One More Time",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Beauty and the Beat",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Billie Jean",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "BIRDS OF A FEATHER",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Can't take my eyes off you",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Dance Monkey",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Die With A Smile",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Dreamers",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Dynamite",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Espresso",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Fairytale",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Fall In Love Alone",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "golden hour",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Gone",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Heal The World",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Heartbreak Anniversary",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "I Love You 3000",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Kill Bill",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Leave the Door Open (2)",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Left and Right",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Legends Never Die",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Lemon Tree",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Lost Stars",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Love Me Like That",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Love Me Like You Do",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Love Yourself",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Made You Look",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Moves Like Jagger",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "My Heart Will Go On",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "My Love",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Nothing Breaks Like A Heart",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "One Call Away",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Peaches",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Perfect",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Roar",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Save Your Tears",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "See You Again",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Senorita",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Seven",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Shape Of You",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "She's Gone",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Someone You Loved",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Standing Next to You",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Sugar - Maroon V",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "SWIM",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Take Me To Your Heart",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Talking To The Moon",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Too Sweet",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "UNDERSTAND",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "UNETHICAL",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Until I Found You",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "We Don't Talk Anymore",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Why Not Me",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Would You Fall in Love with Me Again",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "You Are Not Alone",
    "lang": "Tiếng Anh (US-UK)"
  },
  {
    "title": "Anh Sẽ Đợi",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Chờ Hoa Rơi",
    "lang": "Tiếng Trung"
  },
  {
    "title": "ĐẠI NGƯ",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Hàn chỉ là lướt qua",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Hồng đậu sinh nam quốc",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Khách Bên Bờ",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Kiều",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Lên Núi Hái Trà",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Mãi tây tìm chàng",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Nếu Ánh Trăng Chưa Đến",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Người yêu bỏ lỡ",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Tay Trái Chỉ Trăng",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Thần nữ hủy diệt",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Thousands Of Miles A Common Dream",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Vật Thính",
    "lang": "Tiếng Trung"
  },
  {
    "title": "Xích Linh",
    "lang": "Tiếng Trung"
  },
  {
    "title": "DADDY! DADDY! DO!",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Hana no uta",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Lemon",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Orange - 7!!",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Shinunoga E Wa",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Stay With Me",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Yume Wo Kanaete Doraemon",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "Nandemonaiya",
    "lang": "Tiếng Nhật"
  },
  {
    "title": "BANG BANG BANG",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "Black Swan",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "Ditto",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "EYES, NOSE, LIPS",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "I Miss You - Kim Bum Soo",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "If You",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "NOT CUTE ANYMORE",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "Only",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "Still With You - Beat",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "This Love",
    "lang": "Tiếng Hàn"
  },
  {
    "title": "Nhân Duyên Tiền Định",
    "lang": "Tiếng Thái"
  },
  {
    "title": "Pano/Nangagamba",
    "lang": "Tiếng Philippines"
  }
];
