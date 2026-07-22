export const ROUTES = [
  { key: "intro", path: "/gioi-thieu" },
  { key: "menu", path: "/menu" },
  { key: "activities", path: "/hoat-dong" },
  { key: "careers", path: "/tuyen-dung" },
  { key: "store", path: "/cua-hang" },
  { key: "contact", path: "/lien-he" },
];

import { getAssetUrl } from "../config/assets.js";

export const DEFAULT_ROUTE_KEY = ROUTES[0].key;
export const DEFAULT_PATH = ROUTES[0].path;
export const LANGUAGE_STORAGE_KEY = "caphedam-language";
export const SUPPORTED_LANGUAGES = ["vi", "en"];

const FACEBOOK_ICON_SRC = getAssetUrl("/images/ui/facebook.png");

export const CONTENT = {
  vi: {
    meta: {
      title: "Cà phê Đạm | Cà phê mang về",
      description:
        "Cà phê Đạm là quán cà phê takeaway tại TP.HCM, tập trung pha nhanh, đóng gói chắc tay và phục vụ nhịp sống bận rộn.",
      keywords:
        "ca phe dam, ca phe mang ve, quan ca phe takeaway, ca phe tphcm, giao nuoc lan can",
      siteName: "Cà phê Đạm",
      themeColor: "#5f3723",
    },
    ui: {
      skipNavigation: "Bỏ qua điều hướng",
      mainNavigation: "Điều hướng chính",
      footerNavigation: "Điều hướng chân trang",
      openMenu: "Mở menu điều hướng",
      closeMenu: "Đóng menu điều hướng",
      languageSwitch: "Chọn ngôn ngữ",
      vietnamese: "Tiếng Việt",
      english: "Tiếng Anh",
    },
    brand: {
      name: "Cà phê Đạm",
      subtitle: "Cà phê mang về",
      wordmark: {
        script: "Cà Phê",
        display: "Đạm",
      },
      logoAlt: "Logo Cà phê Đạm",
    },
    header: {
      availabilityLabel: "Mở cửa mỗi ngày",
      availabilityHours: "6:00 - 17:00",
      statusOpen: "Đang mở",
      statusClosed: "Đã đóng",
    },
    supportKnowledge: {
      paymentPolicy:
        "Quán tạm thời không nhận chuyển khoản, quý khách hỗ trợ đưa tiền mặt giúp quán.",
      cornMilkPackaging: "Sữa bắp được bán theo chai.",
      icedTeaPurchasePolicy:
        "Trà đá chỉ được mua kèm khi khách mua ít nhất một ly nước bất kỳ hoặc một chai sữa bắp. Quán không bán riêng trà đá.",
      icedTeaContainerPolicy:
        "Quán thu 1k cho ly đựng trà đá, không tính tiền nước trà đá. Nếu khách mang theo bình để đựng trà đá thì quán không thu khoản 1k tiền ly.",
      cornMilkCupPolicy:
        "Khi mua một chai sữa bắp, nếu khách cần thêm ly để dùng thì cứ hỏi quán; quán không thu thêm tiền ly.",
      deliveryOrderGuide: [
        "Cho quán biết tên người nhận.",
        "Ghi rõ số lượng, tên món và size của từng món.",
        "Cà phê đá, cà phê sữa và cacao có thể chọn: đắng, hơi đắng, ngọt hoặc hơi ngọt. Trà, cam và chanh dây có thể chọn: chua, hơi chua, ngọt hoặc hơi ngọt. Nếu uống vị vừa thì không cần dặn, nhân viên sẽ làm mức vừa mặc định.",
        "Nếu đặt nhiều món, nhớ ghi tổng cộng bao nhiêu ly để quán đối chiếu và tránh nhầm lẫn.",
      ],
      deliveryOrderExample:
        "Ví dụ: 1 ly cam lớn hơi ngọt, 3 ly cà phê sữa nhỏ đắng, 1 ly cacao nhỏ ngọt, 1 ly Lipton tắc lớn chua. Tổng cộng 6 ly.",
    },
    navLabels: {
      intro: "Giới thiệu",
      process: "Quy trình",
      menu: "Thực đơn",
      reviews: "Đánh giá",
      activities: "Hoạt động",
      careers: "Tuyển dụng",
      store: "Cửa hàng",
      contact: "Liên hệ",
    },
    intro: {
      eyebrow: "Nhanh • Chuẩn vị • Mang đi",
      title: "Cà phê Đạm tối ưu cho một trải nghiệm mang về gọn và chuẩn.",
      description:
        "Chúng tôi vận hành theo mô hình takeaway để rút ngắn thời gian chờ, giữ chất lượng ổn định và giúp khách nhận ly nhanh trong mọi khung giờ.",
      primaryAction: "Xem thực đơn",
      secondaryAction: "Tìm chi nhánh gần bạn",
      trustList: [
        "Pha theo công thức nhất quán để ly đầu và ly sau đều giữ cùng độ đậm.",
        "Đóng nắp chắc tay, dễ mang đi và hạn chế đổ tràn khi di chuyển.",
        "Luồng phục vụ gọn, phù hợp khách ghé nhanh buổi sáng, buổi trưa và cuối ngày.",
      ],
      badge: "Cà phê mang đi",
      openHours: "Mở cửa mỗi ngày 6:00 - 17:00",
      imageAlt: "Đồ uống mang về tại Cà phê Đạm",
      serviceModelLabel: "Mô hình phục vụ",
      serviceModelTitle: "Gọi tại quầy, lấy nhanh, mang đi liền.",
      miniStatValue: "100%",
      miniStatLabel: "tập trung cho mang về",
    },
    stats: [
      { value: "2-7 phút", label: "thời gian chuẩn bị mỗi đơn" },
      { value: "6 chi nhánh", label: "đã cập nhật địa chỉ thực tế" },
      { value: "6:00-17:00", label: "phục vụ liên tục mỗi ngày" },
    ],
    about: {
      sectionKicker: "Giới thiệu",
      title: "Không dàn trải vào chỗ ngồi, chỉ tập trung vào tốc độ ra món và độ ổn định.",
      description:
        "Toàn bộ không gian vận hành được thiết kế để khách gọi nhanh, nhân viên pha gọn và bàn giao chính xác mà không làm loãng trải nghiệm chính của quán.",
      pillars: [
        {
          title: "Chuẩn vị theo từng món",
          text: "Công thức được giữ nhất quán để khách quay lại vẫn nhận đúng độ đậm, độ ngọt và hậu vị quen thuộc.",
          metric: "Ưu tiên ổn định",
        },
        {
          title: "Tốc độ xử lý rõ ràng",
          text: "Quầy nhận món, pha chế và bàn giao được tách nhịp hợp lý để giảm ùn đơn trong giờ cao điểm.",
          metric: "Gọn trong giờ đông",
        },
        {
          title: "Đóng gói chắc và sạch",
          text: "Ly được kiểm tra nắp, tem và tình trạng trước khi giao để khách mang đi an tâm hơn.",
          metric: "Ưu tiên trải nghiệm di chuyển",
        },
      ],
      panelKicker: "Cam kết vận hành",
      panelTitle: "Một ly takeaway tốt phải vừa nhanh vừa đáng tin.",
      panelText:
        "Cà phê Đạm giữ nhịp phục vụ ngắn, rõ và kiểm soát tốt từng bước để khách không phải đổi lấy tốc độ bằng chất lượng.",
      experiencePoints: [
        {
          title: "Menu dễ đọc tại quầy",
          text: "Thông tin món, mức giá và gợi ý chọn món được trình bày gọn để khách quyết định nhanh hơn.",
        },
        {
          title: "Luồng thao tác mạch lạc",
          text: "Nhân viên xác nhận món, điều chỉnh đường đá, rồi mới chuyển sang pha để giảm sửa đơn về sau.",
        },
        {
          title: "Bàn giao chắc tay",
          text: "Mỗi ly được kiểm tra trước khi giao, đặc biệt với đơn nhiều ly và đơn cần mang đi xa hơn.",
        },
      ],
    },
    service: {
      sectionKicker: "Trước khi ghé quán",
      title: "Một vài nguyên tắc nhỏ giúp trải nghiệm takeaway mượt hơn rất nhiều.",
      description:
        "Vì quán tối ưu cho tốc độ và nhịp phục vụ, việc chuẩn bị trước món muốn gọi sẽ giúp đơn ra nhanh và chính xác hơn.",
      items: [
        {
          eyebrow: "Chỉ bán mang đi",
          title: "Không phục vụ ngồi lại",
          text: "Quán tập trung cho nhu cầu mua mang đi, nên toàn bộ trải nghiệm được thiết kế để khách ghé nhanh và rời quầy gọn.",
        },
        {
          eyebrow: "Gọi món rõ từ đầu",
          title: "Báo rõ tùy chỉnh từ đầu",
          text: "Đường, đá và các ghi chú nên được xác nhận ngay lúc gọi món để giữ luồng pha chế liền mạch.",
        },
        {
          eyebrow: "Sẵn sàng giờ cao điểm",
          title: "Đơn nhiều ly vẫn giữ nhịp",
          text: "Nếu gọi nhiều món, nhân viên sẽ xác nhận lại danh sách để hạn chế nhầm lẫn khi bàn giao.",
        },
      ],
    },
    faq: {
      sectionKicker: "Câu hỏi thường gặp",
      title: "Những điều khách hay hỏi trước khi ghé mua mang về.",
      description:
        "Nếu bạn cần thêm thông tin về chi nhánh, định vị hoặc cách gọi món, phần dưới đây là những câu trả lời nhanh nhất.",
      items: [
        {
          question: "Quán có chỗ ngồi lại không?",
          answer:
            "Không. Cà phê Đạm tập trung hoàn toàn cho mô hình mua mang về để giữ nhịp ra món nhanh và gọn.",
        },
        {
          question: "Có thể điều chỉnh độ ngọt và đá không?",
          answer:
            "Có. Bạn chỉ cần báo rõ với nhân viên ngay khi gọi món để quầy xác nhận trước khi pha.",
        },
        {
          question: "Giờ cao điểm quán có ra món chậm không?",
          answer:
            "Tốc độ có thể thay đổi theo lượng đơn, nhưng luồng vận hành được tối ưu để vẫn giữ thời gian chờ ở mức hợp lý.",
        },
        {
          question: "Có hỗ trợ giao nước lân cận không?",
          answer:
            "Tùy chi nhánh và từng khung giờ. Bạn nên liên hệ trực tiếp chi nhánh gần nhất để được xác nhận chính xác hơn.",
        },
      ],
    },
    features: {
      sectionKicker: "Điểm nổi bật",
      title: "Ba điều giúp Cà phê Đạm khác biệt trong trải nghiệm mang về.",
      description:
        "Điểm mạnh của quán không nằm ở việc làm nhiều thứ cùng lúc, mà ở việc làm thật tốt đúng nhu cầu takeaway.",
      items: [
        {
          title: "Chỉ tập trung cho mua mang về",
          text: "Không gian và quy trình đều phục vụ một mục tiêu rõ ràng: gọi món nhanh, lấy ly gọn, di chuyển thuận tiện.",
        },
        {
          title: "Tốc độ không làm giảm chất lượng",
          text: "Chuẩn công thức được giữ chặt để ly ra nhanh nhưng vẫn đúng độ đậm, độ ngọt và cảm giác uống quen thuộc.",
        },
        {
          title: "Hệ thống nhiều chi nhánh dễ chọn",
          text: "Khách có thể xem chi nhánh thật, đồng bộ với Google Maps và chọn vị trí phù hợp hơn ngay trên trang.",
        },
      ],
    },
    process: {
      sectionKicker: "Quy trình phục vụ",
      title: "Quy trình vận hành tại quầy từ Order đến bàn giao món.",
      description:
        "Các vị trí Order, Bấm máy, Múc đá và Pha chế phối hợp theo thứ tự rõ ràng để ra món nhanh và hạn chế sai đơn.",
      items: [
        {
          title: "Order tiếp nhận món tại vị trí khách",
          text: "Vì quán là mô hình mang về, nhân viên Order chủ động đến chỗ khách đang đậu xe hoặc đang đứng để nhận món và ghi nhận tùy chỉnh theo khẩu vị.",
        },
        {
          title: "Order chốt món và báo Bấm máy",
          text: "Sau khi xác nhận đơn, nhân viên Order chốt món và thông báo cho nhân viên Bấm máy nhập đơn trên Ocha.",
        },
        {
          title: "Bấm máy nhập Ocha và báo Pha chế",
          text: "Nhân viên Bấm máy nhập đầy đủ thông tin đơn trên máy Ocha rồi báo lại cho nhân viên Pha chế.",
        },
        {
          title: "Múc đá chuyển cho Pha chế",
          text: "Nhân viên Múc đá chuẩn bị lượng đá theo yêu cầu và đưa đá đã múc cho nhân viên Pha chế.",
        },
        {
          title: "Pha chế hoàn thành món",
          text: "Nhân viên Pha chế thực hiện món theo công thức, sau đó đặt món lên quầy để chờ hoàn tất đóng gói.",
        },
        {
          title: "Bấm máy đóng nắp và cho bao chữ T",
          text: "Món sau khi pha xong sẽ được nhân viên Bấm máy đóng nắp lại và cho vào bao chữ T.",
        },
        {
          title: "Order giao món và thanh toán",
          text: "Nhân viên Order đưa món cho khách và thu tiền; trong một số tình huống có thể thu trước để tránh mất thời gian.",
        },
      ],
      noteTitle: "Lưu ý phối hợp trong ca",
      noteItems: [
        "Order cần chốt đủ tùy chỉnh trước khi chuyển thông tin cho Bấm máy.",
        "Bấm máy và Pha chế nên xác nhận nhanh lại đơn để giảm sai sót trong giờ đông.",
        "Có thể thu tiền trước ở một số đơn để rút ngắn thời gian bàn giao.",
      ],
    },
    menu: {
      sectionKicker: "Thực đơn nổi bật",
      title: "Menu tại quầy Cà phê Đạm.",
      description:
        "Giá dưới đây được cập nhật theo bảng menu quán. Món có 2 size sẽ hiển thị M/L, món một size sẽ ghi một mức giá.",
      legendaryGreeting: {
        lead: "Hôm nay có",
        highlight: "sữa bắp",
        signature: "mẹ Gấu nấu!",
      },
      visualSlotLabel: "Ảnh món",
      visualSlotHint: "",
      searchLabel: "Tìm món nhanh",
      searchPlaceholder: "Tìm theo tên món, mô tả hoặc tag…",
      filterLabel: "Phân loại theo nhóm món",
      allTagLabel: "Tất cả",
      tagOrder: ["Cà phê", "Trà", "Cam", "Khác"],
      clearFiltersLabel: "Xóa bộ lọc",
      resultsPrefix: "Hiển thị",
      resultsSuffix: "món",
      emptyTitle: "Không tìm thấy món phù hợp",
      emptyDescription: "Thử từ khóa khác hoặc chọn lại tag để xem toàn bộ menu.",
      items: [
        {
          name: "Cà phê đá",
          tag: "Cà phê",
          desc: "Cà phê đen đá truyền thống, vị đậm và hậu sạch.",
          price: "M 15k • L 19k",
          note: "Đậm vị nguyên bản",
          image: null,
          imageAlt: "Cà phê đá",
        },
        {
          name: "Cà phê sữa đá",
          tag: "Cà phê",
          desc: "Cà phê sữa đá đậm vị, cân bằng giữa robusta và sữa đặc.",
          price: "M 17k • L 21k",
          note: "Đá vừa, dễ uống mỗi ngày",
          image: "/images/menu/ca_phe_sua.jpg",
          imageAlt: "Cà phê sữa đá",
        },
        {
          name: "Cà phê sữa tươi",
          tag: "Cà phê",
          desc: "Sữa tươi giúp vị cà phê mềm hơn, hậu vị nhẹ và thơm.",
          price: "M 18k • L 22k",
          note: "Êm vị, dễ uống",
          image: "/images/menu/ca_phe_sua_tuoi.jpg",
          imageAlt: "Cà phê sữa tươi",
        },
        {
          name: "Sữa tươi cà phê",
          tag: "Cà phê",
          desc: "Tỷ lệ sữa cao hơn, vị mượt và thơm nhẹ mùi cà phê.",
          price: "M 19k • L 23k",
          note: "Thiên sữa, mượt vị",
          image: "/images/menu/sua_tuoi_ca_phe.jpg",
          imageAlt: "Sữa tươi cà phê",
        },
        {
          name: "Bạc xỉu",
          tag: "Cà phê",
          desc: "Thiên sữa, hậu cà phê nhẹ, phù hợp khách thích vị êm.",
          price: "M 18k • L 22k",
          note: "Nhẹ cà phê, dễ uống",
          image: null,
          imageAlt: "Bạc xỉu",
        },
        {
          name: "Cà phê Baileys",
          tag: "Cà phê",
          desc: "Hậu vị ấm nhẹ và thơm béo, phù hợp khách thích tầng vị đậm.",
          price: "M 29k • L 34k",
          note: "Món cà phê đặc biệt",
          image: "/images/menu/ca_phe_baileys.jpg",
          imageAlt: "Cà phê Baileys",
        },
        {
          name: "Cà phê Midori",
          tag: "Cà phê",
          desc: "Biến tấu hương vị mới lạ trên nền cà phê đậm.",
          price: "M 29k • L 34k",
          note: "Hương vị lạ miệng",
          image: "/images/menu/ca_phe_midori.jpg",
          imageAlt: "Cà phê Midori",
        },
        {
          name: "Cà phê Tiramisu",
          tag: "Cà phê",
          desc: "Vị cà phê hòa cùng hương kem bánh nhẹ và dễ chịu.",
          price: "M 26k • L 30k",
          note: "Béo nhẹ, thơm dịu",
          image: "/images/menu/ca_phe_tiramisu.jpg",
          imageAlt: "Cà phê Tiramisu",
        },
        {
          name: "Tắc xí muội",
          tag: "Khác",
          desc: "Chua thanh của tắc kết hợp hậu mặn ngọt nhẹ từ xí muội.",
          price: "M 18k • L 22k",
          note: "Giải khát dễ uống",
          image: "/images/menu/tac_xi_muoi.jpg",
          imageAlt: "Tắc xí muội",
        },
        {
          name: "Chanh dây",
          tag: "Khác",
          desc: "Vị chanh dây tươi, thơm rõ và cân bằng độ chua ngọt.",
          price: "M 18k • L 22k",
          note: "Mát lạnh, thơm trái cây",
          image: "/images/menu/chanh_day.jpg",
          imageAlt: "Chanh dây",
        },
        {
          name: "Ca cao sữa cà phê",
          tag: "Khác",
          desc: "Kết hợp vị cacao đậm với sữa và chút hậu cà phê.",
          price: "M 24k • L 29k",
          note: "Đậm vị, thơm béo",
          image: "/images/menu/cacao.jpg",
          imageAlt: "Ca cao sữa cà phê",
        },
        {
          name: "Sữa bắp",
          tag: "Khác",
          desc: "Sữa bắp thơm vị bắp, ngọt nhẹ và dễ uống.",
          price: "15k",
          note: "Ngọt nhẹ, thơm bắp",
          image: null,
          imageAlt: "Sữa bắp",
        },
        {
          name: "Yakult",
          tag: "Khác",
          desc: "Thức uống chua ngọt nhẹ, mát và dễ uống.",
          price: "M 18k • L 22k",
          note: "Thanh mát, dễ uống",
          image: null,
          imageAlt: "Yakult",
        },
        {
          name: "Trà đá",
          tag: "Khác",
          desc: "Trà đá truyền thống dùng kèm, mát và nhẹ vị.",
          price: "1k",
          note: "Gọi thêm tại quầy",
          image: null,
          imageAlt: "Trà đá",
        },
        {
          name: "Cà phê gói 250 gram",
          tag: "Khác",
          desc: "Cà phê đóng gói 250 gram, tiện mang về và pha tại nhà.",
          price: "70k",
          note: "Sản phẩm đóng gói",
          image: null,
          imageAlt: "Cà phê gói 250 gram",
        },
        {
          name: "Cà phê gói 500 gram",
          tag: "Khác",
          desc: "Cà phê đóng gói 500 gram cho nhu cầu sử dụng thường xuyên.",
          price: "137k",
          note: "Sản phẩm đóng gói",
          image: null,
          imageAlt: "Cà phê gói 500 gram",
        },
        {
          name: "Lipton tắc",
          tag: "Trà",
          desc: "Nền trà Lipton thanh nhẹ, kết hợp vị tắc tươi mát.",
          price: "M 15k • L 19k",
          note: "Nhẹ trà, dễ uống",
          image: "/images/menu/lipton_tac.jpg",
          imageAlt: "Lipton tắc",
        },
        {
          name: "Lipton sữa (tắc)",
          tag: "Trà",
          desc: "Trà Lipton pha cùng sữa cho vị tròn hơn và hậu dịu.",
          price: "M 18k • L 22k",
          note: "Trà sữa kiểu quán",
          image: "/images/menu/lipton_sua.jpg",
          imageAlt: "Lipton sữa",
        },
        {
          name: "Lipton xí muội",
          tag: "Trà",
          desc: "Trà chua ngọt hài hòa, thêm chiều sâu vị từ xí muội.",
          price: "M 18k • L 22k",
          note: "Chua ngọt đậm vị",
          image: "/images/menu/lipton_xi_muoi.jpg",
          imageAlt: "Lipton xí muội",
        },
        {
          name: "Lipton mật ong (tắc)",
          tag: "Trà",
          desc: "Trà tắc dịu lại với mật ong, thơm và dễ uống.",
          price: "M 21k • L 25k",
          note: "Mật ong cân vị chua",
          image: "/images/menu/tac_tuoi.jpg",
          imageAlt: "Lipton mật ong tắc",
        },
        {
          name: "Lipton Midori",
          tag: "Trà",
          desc: "Biến tấu trà Lipton với hương Midori nổi bật.",
          price: "M 28k • L 32k",
          note: "Hương vị đặc biệt",
          image: "/images/menu/lipton_midori.jpg",
          imageAlt: "Lipton Midori",
        },
        {
          name: "Cam vắt",
          tag: "Cam",
          desc: "Cam vắt tươi, vị chua ngọt tự nhiên và dễ uống.",
          price: "M 18k • L 22k",
          note: "Món trái cây cơ bản",
          image: "/images/menu/cam_vat.jpg",
          imageAlt: "Cam vắt",
        },
        {
          name: "Cam sữa",
          tag: "Cam",
          desc: "Vị cam tươi kết hợp cùng sữa cho cảm giác mượt hơn.",
          price: "M 21k • L 25k",
          note: "Chua béo cân bằng",
          image: "/images/menu/cam_sua.jpg",
          imageAlt: "Cam sữa",
        },
        {
          name: "Cam mật ong",
          tag: "Cam",
          desc: "Cam tươi dịu hơn nhờ mật ong, thơm và dễ uống.",
          price: "M 21k • L 25k",
          note: "Mật ong cân vị chua",
          image: null,
          imageAlt: "Cam mật ong",
        },
        {
          name: "Cam xí muội",
          tag: "Cam",
          desc: "Cam chua ngọt thêm chút xí muội, vị rõ và bắt miệng.",
          price: "M 21k • L 25k",
          note: "Đậm vị trái cây",
          image: "/images/menu/cam_xi_muoi.jpg",
          imageAlt: "Cam xí muội",
        },
        {
          name: "Cam Midori",
          tag: "Cam",
          desc: "Cam tươi với hương Midori cho hậu vị nổi bật.",
          price: "M 29k • L 34k",
          note: "Món cam đặc biệt",
          image: "/images/menu/cam_midori.jpg",
          imageAlt: "Cam Midori",
        },
      ],
      optionTitle: "Ghi chú nhanh khi gọi món",
      options: [
        "Món có 2 size sẽ ghi rõ M/L; món một size chỉ có một mức giá.",
        "Bạn có thể báo mức đường và đá ngay lúc gọi để quầy làm đúng khẩu vị.",
        "Quán có trà đá nhưng quán xin phép lấy 1k tiền ly ạ",
      ],
      deliveryNotice: {
        kicker: "Hỗ trợ giao nước",
        title: "Quán có hỗ trợ giao nước cho các khu vực lân cận chi nhánh.",
        description:
          "Bạn vui lòng liên hệ cửa hàng gần bạn để nhân viên tư vấn khu vực giao và thời gian nhận đơn cụ thể.",
        contactHint: "Bạn cũng có thể đặt món nhanh qua ứng dụng Shopee Food.",
        contactAction: "Tìm cửa hàng gần bạn",
        shopeeFoodAction: "Đặt qua Shopee Food",
        shopeeFoodHref: "https://shopeefood.vn/ho-chi-minh/dam-cafe-tra",
      },
    },
    reviews: {
      sectionKicker: "Khách chia sẻ",
      title: "Phản hồi đa dạng từ nhiều nhóm khách mang về mỗi ngày.",
      description:
        "Đánh giá không chỉ đến từ khách quen buổi sáng mà còn từ đơn văn phòng, khách cần tùy chỉnh khẩu vị và khách mua nhiều ly mang đi.",
      items: [
        {
          author: "Chị Lan, Quận 3",
          role: "Khách đi làm buổi sáng",
          text: "Mình hay ghé trước giờ làm, nhân viên Order ra tận chỗ mình đậu xe để nhận món nên rất nhanh, không phải mất thêm thời gian tìm chỗ đứng chờ.",
        },
        {
          author: "Anh Huy, Quận 10",
          role: "Khách đặt theo nhóm văn phòng",
          text: "Mỗi lần mình đặt 6-8 ly cho team, quán vẫn chia nhịp rõ ràng, giao đúng món theo thứ tự và không bị rối dù giờ khá đông.",
        },
        {
          author: "Bạn Thảo, Quận 1",
          role: "Sinh viên học ca chiều",
          text: "Mình thường chọn ly size M giữa buổi, vị khá ổn định và dễ uống. Gọi món xong nhận ly cũng nhanh nên kịp giờ vào lớp.",
        },
        {
          author: "Chú Nam, Tân Bình",
          role: "Tài xế công nghệ",
          text: "Đi tuyến liên tục nên mình cần quán xử lý nhanh. Ở đây thao tác gọn và rõ, lấy ly xong đi tiếp rất thuận nhịp chạy xe.",
        },
        {
          author: "Chị Mai, Bình Thạnh",
          role: "Khách hay tùy chỉnh đường đá",
          text: "Mình hay chỉnh ít ngọt và ít đá, quán xác nhận lại ngay từ đầu nên ly nhận được đúng ý, không phải sửa lại sau khi pha.",
        },
        {
          author: "Anh Khoa, Phú Nhuận",
          role: "Khách mua mang về cho gia đình",
          text: "Mua nhiều ly để mang về xa mà nắp vẫn chắc, bao gọn và dễ cầm. Cảm giác quán làm kỹ phần bàn giao nên khá yên tâm.",
        },
      ],
      noteTitle: "Điểm khách nhắc nhiều",
      noteItems: [
        "Nhân viên có thể nhận order ngay tại vị trí khách đậu xe hoặc đang đứng chờ.",
        "Đơn nhiều ly vẫn được giữ thứ tự bàn giao rõ ràng.",
        "Tùy chỉnh khẩu vị thường được xác nhận đủ trước khi pha.",
        "Đóng gói chắc tay, phù hợp khách cần mang đi xa.",
      ],
    },
    activities: {
      sectionKicker: "Hoạt động",
      title: "Các hoạt động nội bộ giúp đội ngũ giữ nhịp với nhau ngoài giờ bán.",
      description:
        "Ngoài thời gian đứng quầy, đội ngũ vẫn có những hoạt động riêng để giữ sức bền, gắn kết, chăm không gian quán và chuẩn bị cho các dịp đặc biệt.",
      overviewLabel: "Mở rộng theo nhu cầu",
      overviewTitle: "Trang này được dựng theo dạng nhóm nội dung để quán có thể thêm hoạt động mới bất cứ lúc nào.",
      overviewText:
        "Hiện mình khởi tạo sẵn 4 nhóm: thể thao, du lịch, dọn vệ sinh và đón lễ. Khi cần, chỉ việc thêm nhóm mới vào danh sách bên dưới là có thêm block hiển thị tương ứng.",
      highlights: [
        { value: "4 nhóm", label: "đã dựng sẵn để nhập nội dung" },
        { value: "Linh hoạt", label: "thêm hoạt động mới mà không cần đổi layout" },
        { value: "Nội bộ", label: "ưu tiên gắn kết đội và giữ không gian chỉn chu" },
      ],
      cadenceLabel: "Nhịp tổ chức",
      mediaLabel: "Hình ảnh & video",
      mediaCountLabel: "tư liệu",
      mediaPendingLabel: "Sắp cập nhật",
      mediaEmptyText: "Ảnh và video của hoạt động sẽ được cập nhật tại đây.",
      galleryTitle: "Khoảnh khắc từ đội ngũ Cà phê Đạm.",
      galleryDescription:
        "Ảnh và video được gom vào một thư viện riêng để trang vẫn gọn khi số lượng tư liệu tăng lên.",
      galleryFilterLabel: "Lọc thư viện theo nhóm hoạt động",
      galleryAllLabel: "Tất cả",
      galleryMoreLabel: "Xem thêm tư liệu",
      imageLabel: "Ảnh",
      videoLabel: "Video",
      videoPlayLabel: "Bấm để xem video",
      albumLabel: "Album hoạt động",
      albumOpenLabel: "Xem toàn bộ album",
      albumBackLabel: "Quay lại các album",
      lightboxCloseLabel: "Đóng ảnh",
      lightboxPreviousLabel: "Xem ảnh trước",
      lightboxNextLabel: "Xem ảnh tiếp theo",
      categories: [
        {
          tone: "sport",
          label: "Thể thao",
          title: "Các buổi vận động để giữ sức bền và tinh thần phối hợp.",
          description:
            "Nhóm thể thao phù hợp cho đá banh, chạy bộ, cầu lông hoặc các buổi vận động ngắn sau ca để xả nhịp và tăng sự kết nối giữa các ca.",
          cadence: "Theo tuần hoặc theo tháng",
          media: [],
          items: [
            "Có thể ghi lại môn chơi, địa điểm và thành viên tham gia.",
            "Phù hợp cho các hoạt động theo đội nhỏ hoặc giao lưu giữa chi nhánh.",
            "Dễ bổ sung thêm ảnh, kết quả hoặc lịch hẹn ở bước sau.",
          ],
        },
        {
          tone: "travel",
          label: "Du lịch",
          title: "Những chuyến đi ngắn để đổi không khí và tăng trải nghiệm chung.",
          description:
            "Nhóm này dùng cho picnic, đi biển, dã ngoại cuối tuần hoặc các chuyến đi kết hợp nghỉ ngơi sau giai đoạn vận hành dày.",
          cadence: "Theo đợt hoặc theo quý",
          media: [],
          items: [
            "Có thể thêm lịch trình, danh sách điểm đến và ghi chú chuẩn bị.",
            "Phù hợp cho hoạt động toàn đội hoặc từng cụm chi nhánh.",
            "Giữ lại như một kho nội dung văn hóa nội bộ về sau.",
          ],
        },
        {
          tone: "cleanup",
          label: "Dọn vệ sinh",
          title: "Các buổi tổng vệ sinh và chỉnh trang không gian làm việc.",
          description:
            "Ngoài vệ sinh hằng ngày theo ca, nhóm này phù hợp cho những buổi tổng dọn, sắp lại quầy kệ, kho vật tư và khu vực khách dễ nhìn thấy.",
          cadence: "Định kỳ theo tháng",
          media: [],
          items: [
            "Có thể thêm checklist theo từng khu vực để dễ theo dõi.",
            "Phù hợp cho việc chụp trước và sau để nhìn rõ thay đổi.",
            "Giúp nội dung hoạt động không chỉ mang tính vui chơi mà còn gắn với vận hành thực tế.",
          ],
        },
        {
          tone: "holiday",
          label: "Đón lễ",
          title: "Chuẩn bị các dịp lễ, trang trí nhỏ và hoạt động theo mùa.",
          description:
            "Nhóm này dùng cho Noel, Tết, Trung thu, khai trương, sinh nhật hoặc các dịp nội bộ cần trang trí, phân công và cập nhật hình ảnh.",
          cadence: "Theo mùa hoặc theo sự kiện",
          media: [],
          items: [
            "Có thể thêm danh sách việc cần làm và người phụ trách.",
            "Thuận tiện để lưu lại ý tưởng trang trí và các mốc triển khai.",
            "Sau này có thể mở rộng sang hoạt động thiện nguyện, workshop hoặc training nội bộ.",
          ],
        },
      ],
      noteTitle: "Cách thêm hoạt động mới",
      noteItems: [
        "Chỉ cần thêm một object mới vào mảng activities.categories là sẽ có thêm một block mới trên trang.",
        "Mỗi tư liệu trong mảng media cần có type, src, alt và description; phần mô tả ngắn sẽ luôn hiển thị dưới ảnh hoặc video.",
        "Video có thể thêm poster và mimeType; ảnh có thể thêm width và height để trang tải ổn định hơn.",
      ],
    },
    careers: {
      sectionKicker: "Tuyển dụng",
      title: "Quán hiện chỉ tuyển nhân viên Part\u2011time và Full\u2011time.",
      description:
        "Cà phê Đạm tuyển theo ca cố định trong khung hoạt động 6:00 - 17:00, phù hợp với môi trường takeaway cần đúng giờ, gọn nhịp và phối hợp rõ ràng.",
      spotlightLabel: "Ca làm & mức lương",
      spotlightValue: "21k/giờ",
      spotlightText:
        "Part-time sáng: 6:00 - 12:00, Part-time chiều: 12:00 - 17:00, Full-time: 6:00 - 17:00.",
      positions: [
        {
          title: "Nhân viên Part-time",
          type: "Part-time sáng / Part-time chiều",
          text: "Làm theo ca cố định theo buổi, hỗ trợ vận hành quầy theo đúng quy trình phục vụ của quán.",
          bullets: [
            "Part-time sáng: 6:00 - 12:00.",
            "Part-time chiều: 12:00 - 17:00.",
            "Lương: 21k/giờ.",
          ],
        },
        {
          title: "Nhân viên Full-time",
          type: "Full-time",
          text: "Làm xuyên khung giờ hoạt động của quán, phối hợp cùng đội để giữ nhịp phục vụ ổn định từ đầu đến cuối ca.",
          bullets: [
            "Ca Full-time: 6:00 - 17:00.",
            "Lương: 21k/giờ.",
            "Ưu tiên ứng viên đúng giờ và làm việc ổn định.",
          ],
        },
      ],
      hiringBranchesLabel: "Chi nhánh đang tuyển",
      hiringBranchesTitle: "Danh sách các chi nhánh đang tuyển dụng nhân sự",
      hiringBranchesDescription:
        "Tất cả chi nhánh dưới đây đang nhận hồ sơ cho 2 vị trí: Part-time và Full-time.",
      hiringContactLabel: "Thông tin liên hệ",
      hiringContactViaZalo: "Nhắn tin qua Zalo",
      hiringContactOr: "hoặc",
      hiringContactViaCall: "Gọi qua số điện thoại",
      hiringBranches: [
        {
          name: "Chi nhánh Minh Khai 1",
          area: "147A Nguyễn Thị Minh Khai, Phường Bến Thành",
          contact: {
            name: "chị Linh",
            instruction: "Nhắn tin qua Zalo hoặc gọi qua số điện thoại",
            phone: "0971001506",
          },
        },
        {
          name: "Chi nhánh Minh Khai 2",
          area: "123 Nguyễn Thị Minh Khai, Phường Bến Thành",
          contact: {
            name: "chị Linh",
            instruction: "Nhắn tin qua Zalo hoặc gọi qua số điện thoại",
            phone: "0971001506",
          },
        },
        {
          name: "Chi nhánh Nam Kỳ Khởi Nghĩa",
          area: "151C Nam Kỳ Khởi Nghĩa, Phường Xuân Hòa",
          contact: {
            name: "anh Đạm",
            instruction: "Nhắn tin qua Zalo hoặc gọi qua số điện thoại",
            phone: "0987383577",
          },
        },
        {
          name: "Chi nhánh Điện Biên Phủ",
          area: "435 Điện Biên Phủ, Phường Bàn Cờ",
          contact: {
            name: "chị Linh",
            instruction: "Nhắn tin qua Zalo hoặc gọi qua số điện thoại",
            phone: "0971001506",
          },
        },
        {
          name: "Chi nhánh Phạm Đình Hổ",
          area: "49 Phạm Đình Hổ, Phường Bình Tây",
          contact: {
            name: "chị Linh",
            instruction: "Nhắn tin qua Zalo hoặc gọi qua số điện thoại",
            phone: "0971001506",
          },
        },
        {
          name: "Chi nhánh Tùng Thiện Vương",
          area: "415 Tùng Thiện Vương, Phường Phú Định",
          contact: {
            name: "chị Linh",
            instruction: "Nhắn tin qua Zalo hoặc gọi qua số điện thoại",
            phone: "0971001506",
          },
        },
      ],
      noteTitle: "Thông tin ứng tuyển",
      noteItems: [
        "Quán hiện chỉ tuyển 2 nhóm: Part-time và Full-time.",
        "Vui lòng ghi rõ ca mong muốn: Part-time sáng, Part-time chiều hoặc Full-time.",
        "Mức lương áp dụng chung: 21k/giờ.",
      ],
      contactAction: "Liên hệ tuyển dụng",
      processAction: "Xem quy trình làm việc",
    },
    contact: {
      sectionKicker: "Liên hệ",
      title: "Gửi lời nhắn cho Cà phê Đạm",
      description:
        "Điền form dưới đây nếu bạn cần hỏi về cửa hàng, góp ý trải nghiệm, hợp tác hoặc cần quán liên hệ lại để hỗ trợ nhanh hơn.",
      formKicker: "Form liên hệ",
      formTitle: "Để lại thông tin cơ bản",
      formDescription:
        "Càng ghi rõ nội dung và chi nhánh liên quan, quán càng dễ kiểm tra và phản hồi đúng việc hơn.",
      quickFacts: [
        { label: "Phù hợp cho", value: "Hỏi cửa hàng • Góp ý • Hợp tác" },
        { label: "Khung giờ quán", value: "6:00 - 17:00 mỗi ngày" },
        { label: "Ưu tiên", value: "Lời nhắn rõ nội dung sẽ dễ xử lý hơn" },
      ],
      supportItems: [
        {
          title: "Hỏi đúng nhóm nội dung",
          text: "Bạn có thể dùng form này cho câu hỏi về cửa hàng, góp ý trải nghiệm mua mang về, hợp tác hoặc nhu cầu cần quán phản hồi lại.",
        },
        {
          title: "Ghi rõ chi nhánh nếu có",
          text: "Nếu nội dung liên quan tới một cửa hàng cụ thể, hãy ghi tên chi nhánh hoặc trục đường để quán kiểm tra nhanh hơn.",
        },
        {
          title: "Để lại số dễ liên hệ lại",
          text: "Số điện thoại vẫn là cách nhanh nhất để quán xác nhận thêm thông tin khi cần.",
        },
      ],
      nameLabel: "Họ và tên",
      namePlaceholder: "Ví dụ: Nguyễn Văn A",
      phoneLabel: "Số điện thoại",
      phonePlaceholder: "Ví dụ: 09xxxxxxxx",
      emailLabel: "Email (không bắt buộc)",
      emailPlaceholder: "Nếu bạn muốn nhận phản hồi qua email",
      topicLabel: "Nhóm nội dung",
      topicPlaceholder: "Chọn nội dung muốn liên hệ",
      topicOptions: [
        { value: "store", label: "Hỏi về cửa hàng" },
        { value: "feedback", label: "Góp ý trải nghiệm" },
        { value: "partner", label: "Hợp tác / làm việc" },
        { value: "recruitment", label: "Tuyển dụng" },
        { value: "other", label: "Khác" },
      ],
      otherTopicLabel: "Nội dung khác cần hỗ trợ",
      otherTopicPlaceholder: "Nhập ngắn gọn điều khách hàng cần quán hỗ trợ",
      branchLabel: "Chi nhánh liên quan (không bắt buộc)",
      branchPlaceholder: "Chọn chi nhánh liên quan",
      messageLabel: "Lời nhắn",
      messagePlaceholder: "Mô tả ngắn gọn điều bạn cần quán hỗ trợ…",
      submitLabel: "Gửi thông tin",
      submittingLabel: "Đang gửi…",
      resetLabel: "Làm lại",
      successMessage:
        "Cà phê Đạm đã nhận được thông tin của bạn. Nếu cần thêm, quán sẽ liên hệ lại với bạn sớm.",
      submitErrorMessage:
        "Không gửi được biểu mẫu tới Google Sheets. Vui lòng thử lại sau hoặc kiểm tra lại cấu hình webhook.",
      submitConfigError:
        "Form chưa được nối với Google Sheets. Hãy cấu hình VITE_CONTACT_WEBHOOK_URL trước khi dùng thật.",
      noticeTitle: "Lưu ý",
      noticeText:
        "Form này đang gửi trực tiếp sang Google Sheets thông qua Apps Script web app khi biến môi trường webhook đã được cấu hình.",
      validationName: "Vui lòng nhập họ và tên.",
      validationPhone: "Vui lòng nhập số điện thoại.",
      validationPhoneDigits: "Số điện thoại chỉ được nhập bằng số.",
      validationPhoneStart: "Số điện thoại phải bắt đầu bằng số 0.",
      validationPhoneLength: "Số điện thoại phải có đủ 10 hoặc 11 số.",
      validationPhoneFormat:
        "Số điện thoại chưa đúng định dạng nhà mạng tại Việt Nam. Vui lòng kiểm tra lại.",
      validationEmail: "Email chưa đúng định dạng. Vui lòng nhập theo dạng ten@domain.com.",
      validationTopic: "Vui lòng chọn nhóm nội dung.",
      validationOtherTopic: "Vui lòng nhập nội dung cần hỗ trợ khi chọn mục Khác.",
      validationMessage: "Vui lòng nhập lời nhắn cần liên hệ.",
      validationSpam: "Không thể gửi biểu mẫu lúc này. Vui lòng chờ vài giây rồi thử lại.",
    },
    footer: {
      text: "Cà phê Đạm phục vụ mang đi mỗi ngày với nhịp ra món nhanh, hương vị ổn định và đóng gói chắc tay để bạn luôn nhận ly đúng chuẩn.",
      hoursLabel: "Giờ mở cửa",
      hoursValue: "6:00 - 17:00",
      ribbonItems: [
        "Pha nhanh 2-7 phút",
        "Mở cửa 6:00 - 17:00",
        "Menu đầy đủ size M/L",
        "Đóng nắp chắc tay",
        "Giữ vị ổn định mỗi ly",
        "Tối ưu cho khách mang đi",
        "Gọi tại quầy lấy liền",
        "Ưu tiên tốc độ giờ cao điểm",
        "Có mặt trên Google Maps",
        "6 chi nhánh tại TP.HCM",
        "Hỗ trợ đơn nhiều ly",
        "Phù hợp nhịp đi làm",
        "Thực đơn cập nhật hằng ngày",
        "Giao lân cận theo chi nhánh",
      ],
      sections: [
        {
          title: "Về Cà phê Đạm",
          links: [
            { label: "Câu chuyện thương hiệu", route: "intro" },
            { label: "Quy trình phục vụ", route: "intro", sectionId: "intro-process" },
            { label: "Khách hàng chia sẻ", route: "intro", sectionId: "intro-reviews" },
          ],
        },
        {
          title: "Hoạt động & đội ngũ",
          links: [
            { label: "Hoạt động nội bộ", route: "activities" },
            { label: "Ứng tuyển tại quán", route: "careers" },
            { label: "Tìm cửa hàng gần bạn", route: "store" },
          ],
        },
        {
          title: "Thực đơn & hỗ trợ",
          links: [
            { label: "Xem toàn bộ menu", route: "menu" },
            { label: "Nhóm đồ uống khác", route: "menu" },
            { label: "Gửi lời nhắn cho quán", route: "contact" },
          ],
        },
      ],
      socialTitle: "Theo dõi chúng tôi",
      socials: [
        { label: "Facebook", iconSrc: FACEBOOK_ICON_SRC, href: "https://www.facebook.com/DAMcoffee/" },
      ],
      rights: "Bảo lưu mọi quyền.",
    },
  },
  en: {
    meta: {
      title: "Dam Coffee | Takeaway Coffee",
      description:
        "Dam Coffee is a takeaway coffee shop in Ho Chi Minh City focused on fast preparation, consistent taste, and a clean to-go experience.",
      keywords:
        "dam coffee, takeaway coffee, coffee shop ho chi minh city, to-go coffee, nearby delivery",
      siteName: "Dam Coffee",
      themeColor: "#5f3723",
    },
    ui: {
      skipNavigation: "Skip navigation",
      mainNavigation: "Main navigation",
      footerNavigation: "Footer navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      languageSwitch: "Choose language",
      vietnamese: "Vietnamese",
      english: "English",
    },
    brand: {
      name: "Dam Coffee",
      subtitle: "Takeaway Coffee",
      wordmark: {
        script: "Coffee",
        display: "Dam",
      },
      logoAlt: "Dam Coffee logo",
    },
    header: {
      availabilityLabel: "Open daily",
      availabilityHours: "6:00 - 17:00",
      statusOpen: "Open now",
      statusClosed: "Closed now",
    },
    supportKnowledge: {
      paymentPolicy:
        "The shop is temporarily unable to accept bank transfers. Please pay in cash.",
      cornMilkPackaging: "Corn milk is sold by the bottle.",
      icedTeaPurchasePolicy:
        "Iced tea is only available as an add-on when the customer buys any cup of another drink or a bottle of corn milk. The shop does not sell iced tea on its own.",
      icedTeaContainerPolicy:
        "The shop charges 1k for the disposable cup, not for the iced tea itself. Customers who bring their own container for iced tea are not charged the 1k cup fee.",
      cornMilkCupPolicy:
        "Customers buying a bottle of corn milk may ask the shop for an extra cup to use with it. There is no additional charge for that cup.",
      deliveryOrderGuide: [
        "Provide the recipient's name.",
        "State the quantity, drink name, and size for every item.",
        "Iced coffee, milk coffee, and cacao can be bitter, slightly bitter, sweet, or slightly sweet. Tea, orange, and passion-fruit drinks can be sour, slightly sour, sweet, or slightly sweet. No flavor note is needed for the default balanced taste.",
        "For larger orders, include the total cup count so the shop can cross-check the order and avoid mistakes.",
      ],
      deliveryOrderExample:
        "Example: 1 large orange drink slightly sweet, 3 small milk coffees bitter, 1 small cacao sweet, and 1 large kumquat Lipton tea sour. Total: 6 cups.",
    },
    navLabels: {
      intro: "About",
      process: "Process",
      menu: "Menu",
      reviews: "Reviews",
      activities: "Activities",
      careers: "Careers",
      store: "Stores",
      contact: "Contact",
    },
    intro: {
      eyebrow: "Fast • Consistent • To-go",
      title: "Dam Coffee is built for a sharper takeaway experience.",
      description:
        "We operate with a takeaway-first model to reduce waiting time, keep drink quality consistent, and help customers pick up fast throughout the day.",
      primaryAction: "View menu",
      secondaryAction: "Find a branch",
      trustList: [
        "Recipes are kept consistent so repeat customers get the same taste profile each time.",
        "Every cup is sealed carefully for a more reliable on-the-go experience.",
        "The service flow is intentionally compact for busy morning, lunch, and end-of-day traffic.",
      ],
      badge: "Takeaway Coffee",
      openHours: "Open daily 6:00 - 17:00",
      imageAlt: "Takeaway drinks at Dam Coffee",
      serviceModelLabel: "Service model",
      serviceModelTitle: "Order at the counter, pick up fast, and move on.",
      miniStatValue: "100%",
      miniStatLabel: "focused on takeaway",
    },
    stats: [
      { value: "2-7 mins", label: "average prep time per order" },
      { value: "6 branches", label: "updated with real addresses" },
      { value: "6:00-17:00", label: "serving continuously every day" },
    ],
    about: {
      sectionKicker: "About",
      title: "No dine-in distractions, only a cleaner and faster pickup flow.",
      description:
        "The full operating setup is designed around quick ordering, stable preparation, and accurate handoff without diluting the main takeaway experience.",
      pillars: [
        {
          title: "Consistent flavor by design",
          text: "Recipes are kept steady so repeat customers still get the same body, sweetness, and finish they expect.",
          metric: "Built around consistency",
        },
        {
          title: "Clear service rhythm",
          text: "Ordering, preparation, and handoff are separated cleanly to reduce bottlenecks at peak hours.",
          metric: "Faster under pressure",
        },
        {
          title: "Secure packaging",
          text: "Every cup is checked before handoff so customers can carry drinks out with more confidence.",
          metric: "Made for movement",
        },
      ],
      panelKicker: "Operational commitment",
      panelTitle: "A strong takeaway cup needs both speed and trust.",
      panelText:
        "Dam Coffee keeps the service rhythm short and disciplined so customers do not have to trade quality for speed.",
      experiencePoints: [
        {
          title: "Readable counter menu",
          text: "Items, pricing, and quick suggestions are presented clearly so customers can decide faster.",
        },
        {
          title: "Linear order flow",
          text: "Staff confirms drink choice and customization before preparation starts to reduce corrections later.",
        },
        {
          title: "Reliable handoff",
          text: "Every drink is checked before delivery, especially multi-cup orders and takeaway-heavy periods.",
        },
      ],
    },
    service: {
      sectionKicker: "Before you visit",
      title: "A few simple habits make the takeaway experience much smoother.",
      description:
        "Because the shop is optimized for service speed, arriving with a clear drink choice helps the line move faster for everyone.",
      items: [
        {
          eyebrow: "Takeaway only",
          title: "No dine-in seating",
          text: "The shop is organized around quick pickup, so the whole experience is tuned for customers who order and move.",
        },
        {
          eyebrow: "Order clearly",
          title: "Confirm customizations early",
          text: "Sugar, ice, and other notes should be confirmed at the counter so the prep flow stays clean and accurate.",
        },
        {
          eyebrow: "Peak-hour ready",
          title: "Multi-cup orders still stay controlled",
          text: "For larger orders, staff rechecks the list before preparation to reduce mistakes during handoff.",
        },
      ],
    },
    faq: {
      sectionKicker: "Frequently asked questions",
      title: "What customers usually ask before stopping by for takeaway.",
      description:
        "If you need branch, map, or ordering information, this section covers the fastest answers.",
      items: [
        {
          question: "Do you have dine-in seating?",
          answer:
            "No. Dam Coffee is fully focused on takeaway so the service flow can stay faster and cleaner.",
        },
        {
          question: "Can I adjust sweetness and ice level?",
          answer:
            "Yes. Just tell the staff clearly when placing the order so it can be confirmed before preparation.",
        },
        {
          question: "Does peak hour slow down service a lot?",
          answer:
            "Wait times still depend on order volume, but the workflow is designed to keep service time reasonable.",
        },
        {
          question: "Is nearby delivery supported?",
          answer:
            "That depends on the branch and the time slot. Contact the nearest branch directly for the most accurate answer.",
        },
      ],
    },
    features: {
      sectionKicker: "Highlights",
      title: "Three things that define the Dam Coffee takeaway experience.",
      description:
        "The shop does not try to do everything at once. It focuses on doing the core takeaway experience well.",
      items: [
        {
          title: "Built around takeaway only",
          text: "The whole setup is designed for quick order intake, fast pickup, and a more convenient carry-out flow.",
        },
        {
          title: "Speed without losing control",
          text: "Recipes stay disciplined so drinks can move fast while still tasting familiar and stable.",
        },
        {
          title: "A branch system that is easy to navigate",
          text: "Customers can view real branch addresses, sync them with Google Maps, and pick a more convenient location directly on the site.",
        },
      ],
    },
    process: {
      sectionKicker: "Service process",
      title: "The in-store workflow from order intake to handoff.",
      description:
        "Order staff, POS operator, ice prep, and barista roles move in a fixed sequence to keep service fast and reduce order errors.",
      items: [
        {
          title: "Order staff takes orders at the customer spot",
          text: "As a takeaway model, the order staff approaches customers at their parked spot or standing position to take orders and record all customizations.",
        },
        {
          title: "Order staff confirms and informs POS operator",
          text: "After confirming details, the order staff finalizes the order and informs the POS operator to enter it into Ocha.",
        },
        {
          title: "POS operator enters Ocha and notifies barista",
          text: "The POS operator enters complete order details in Ocha and relays the order to the barista.",
        },
        {
          title: "Ice prep passes ice to barista",
          text: "The ice prep staff portions the requested ice and hands it over to the barista.",
        },
        {
          title: "Barista completes the drink",
          text: "The barista prepares the drink by recipe and places the finished cup on the counter for final packing.",
        },
        {
          title: "POS operator seals and bags the drink",
          text: "After preparation, the POS operator closes the lid and puts the drink into a T-branded takeaway bag.",
        },
        {
          title: "Order staff delivers and collects payment",
          text: "The order staff hands the drink to the customer and handles payment; in some cases payment is collected first to save time.",
        },
      ],
      noteTitle: "Shift coordination notes",
      noteItems: [
        "The order step should include all customizations before passing the order to POS.",
        "POS and barista should do a quick reconfirmation during peak periods.",
        "Pre-collection of payment can be used for selected orders to reduce handoff time.",
      ],
    },
    menu: {
      sectionKicker: "Featured menu",
      title: "Counter menu at Dam Coffee.",
      description:
        "Prices are updated from the current menu board. Items with two sizes show M/L, while one-size items show one price.",
      legendaryGreeting: {
        lead: "Today there is",
        highlight: "corn milk",
        signature: "made by Mama Bear!",
      },
      visualSlotLabel: "Drink visual",
      visualSlotHint: "",
      searchLabel: "Find drinks faster",
      searchPlaceholder: "Search by drink name, description, or tag…",
      filterLabel: "Browse by drink category",
      allTagLabel: "All",
      tagOrder: ["Coffee", "Tea", "Orange", "Others"],
      clearFiltersLabel: "Clear filters",
      resultsPrefix: "Showing",
      resultsSuffix: "items",
      emptyTitle: "No matching drinks found",
      emptyDescription: "Try another keyword or reset the category filter to see the full menu.",
      items: [
        {
          name: "Iced Black Coffee",
          tag: "Coffee",
          desc: "Traditional iced black coffee with a bold, clean finish.",
          price: "M 15k • L 19k",
          note: "Classic bold profile",
          image: null,
          imageAlt: "Iced Black Coffee",
        },
        {
          name: "Iced Milk Coffee",
          tag: "Coffee",
          desc: "A bold coffee profile balanced with condensed milk.",
          price: "M 17k • L 21k",
          note: "Balanced and easy daily choice",
          image: "/images/menu/ca_phe_sua.jpg",
          imageAlt: "Iced Milk Coffee",
        },
        {
          name: "Fresh Milk Coffee",
          tag: "Coffee",
          desc: "Coffee with fresh milk for a smoother and lighter finish.",
          price: "M 18k • L 22k",
          note: "Soft profile",
          image: "/images/menu/ca_phe_sua_tuoi.jpg",
          imageAlt: "Fresh Milk Coffee",
        },
        {
          name: "Milk with Coffee",
          tag: "Coffee",
          desc: "Milk-forward coffee with a gentle aroma and smooth body.",
          price: "M 19k • L 23k",
          note: "Creamier option",
          image: "/images/menu/sua_tuoi_ca_phe.jpg",
          imageAlt: "Milk with Coffee",
        },
        {
          name: "Bac Xiu",
          tag: "Coffee",
          desc: "Milk-forward coffee with a softer and lighter taste.",
          price: "M 18k • L 22k",
          note: "Gentle coffee profile",
          image: null,
          imageAlt: "Bac Xiu",
        },
        {
          name: "Baileys Coffee",
          tag: "Coffee",
          desc: "Coffee with a warm aromatic twist and richer flavor layers.",
          price: "M 29k • L 34k",
          note: "Special coffee line",
          image: "/images/menu/ca_phe_baileys.jpg",
          imageAlt: "Baileys Coffee",
        },
        {
          name: "Midori Coffee",
          tag: "Coffee",
          desc: "A distinctive Midori-inspired profile on top of bold coffee.",
          price: "M 29k • L 34k",
          note: "Unique flavor",
          image: "/images/menu/ca_phe_midori.jpg",
          imageAlt: "Midori Coffee",
        },
        {
          name: "Tiramisu Coffee",
          tag: "Coffee",
          desc: "Coffee with a soft creamy note reminiscent of tiramisu.",
          price: "M 26k • L 30k",
          note: "Creamy and mellow",
          image: "/images/menu/ca_phe_tiramisu.jpg",
          imageAlt: "Tiramisu Coffee",
        },
        {
          name: "Kumquat with Preserved Plum",
          tag: "Others",
          desc: "A bright citrus drink with a mild salty-sweet plum finish.",
          price: "M 18k • L 22k",
          note: "Refreshing",
          image: "/images/menu/tac_xi_muoi.jpg",
          imageAlt: "Kumquat with Preserved Plum",
        },
        {
          name: "Passion Fruit",
          tag: "Others",
          desc: "Fresh passion fruit flavor with a balanced sweet-sour profile.",
          price: "M 18k • L 22k",
          note: "Fruit-forward",
          image: "/images/menu/chanh_day.jpg",
          imageAlt: "Passion Fruit",
        },
        {
          name: "Coffee Cacao",
          tag: "Others",
          desc: "Deep cacao taste layered with milk and a light coffee note.",
          price: "M 24k • L 29k",
          note: "Rich and smooth",
          image: "/images/menu/cacao.jpg",
          imageAlt: "Coffee Cacao",
        },
        {
          name: "Corn Milk",
          tag: "Others",
          desc: "Corn milk with a clear corn aroma, light sweetness, and an easy-drinking taste.",
          price: "15k",
          note: "Lightly sweet corn aroma",
          image: null,
          imageAlt: "Corn Milk",
        },
        {
          name: "Yakult",
          tag: "Others",
          desc: "A light sweet-sour drink with a refreshing finish.",
          price: "M 18k • L 22k",
          note: "Refreshing and light",
          image: null,
          imageAlt: "Yakult",
        },
        {
          name: "Iced Tea",
          tag: "Others",
          desc: "Traditional iced tea served as an add-on drink.",
          price: "1k",
          note: "Available as add-on",
          image: null,
          imageAlt: "Iced Tea",
        },
        {
          name: "Coffee Pack 250g",
          tag: "Others",
          desc: "Packaged coffee 250g, convenient for home brewing.",
          price: "70k",
          note: "Packaged product",
          image: null,
          imageAlt: "Coffee Pack 250g",
        },
        {
          name: "Coffee Pack 500g",
          tag: "Others",
          desc: "Packaged coffee 500g for regular daily use.",
          price: "137k",
          note: "Packaged product",
          image: null,
          imageAlt: "Coffee Pack 500g",
        },
        {
          name: "Lipton Kumquat",
          tag: "Tea",
          desc: "Light Lipton tea profile with fresh kumquat notes.",
          price: "M 15k • L 19k",
          note: "Light and easy",
          image: "/images/menu/lipton_tac.jpg",
          imageAlt: "Lipton Kumquat",
        },
        {
          name: "Lipton Milk (Kumquat)",
          tag: "Tea",
          desc: "Lipton tea with milk for a rounder and gentler taste.",
          price: "M 18k • L 22k",
          note: "Tea-milk blend",
          image: "/images/menu/lipton_sua.jpg",
          imageAlt: "Lipton Milk",
        },
        {
          name: "Lipton Preserved Plum",
          tag: "Tea",
          desc: "Tea with a sweet-sour edge and preserved plum depth.",
          price: "M 18k • L 22k",
          note: "Sweet-sour profile",
          image: "/images/menu/lipton_xi_muoi.jpg",
          imageAlt: "Lipton Preserved Plum",
        },
        {
          name: "Lipton Honey (Kumquat)",
          tag: "Tea",
          desc: "Kumquat Lipton tea softened with honey.",
          price: "M 21k • L 25k",
          note: "Honey-balanced",
          image: "/images/menu/tac_tuoi.jpg",
          imageAlt: "Lipton Honey Kumquat",
        },
        {
          name: "Lipton Midori",
          tag: "Tea",
          desc: "Lipton tea with a bold Midori-inspired character.",
          price: "M 28k • L 32k",
          note: "Signature variation",
          image: "/images/menu/lipton_midori.jpg",
          imageAlt: "Lipton Midori",
        },
        {
          name: "Fresh Orange Juice",
          tag: "Orange",
          desc: "Freshly squeezed orange with natural sweet-sour balance.",
          price: "M 18k • L 22k",
          note: "Classic fruit drink",
          image: "/images/menu/cam_vat.jpg",
          imageAlt: "Fresh Orange Juice",
        },
        {
          name: "Orange Milk",
          tag: "Orange",
          desc: "Orange flavor blended with milk for a smoother mouthfeel.",
          price: "M 21k • L 25k",
          note: "Creamy citrus",
          image: "/images/menu/cam_sua.jpg",
          imageAlt: "Orange Milk",
        },
        {
          name: "Orange with Honey",
          tag: "Orange",
          desc: "Fresh orange softened with honey for a smoother finish.",
          price: "M 21k • L 25k",
          note: "Honey-balanced",
          image: null,
          imageAlt: "Orange with Honey",
        },
        {
          name: "Orange with Preserved Plum",
          tag: "Orange",
          desc: "Orange sweetness with preserved plum accents.",
          price: "M 21k • L 25k",
          note: "Bright and punchy",
          image: "/images/menu/cam_xi_muoi.jpg",
          imageAlt: "Orange with Preserved Plum",
        },
        {
          name: "Orange Midori",
          tag: "Orange",
          desc: "Fresh orange profile with a bold Midori finish.",
          price: "M 29k • L 34k",
          note: "Special orange line",
          image: "/images/menu/cam_midori.jpg",
          imageAlt: "Orange Midori",
        },
      ],
      optionTitle: "Quick order notes",
      options: [
        "Items with two sizes show M/L clearly; one-size items show one price.",
        "Sweetness and ice can be adjusted when ordering.",
        "Iced tea is available, with a 1k cup charge.",
      ],
      deliveryNotice: {
        kicker: "Nearby delivery support",
        title: "We support nearby-area drink delivery around each branch.",
        description:
          "Please contact the branch nearest to you for specific consultation on delivery coverage and order timing.",
        contactHint: "You can also place your order through Shopee Food.",
        contactAction: "Find nearest branch",
        shopeeFoodAction: "Order on Shopee Food",
        shopeeFoodHref: "https://shopeefood.vn/ho-chi-minh/dam-cafe-tra",
      },
    },
    reviews: {
      sectionKicker: "Customer feedback",
      title: "Feedback now reflects a wider range of takeaway customer types.",
      description:
        "Reviews include morning commuters, office group orders, drivers on tight schedules, and customers who need specific drink customizations.",
      items: [
        {
          author: "Ms. Lan, District 3",
          role: "Morning commuter",
          text: "Before work, staff come directly to my parked spot to take the order, so pickup feels very quick and practical.",
        },
        {
          author: "Mr. Huy, District 10",
          role: "Office group-order customer",
          text: "When I place 6-8 cups for the team, the handoff sequence stays organized and we usually get the full set without confusion.",
        },
        {
          author: "Ms. Thao, District 1",
          role: "Student customer",
          text: "I usually grab an M size between classes. The taste stays stable and the wait time is short enough to fit my schedule.",
        },
        {
          author: "Mr. Nam, Tan Binh",
          role: "Ride-hailing driver",
          text: "I work on tight timing, so speed matters a lot. The workflow here is clear and helps me get back on route quickly.",
        },
        {
          author: "Ms. Mai, Binh Thanh",
          role: "Customer with drink customizations",
          text: "I frequently request less sugar and less ice. They reconfirm details early, so the final cup usually matches exactly what I asked for.",
        },
        {
          author: "Mr. Khoa, Phu Nhuan",
          role: "Family takeaway customer",
          text: "Even with multiple cups for home, lids stay secure and packing is tidy enough to carry further without much concern.",
        },
      ],
      noteTitle: "Frequent feedback themes",
      noteItems: [
        "Order intake at the customer spot improves takeaway convenience.",
        "Multi-cup handoff remains organized during busy windows.",
        "Customization details are typically confirmed before prep.",
        "Secure sealing and packing support longer carry-out trips.",
      ],
    },
    activities: {
      sectionKicker: "Activities",
      title: "Internal activities that keep the team connected beyond store hours.",
      description:
        "Outside the counter workflow, the team still needs shared activities to stay active, strengthen coordination, maintain the space, and prepare for special occasions.",
      overviewLabel: "Built to expand",
      overviewTitle: "This page is structured as editable content groups so new activities can be added at any time.",
      overviewText:
        "The first setup includes four groups: sports, travel, cleanup, and holiday preparation. When you need more, just add another group to the list below and the page can grow with it.",
      highlights: [
        { value: "4 groups", label: "ready to start entering content" },
        { value: "Flexible", label: "new activities can be added without redesigning layout" },
        { value: "Internal", label: "focused on team culture and a cleaner work environment" },
      ],
      cadenceLabel: "Suggested rhythm",
      mediaLabel: "Photos & videos",
      mediaCountLabel: "items",
      mediaPendingLabel: "Coming soon",
      mediaEmptyText: "Photos and videos from this activity will appear here.",
      galleryTitle: "Moments from the Cà phê Đạm team.",
      galleryDescription:
        "Photos and videos live in a dedicated library so the page stays compact as the collection grows.",
      galleryFilterLabel: "Filter the library by activity group",
      galleryAllLabel: "All",
      galleryMoreLabel: "Load more",
      imageLabel: "Photo",
      videoLabel: "Video",
      videoPlayLabel: "Play video",
      albumLabel: "Activity album",
      albumOpenLabel: "View full album",
      albumBackLabel: "Back to albums",
      lightboxCloseLabel: "Close image",
      lightboxPreviousLabel: "View previous image",
      lightboxNextLabel: "View next image",
      categories: [
        {
          tone: "sport",
          label: "Sports",
          title: "Active sessions that support stamina and team coordination.",
          description:
            "This group works for football, running, badminton, or shorter post-shift activities that help the team release pressure and build a stronger rhythm together.",
          cadence: "Weekly or monthly",
          media: [],
          items: [
            "You can record the activity type, location, and participating members.",
            "Useful for small-team matchups or branch-to-branch gatherings.",
            "Easy to expand later with photos, results, or meetup schedules.",
          ],
        },
        {
          tone: "travel",
          label: "Travel",
          title: "Short trips that refresh the team and create shared memories.",
          description:
            "This group fits picnic days, beach outings, weekend trips, or light getaways after an intense operating period.",
          cadence: "By campaign or by quarter",
          media: [],
          items: [
            "You can add itineraries, destinations, and prep notes.",
            "Suitable for full-team outings or smaller branch clusters.",
            "Works well as a long-term archive of internal culture moments.",
          ],
        },
        {
          tone: "cleanup",
          label: "Cleanup",
          title: "Scheduled deep-clean sessions and workspace refreshes.",
          description:
            "Beyond daily shift cleaning, this group is useful for full cleanup days, reorganizing the counter, storage areas, and the parts of the store customers notice most.",
          cadence: "Monthly",
          media: [],
          items: [
            "You can add checklists by zone for easier follow-up.",
            "Helpful for before-and-after documentation.",
            "Keeps the activities page grounded in real operational improvement, not only social events.",
          ],
        },
        {
          tone: "holiday",
          label: "Holiday prep",
          title: "Seasonal decoration, celebration planning, and special-event prep.",
          description:
            "This group covers Christmas, Lunar New Year, Mid-Autumn, store openings, birthdays, or any internal occasion that needs decoration, assignments, and visual updates.",
          cadence: "Seasonal or event-based",
          media: [],
          items: [
            "You can add task lists and owners for each event.",
            "Useful for saving decoration ideas and rollout checkpoints.",
            "Later this can expand into volunteering, workshops, or internal training content.",
          ],
        },
      ],
      noteTitle: "How to add more activities",
      noteItems: [
        "Add a new object to activities.categories and the page will render another content block automatically.",
        "Each media item needs type, src, alt, and description; its short description always appears below the photo or video.",
        "Videos can include poster and mimeType; images can include width and height for stable loading.",
      ],
    },
    careers: {
      sectionKicker: "Careers",
      title: "We are currently hiring Part\u2011time and Full\u2011time staff only.",
      description:
        "Dam Coffee recruits fixed shifts within our 6:00 - 17:00 operating window for a takeaway workflow that values punctuality and clear coordination.",
      spotlightLabel: "Shifts & pay rate",
      spotlightValue: "21,000 VND/hour",
      spotlightText:
        "Part-time morning: 6:00 - 12:00, Part-time afternoon: 12:00 - 17:00, Full-time: 6:00 - 17:00.",
      positions: [
        {
          title: "Part-time staff",
          type: "Part-time morning / Part-time afternoon",
          text: "Work in a fixed half-day shift and support daily store operations with a clear takeaway-focused workflow.",
          bullets: [
            "Part-time morning: 6:00 - 12:00.",
            "Part-time afternoon: 12:00 - 17:00.",
            "Pay rate: 21,000 VND/hour.",
          ],
        },
        {
          title: "Full-time staff",
          type: "Full-time",
          text: "Work through the full operating window and coordinate with the team to maintain a stable service pace from opening to closing.",
          bullets: [
            "Full-time shift: 6:00 - 17:00.",
            "Pay rate: 21,000 VND/hour.",
            "Punctual and consistent attendance are prioritized.",
          ],
        },
      ],
      hiringBranchesLabel: "Hiring branches",
      hiringBranchesTitle: "Branches currently recruiting staff",
      hiringBranchesDescription:
        "All branches below are currently accepting applications for Part-time and Full-time roles.",
      hiringContactLabel: "Recruitment contact",
      hiringContactViaZalo: "Message on Zalo",
      hiringContactOr: "or",
      hiringContactViaCall: "Call this phone number",
      hiringBranches: [
        {
          name: "Minh Khai 1 Branch",
          area: "147A Nguyen Thi Minh Khai, Ben Thanh Ward",
          contact: {
            name: "Ms. Linh",
            instruction: "Message on Zalo or call this phone number",
            phone: "0971001506",
          },
        },
        {
          name: "Minh Khai 2 Branch",
          area: "123 Nguyen Thi Minh Khai, Ben Thanh Ward",
          contact: {
            name: "Ms. Linh",
            instruction: "Message on Zalo or call this phone number",
            phone: "0971001506",
          },
        },
        {
          name: "Nam Ky Khoi Nghia Branch",
          area: "151C Nam Ky Khoi Nghia, Xuan Hoa Ward",
          contact: {
            name: "Mr. Dam",
            instruction: "Message on Zalo or call this phone number",
            phone: "0987383577",
          },
        },
        {
          name: "Dien Bien Phu Branch",
          area: "435 Dien Bien Phu, Ban Co Ward",
          contact: {
            name: "Ms. Linh",
            instruction: "Message on Zalo or call this phone number",
            phone: "0971001506",
          },
        },
        {
          name: "Pham Dinh Ho Branch",
          area: "49 Pham Dinh Ho, Binh Tay Ward",
          contact: {
            name: "Ms. Linh",
            instruction: "Message on Zalo or call this phone number",
            phone: "0971001506",
          },
        },
        {
          name: "Tung Thien Vuong Branch",
          area: "415 Tung Thien Vuong, Phu Dinh Ward",
          contact: {
            name: "Ms. Linh",
            instruction: "Message on Zalo or call this phone number",
            phone: "0971001506",
          },
        },
      ],
      noteTitle: "Application details",
      noteItems: [
        "We are currently hiring only Part-time and Full-time positions.",
        "Please state your preferred shift: Part-time morning, Part-time afternoon, or Full-time.",
        "Standard pay rate: 21,000 VND/hour.",
      ],
      contactAction: "Contact for recruitment",
      processAction: "See the workflow",
    },
    contact: {
      sectionKicker: "Contact",
      title: "Send a message to Dam Coffee",
      description:
        "Use the form below if you need help about stores, want to share feedback, discuss a partnership, or ask the team to contact you back.",
      formKicker: "Contact form",
      formTitle: "Leave your basic details",
      formDescription:
        "The clearer your message and the related branch, the easier it is for the team to review the right issue quickly.",
      quickFacts: [
        { label: "Best for", value: "Store questions • Feedback • Partnerships" },
        { label: "Store hours", value: "6:00 - 17:00 daily" },
        { label: "Priority", value: "Clear messages are easier to process fast" },
      ],
      supportItems: [
        {
          title: "Choose the right topic",
          text: "This form works for store questions, takeaway experience feedback, collaboration discussions, or any case where you want the team to follow up.",
        },
        {
          title: "Mention the branch when relevant",
          text: "If your message relates to a specific store, include the branch name or street so the team can check faster.",
        },
        {
          title: "Leave a reachable phone number",
          text: "A phone number is still the fastest way for the store team to confirm extra details when needed.",
        },
      ],
      nameLabel: "Full name",
      namePlaceholder: "Example: Nguyen Van A",
      phoneLabel: "Phone number",
      phonePlaceholder: "Example: 09xxxxxxxx",
      emailLabel: "Email (optional)",
      emailPlaceholder: "Optional if you want an email reply",
      topicLabel: "Topic",
      topicPlaceholder: "Choose what you want to contact us about",
      topicOptions: [
        { value: "store", label: "Store question" },
        { value: "feedback", label: "Customer feedback" },
        { value: "partner", label: "Partnership / business" },
        { value: "recruitment", label: "Recruitment" },
        { value: "other", label: "Other" },
      ],
      otherTopicLabel: "Other topic details",
      otherTopicPlaceholder: "Briefly enter what you need help with",
      branchLabel: "Related branch",
      branchPlaceholder: "Choose the related branch (optional)",
      messageLabel: "Message",
      messagePlaceholder: "Describe briefly what you need help with…",
      submitLabel: "Submit",
      submittingLabel: "Sending…",
      resetLabel: "Reset",
      successMessage:
        "Dam Coffee has received your message. The team will contact you soon if any follow-up is needed.",
      submitErrorMessage:
        "The form could not be sent to Google Sheets. Please try again later or verify the webhook setup.",
      submitConfigError:
        "This form is not connected to Google Sheets yet. Configure VITE_CONTACT_WEBHOOK_URL before using live submissions.",
      noticeTitle: "Note",
      noticeText:
        "This form sends directly to Google Sheets through an Apps Script web app once the webhook environment variable is configured.",
      validationName: "Please enter your full name.",
      validationPhone: "Please enter your phone number.",
      validationPhoneDigits: "Phone numbers can only contain digits.",
      validationPhoneStart: "The phone number must start with 0.",
      validationPhoneLength: "The phone number must contain 10 or 11 digits.",
      validationPhoneFormat:
        "Please enter a valid Vietnamese phone number.",
      validationEmail: "Please enter a valid email address in the format name@domain.com.",
      validationTopic: "Please choose a contact topic.",
      validationOtherTopic: "Please describe your request when you choose Other.",
      validationMessage: "Please enter your message.",
      validationSpam: "The form could not be sent yet. Please wait a few seconds and try again.",
    },
    footer: {
      text: "Dam Coffee serves takeaway drinks daily with fast prep, stable taste, and secure packaging so every cup is ready to go.",
      hoursLabel: "Opening hours",
      hoursValue: "6:00 - 17:00",
      ribbonItems: [
        "Fast prep in 2-7 minutes",
        "Open daily 6:00 - 17:00",
        "Menu with clear M/L sizes",
        "Secure cup sealing",
        "Consistent flavor every cup",
        "Built for takeaway flow",
        "Order at counter, pick up fast",
        "Peak-hour service optimized",
        "Listed on Google Maps",
        "6 branches in Ho Chi Minh City",
        "Handles multi-cup orders",
        "Great for workday routines",
        "Menu updated regularly",
        "Nearby delivery by branch",
      ],
      sections: [
        {
          title: "About Dam Coffee",
          links: [
            { label: "Brand story", route: "intro" },
            { label: "Service workflow", route: "intro", sectionId: "intro-process" },
            { label: "Customer feedback", route: "intro", sectionId: "intro-reviews" },
          ],
        },
        {
          title: "Activities & team",
          links: [
            { label: "Team activities", route: "activities" },
            { label: "Join our team", route: "careers" },
            { label: "Find your nearest store", route: "store" },
          ],
        },
        {
          title: "Menu & support",
          links: [
            { label: "View full menu", route: "menu" },
            { label: "Browse drink categories", route: "menu" },
            { label: "Send the team a message", route: "contact" },
          ],
        },
      ],
      socialTitle: "Follow us",
      socials: [
        { label: "Facebook", iconSrc: FACEBOOK_ICON_SRC, href: "https://www.facebook.com/DAMcoffee/" },
      ],
      rights: "All rights reserved.",
    },
  },
};

const GENERATED_MENU_ASSETS = [
  { m: "/images/menu/generated/ca_phe_da-m-12oz.png", l: "/images/menu/generated/ca_phe_da-l-16oz.png" },
  { m: "/images/menu/generated/ca_phe_sua-m-12oz.png", l: "/images/menu/generated/ca_phe_sua-l-16oz.png" },
  { m: "/images/menu/generated/ca_phe_sua_tuoi-m-12oz.png", l: "/images/menu/generated/ca_phe_sua_tuoi-l-16oz.png" },
  { m: "/images/menu/generated/sua_tuoi_ca_phe-m-12oz.png", l: "/images/menu/generated/sua_tuoi_ca_phe-l-16oz.png" },
  { m: "/images/menu/generated/bac_xiu-m-12oz.png", l: "/images/menu/generated/bac_xiu-l-16oz.png" },
  { m: "/images/menu/generated/ca_phe_baileys-m-12oz.png", l: "/images/menu/generated/ca_phe_baileys-l-16oz.png" },
  { m: "/images/menu/generated/ca_phe_midori-m-12oz.png", l: "/images/menu/generated/ca_phe_midori-l-16oz.png" },
  { m: "/images/menu/generated/ca_phe_tiramisu-m-12oz.png", l: "/images/menu/generated/ca_phe_tiramisu-l-16oz.png" },
  { m: "/images/menu/generated/tac_xi_muoi-m-12oz.png", l: "/images/menu/generated/tac_xi_muoi-l-16oz.png" },
  { m: "/images/menu/generated/chanh_day-m-12oz.png", l: "/images/menu/generated/chanh_day-l-16oz.png" },
  { m: "/images/menu/generated/cacao_sua_ca_phe-m-12oz.png", l: "/images/menu/generated/cacao_sua_ca_phe-l-16oz.png" },
  { single: "/images/menu/generated/sua_bap-chai.png" },
  { m: "/images/menu/generated/yakult-m-12oz.png", l: "/images/menu/generated/yakult-l-16oz.png" },
  { single: "/images/menu/generated/tra_da.png" },
  { single: "/images/menu/generated/ca_phe_goi-250g.png" },
  { single: "/images/menu/generated/ca_phe_goi-500g.png" },
  { m: "/images/menu/generated/lipton_tac-m-12oz.png", l: "/images/menu/generated/lipton_tac-l-16oz.png" },
  { m: "/images/menu/generated/lipton_sua-m-12oz.png", l: "/images/menu/generated/lipton_sua-l-16oz.png" },
  { m: "/images/menu/generated/lipton_xi_muoi-m-12oz.png", l: "/images/menu/generated/lipton_xi_muoi-l-16oz.png" },
  { m: "/images/menu/generated/lipton_mat_ong-m-12oz.png", l: "/images/menu/generated/lipton_mat_ong-l-16oz.png" },
  { m: "/images/menu/generated/lipton_midori-m-12oz.png", l: "/images/menu/generated/lipton_midori-l-16oz.png" },
  { m: "/images/menu/generated/cam_vat-m-12oz.png", l: "/images/menu/generated/cam_vat-l-16oz.png" },
  { m: "/images/menu/generated/cam_sua-m-12oz.png", l: "/images/menu/generated/cam_sua-l-16oz.png" },
  { m: "/images/menu/generated/cam_mat_ong-m-12oz.png", l: "/images/menu/generated/cam_mat_ong-l-16oz.png" },
  { m: "/images/menu/generated/cam_xi_muoi-m-12oz.png", l: "/images/menu/generated/cam_xi_muoi-l-16oz.png" },
  { m: "/images/menu/generated/cam_midori-m-12oz.png", l: "/images/menu/generated/cam_midori-l-16oz.png" },
];

const getGeneratedMenuWebPath = (path) => getAssetUrl(path.replace(/\.png$/, ".jpg"));

for (const language of SUPPORTED_LANGUAGES) {
  CONTENT[language].menu.items.forEach((item, index) => {
    const asset = GENERATED_MENU_ASSETS[index];
    const primaryImage = asset.single
      ? getGeneratedMenuWebPath(asset.single)
      : getGeneratedMenuWebPath(asset.m);

    item.image = primaryImage;
    item.images = asset.single
      ? { single: getGeneratedMenuWebPath(asset.single) }
      : {
          m: { src: getGeneratedMenuWebPath(asset.m), ounces: 12 },
          l: { src: getGeneratedMenuWebPath(asset.l), ounces: 16 },
        };
  });
}

