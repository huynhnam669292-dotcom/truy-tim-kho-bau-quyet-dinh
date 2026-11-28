/**
 * Nguồn dữ liệu bất biến được trích xuất trực tiếp 1-1 từ NCKH.sb3 (project.json).
 * Không chỉnh sửa, rút gọn, bổ sung hay suy đoán câu hỏi, đáp án, phản hồi hoặc luật chơi.
 */

export const SCRATCH_STAGE = Object.freeze({
  width: 480,
  height: 360,
});

export const VARIABLE_KEYS = Object.freeze({
  score: "Điểm số",
  challenge: "Thử thách (1-24)",
  powerKeys: "CHÌA KHOÁ NĂNG LỰC",
  currentLand: "Vùng đất hiện tại",
  treasureList: "CHÌA KHOÁ KHO BÁU",
});

export const BROADCASTS = Object.freeze({
  ALL_KEYS: "Đủ chìa khoá",
  CERTIFICATE: "CHỨNG CHỈ",
});

export const BACKDROPS = Object.freeze({
  "Đảo bắt đầu": {
    name: "Đảo bắt đầu",
    src: "assets/backdrops/dao-bat-dau.png",
    logicalWidth: 480,
    logicalHeight: 262,
  },
  "Đảo DỪNG": {
    name: "Đảo DỪNG",
    src: "assets/backdrops/dao-dung.png",
    logicalWidth: 480,
    logicalHeight: 260.5,
  },
  "Đảo tìm": {
    name: "Đảo tìm",
    src: "assets/backdrops/dao-tim.png",
    logicalWidth: 480,
    logicalHeight: 256,
  },
  "đảo kiếm": {
    name: "đảo kiếm",
    src: "assets/backdrops/dao-kiem.png",
    logicalWidth: 480,
    logicalHeight: 260,
  },
  "ĐẢo cân": {
    name: "ĐẢo cân",
    src: "assets/backdrops/dao-can.png",
    logicalWidth: 480,
    logicalHeight: 259,
  },
  "ĐẢO CHỌN": {
    name: "ĐẢO CHỌN",
    src: "assets/backdrops/dao-chon.png",
    logicalWidth: 480,
    logicalHeight: 320,
  },
  "Đảo nhìn lại": {
    name: "Đảo nhìn lại",
    src: "assets/backdrops/dao-nhin-lai.png",
    logicalWidth: 480,
    logicalHeight: 262.5,
  },
  "CHỨNG CHỈ": {
    name: "CHỨNG CHỈ",
    src: "assets/backdrops/chung-chi.jpg",
    logicalWidth: 480,
    logicalHeight: 339,
  },
});

export const HERO_COSTUMES = Object.freeze({
  Normal: {
    name: "Normal",
    src: "assets/sprites/normal.png",
    logicalWidth: 176.5,
    logicalHeight: 353.5,
  },
  Think: {
    name: "Think",
    src: "assets/sprites/think.png",
    logicalWidth: 176.5,
    logicalHeight: 353.5,
  },
  Cheer: {
    name: "Cheer",
    src: "assets/sprites/cheer.png",
    logicalWidth: 176.5,
    logicalHeight: 353.5,
  },
});

export const CHEST_COSTUMES = Object.freeze({
  closed: {
    name: "Jungle_Treasure_Discovery-thi-by-gi-bn-xo-gip-mnh-ci-kho-bu-trong-hnh-ny-ri-2-removebg-preview",
    src: "assets/sprites/chest-closed.png",
    logicalWidth: 338,
    logicalHeight: 184.5,
  },
  "Rương mở": {
    name: "Rương mở",
    src: "assets/sprites/chest-open.png",
    logicalWidth: 301.5,
    logicalHeight: 206.5,
  },
});

export const SOUNDS = Object.freeze({
  pop: "assets/sounds/pop.wav",
});

/**
 * Toàn bộ 20 trạm từ NCKH.sb3 (Trạm 1 & 5 là OK; Trạm 12 là sắp xếp; 17 trạm còn lại là trắc nghiệm A/B/C/D).
 * Mỗi mục lưu cả rawQuestion nguyên văn từ Scratch lẫn stem/options trích nguyên từng chữ.
 */
export const STATIONS = Object.freeze({
  1: {
    stationId: 1,
    islandBackdrop: "Đảo DỪNG",
    landLabel: "ĐẢO DỪNG",
    type: "OK",
    rawQuestion: "NHẬP OK HOẶC ENTER ĐỂ BẮT ĐẦU ",
    stem: "NHẬP OK HOẶC ENTER ĐỂ BẮT ĐẦU ",
    buttonLabel: "OK",
    correctAnswer: null,
  },
  2: {
    stationId: 2,
    islandBackdrop: "Đảo DỪNG",
    landLabel: "ĐẢO DỪNG",
    type: "MCQ",
    rawQuestion:
      "Trạm 2: Khi đứng trước nhiều lựa chọn trên mạng, việc nào nên làm trước tiên? [A: Xem nhiều người chọn | B: Xác định vấn đề & điều mình cần | C: Tìm lựa chọn rẻ nhất | D: Hỏi AI]",
    stem: "Trạm 2: Khi đứng trước nhiều lựa chọn trên mạng, việc nào nên làm trước tiên?",
    options: [
      { key: "A", text: "Xem nhiều người chọn" },
      { key: "B", text: "Xác định vấn đề & điều mình cần" },
      { key: "C", text: "Tìm lựa chọn rẻ nhất" },
      { key: "D", text: "Hỏi AI" },
    ],
    correctAnswer: "B",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Quyết định thật có trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "GỢI Ý: Bạn đang tìm câu trả lời khi chưa xác định rõ vấn đề. Hãy tự hỏi: 'Mình thực sự cần giải quyết điều gì?'",
      secs: 7,
      afterCostume: "Normal",
    },
  },
  3: {
    stationId: 3,
    islandBackdrop: "Đảo DỪNG",
    landLabel: "ĐẢO DỪNG",
    type: "MCQ",
    rawQuestion:
      "Trạm 3: Bạn thấy 'Flash sale tai nghe giảm 60%, chỉ còn 5 phút'. Việc đầu tiên nên làm? [A: Kiểm tra giá | B: Xác định mình có thực sự cần không | C: Xem bình luận | D: Hỏi bạn bè]",
    stem: "Trạm 3: Bạn thấy 'Flash sale tai nghe giảm 60%, chỉ còn 5 phút'. Việc đầu tiên nên làm?",
    options: [
      { key: "A", text: "Kiểm tra giá" },
      { key: "B", text: "Xác định mình có thực sự cần không" },
      { key: "C", text: "Xem bình luận" },
      { key: "D", text: "Hỏi bạn bè" },
    ],
    correctAnswer: "B",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 4,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "GỢI Ý: Giá hay bình luận đều xem sau. Trước hết hãy DỪNG lại và xác định nhu cầu của chính mình!",
      secs: 4,
      afterCostume: "Normal",
    },
  },
  4: {
    stationId: 4,
    islandBackdrop: "Đảo DỪNG",
    landLabel: "ĐẢO DỪNG",
    type: "MCQ",
    rawQuestion:
      "Trạm 4: 'Trước khi quyết định, tôi DỪNG để xác định ______ và ______ của mình.' [A: xu hướng - lượt thích | B: vấn đề - mục tiêu | C: giá - quảng cáo | D: AI - KOL]",
    stem: "Trạm 4: 'Trước khi quyết định, tôi DỪNG để xác định ______ và ______ của mình.'",
    options: [
      { key: "A", text: "xu hướng - lượt thích" },
      { key: "B", text: "vấn đề - mục tiêu" },
      { key: "C", text: "giá - quảng cáo" },
      { key: "D", text: "AI - KOL" },
    ],
    correctAnswer: "B",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 2,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "GỢI Ý: DỪNG không phải để xem người khác muốn gì, mà để xác định VẤN ĐỀ và MỤC TIÊU của chính mình!",
      secs: 2,
      afterCostume: "Normal",
    },
  },
  5: {
    stationId: 5,
    islandBackdrop: "Đảo tìm",
    landLabel: "ĐẢO TÌM",
    type: "OK",
    rawQuestion: "Nhập OK để nhận Kính truy tìm thông tin:",
    stem: "Nhập OK để nhận Kính truy tìm thông tin:",
    buttonLabel: "OK",
    correctAnswer: null,
  },
  6: {
    stationId: 6,
    islandBackdrop: "Đảo tìm",
    landLabel: "ĐẢO TÌM",
    type: "MCQ",
    rawQuestion:
      "Trạm 6: Khi chuẩn bị đưa ra quyết định nhưng thông tin chưa đủ, cách nào thể hiện sự chủ động? [A: Chọn theo thông tin đang có | B: Chờ người khác quyết định | C: Xác định thông tin thiếu và tìm thêm | D: Hỏi AI chọn giúp]",
    stem: "Trạm 6: Khi chuẩn bị đưa ra quyết định nhưng thông tin chưa đủ, cách nào thể hiện sự chủ động?",
    options: [
      { key: "A", text: "Chọn theo thông tin đang có" },
      { key: "B", text: "Chờ người khác quyết định" },
      { key: "C", text: "Xác định thông tin thiếu và tìm thêm" },
      { key: "D", text: "Hỏi AI chọn giúp" },
    ],
    correctAnswer: "C",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 4,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "GỢI Ý: Đừng quyết định với bản đồ rách! Hãy chủ động xác định mảnh thông tin còn thiếu trước.",
      secs: 8,
      afterCostume: "Normal",
    },
  },
  7: {
    stationId: 7,
    islandBackdrop: "Đảo tìm",
    landLabel: "ĐẢO TÌM",
    type: "MCQ",
    rawQuestion:
      "Trạm 7: AI giới thiệu app học tập 'rất phù hợp' nhưng không nói rõ phí sau dùng thử. Bạn làm gì? [A: Cài ngay | B: Hỏi AI có tốt không | C: Tìm thêm giá, điều kiện sử dụng & nguồn liên quan | D: Xem số lượt tải]",
    stem: "Trạm 7: AI giới thiệu app học tập 'rất phù hợp' nhưng không nói rõ phí sau dùng thử. Bạn làm gì?",
    options: [
      { key: "A", text: "Cài ngay" },
      { key: "B", text: "Hỏi AI có tốt không" },
      { key: "C", text: "Tìm thêm giá, điều kiện sử dụng & nguồn liên quan" },
      { key: "D", text: "Xem số lượt tải" },
    ],
    correctAnswer: "C",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 4,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "GỢI Ý: Thông tin chưa đủ để quyết định. TÌM là tìm đúng điều mình còn thiếu!",
      secs: 8,
      afterCostume: "Normal",
    },
  },
  8: {
    stationId: 8,
    islandBackdrop: "Đảo tìm",
    landLabel: "ĐẢO TÌM",
    type: "MCQ",
    rawQuestion:
      "Trạm 8: Chọn công thức đúng của TÌM: [A: Tìm thật nhiều -> chọn nhanh | B: Thiếu gì? -> tìm ở đâu? -> chọn thông tin liên quan | C: Google -> TikTok -> AI | D: Theo số đông]",
    stem: "Trạm 8: Chọn công thức đúng của TÌM:",
    options: [
      { key: "A", text: "Tìm thật nhiều -> chọn nhanh" },
      { key: "B", text: "Thiếu gì? -> tìm ở đâu? -> chọn thông tin liên quan" },
      { key: "C", text: "Google -> TikTok -> AI" },
      { key: "D", text: "Theo số đông" },
    ],
    correctAnswer: "B",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 4,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "GỢI Ý: Đừng chỉ chú ý số lượng hay công cụ. Bí quyết là: xác định mình thiếu gì rồi mới tìm!",
      secs: 5,
      afterCostume: "Normal",
    },
  },
  9: {
    stationId: 9,
    islandBackdrop: "đảo kiếm",
    landLabel: "ĐẢO KIỂM",
    type: "MCQ",
    rawQuestion:
      "Trạm 9 : Điều nào không đủ để chứng minh một thông tin đáng tin?  A. Nguồn rõ ràng.  B. Có bằng chứng.  C. Có rất nhiều lượt thích/chia sẻ. D. Có thể đối chiếu với nguồn khác.",
    stem: "Trạm 9 : Điều nào không đủ để chứng minh một thông tin đáng tin?",
    options: [
      { key: "A", text: "Nguồn rõ ràng." },
      { key: "B", text: "Có bằng chứng." },
      { key: "C", text: "Có rất nhiều lượt thích/chia sẻ." },
      { key: "D", text: "Có thể đối chiếu với nguồn khác." },
    ],
    correctAnswer: "C",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "Gợi ý : “Nhiều người tin ≠ thông tin đúng. Hãy nhớ ba dấu hiệu: NGUỒN – BẰNG CHỨNG – ĐỐI CHIẾU.”",
      secs: 5,
      afterCostume: "Normal",
    },
  },
  10: {
    stationId: 10,
    islandBackdrop: "đảo kiếm",
    landLabel: "ĐẢO KIỂM",
    type: "MCQ",
    rawQuestion:
      "Trạm 10 : AI cho bạn một số liệu rất phù hợp với bài thuyết trình nhưng không dẫn nguồn. Bạn làm gì?  A. Dùng vì AI tổng hợp nhiều nguồn.  B. Ghi nguồn là AI. C. Tìm nguồn gốc và bằng chứng xác nhận.  D. Không dùng bất cứ thông tin nào từ AI.",
    stem: "Trạm 10 : AI cho bạn một số liệu rất phù hợp với bài thuyết trình nhưng không dẫn nguồn. Bạn làm gì?",
    options: [
      { key: "A", text: "Dùng vì AI tổng hợp nhiều nguồn." },
      { key: "B", text: "Ghi nguồn là AI." },
      { key: "C", text: "Tìm nguồn gốc và bằng chứng xác nhận." },
      { key: "D", text: "Không dùng bất cứ thông tin nào từ AI." },
    ],
    correctAnswer: "C",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "Gợi ý :“Không cần tin hoàn toàn hoặc bác bỏ hoàn toàn AI. Điều quan trọng là kiểm chứng thông tin trước khi sử dụng.” ",
      secs: 5,
      afterCostume: "Normal",
    },
  },
  11: {
    stationId: 11,
    islandBackdrop: "đảo kiếm",
    landLabel: "ĐẢO KIỂM",
    type: "MCQ",
    rawQuestion:
      "Trạm 11 : Điền 3 từ khóa vào “Ổ khóa kiểm chứng”: NGUỒN – ______ – ______.  A. lượt thích – bình luận;  B. bằng chứng – đối chiếu;  C. KOL – AI;  D. tìm kiếm – chia sẻ.",
    stem: "Trạm 11 : Điền 3 từ khóa vào “Ổ khóa kiểm chứng”: NGUỒN – ______ – ______.",
    options: [
      { key: "A", text: "lượt thích – bình luận;" },
      { key: "B", text: "bằng chứng – đối chiếu;" },
      { key: "C", text: "KOL – AI;" },
      { key: "D", text: "tìm kiếm – chia sẻ." },
    ],
    correctAnswer: "B",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 5,
      afterCostume: null,
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "Gợi ý : “Ổ khóa chưa mở. Một thông tin quan trọng cần được xem xét qua nguồn, bằng chứng và đối chiếu.”",
      secs: 5,
      afterCostume: "Normal",
    },
  },
  12: {
    stationId: 12,
    islandBackdrop: "ĐẢo cân",
    landLabel: "ĐẢO CÂN",
    type: "ORDER",
    rawQuestion:
      "Trạm 12 : Sắp xếp đúng: (1) So sánh; (2) Xác định phương án; (3) Cân lợi ích/rủi ro; (4) Xác định tiêu chí.",
    stem: "Trạm 12 : Sắp xếp đúng: (1) So sánh; (2) Xác định phương án; (3) Cân lợi ích/rủi ro; (4) Xác định tiêu chí.",
    items: [
      { id: "1", label: "(1) So sánh" },
      { id: "2", label: "(2) Xác định phương án" },
      { id: "3", label: "(3) Cân lợi ích/rủi ro" },
      { id: "4", label: "(4) Xác định tiêu chí" },
    ],
    correctAnswer: "2 4 1 3",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: true,
    },
    onWrong: {
      costume: "Think",
      say: "Gợi ý : “Bạn đang cân khi chưa biết mình cân theo tiêu chí nào. Hãy xác định phương án và tiêu chí trước khi so sánh.”",
      secs: 7,
      afterCostume: "Normal",
    },
  },
  13: {
    stationId: 13,
    islandBackdrop: "ĐẢo cân",
    landLabel: "ĐẢO CÂN",
    type: "MCQ",
    rawQuestion:
      "Trạm 13 :Nhóm bạn định dùng hình ảnh của một bạn trong lớp để làm video đăng mạng vì thấy rất vui, nhưng chưa hỏi ý kiến bạn đó. Trước khi quyết định đăng, nhóm nên làm gì? A. Đăng vì hình ảnh không xấu. B. Cân nhắc mục đích, quyền riêng tư và ảnh hưởng đến bạn trong ảnh. C. Đăng nếu đa số nhóm đồng ý. D. Hỏi AI có nên đăng không. ",
    stem: "Trạm 13 :Nhóm bạn định dùng hình ảnh của một bạn trong lớp để làm video đăng mạng vì thấy rất vui, nhưng chưa hỏi ý kiến bạn đó. Trước khi quyết định đăng, nhóm nên làm gì?",
    options: [
      { key: "A", text: "Đăng vì hình ảnh không xấu." },
      { key: "B", text: "Cân nhắc mục đích, quyền riêng tư và ảnh hưởng đến bạn trong ảnh." },
      { key: "C", text: "Đăng nếu đa số nhóm đồng ý." },
      { key: "D", text: "Hỏi AI có nên đăng không." },
    ],
    correctAnswer: "B",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 2,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "“Một lựa chọn không chỉ cần có lợi hoặc thú vị mà còn cần xem xét an toàn, hậu quả và ảnh hưởng đến người khác.” ",
      secs: 5,
      afterCostume: "Normal",
    },
  },
  14: {
    stationId: 14,
    islandBackdrop: "ĐẢo cân",
    landLabel: "ĐẢO CÂN",
    type: "MCQ",
    rawQuestion:
      "Trạm 14: Một ứng dụng học AI rất hữu ích nhưng yêu cầu cung cấp nhiều dữ liệu cá nhân. Trước khi sử dụng, bạn cần cân nhắc điều gì? A. Giá và lượt tải. B. Lợi ích học tập và rủi ro về dữ liệu cá nhân. C. Quảng cáo và bình luận. D. Số người đang sử dụng. ",
    stem: "Trạm 14: Một ứng dụng học AI rất hữu ích nhưng yêu cầu cung cấp nhiều dữ liệu cá nhân. Trước khi sử dụng, bạn cần cân nhắc điều gì?",
    options: [
      { key: "A", text: "Giá và lượt tải." },
      { key: "B", text: "Lợi ích học tập và rủi ro về dữ liệu cá nhân." },
      { key: "C", text: "Quảng cáo và bình luận." },
      { key: "D", text: "Số người đang sử dụng." },
    ],
    // Giữ nguyên đáp án C đúng theo điều kiện kiểm tra (answer == 'C') trong NCKH.sb3
    correctAnswer: "C",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 2,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "Gợi ý : “Một lựa chọn hấp dẫn vẫn có thể có rủi ro. Hãy đặt lợi ích và rủi ro lên cùng một cán cân.”",
      secs: 7,
      afterCostume: null,
    },
  },
  15: {
    stationId: 15,
    islandBackdrop: "ĐẢO CHỌN",
    landLabel: "ĐẢO CHỌN",
    type: "MCQ",
    rawQuestion:
      "Quyết định nào thể hiện trách nhiệm hơn? A. Chọn vì KOL giới thiệu. B. Chọn vì nhiều bạn chọn. C. Chọn sau khi kiểm tra thông tin, cân nhắc lợi ích, rủi ro và ảnh hưởng có thể xảy ra. D. Chọn phương án đầu tiên AI gợi ý. ",
    stem: "Quyết định nào thể hiện trách nhiệm hơn?",
    options: [
      { key: "A", text: "Chọn vì KOL giới thiệu." },
      { key: "B", text: "Chọn vì nhiều bạn chọn." },
      { key: "C", text: "Chọn sau khi kiểm tra thông tin, cân nhắc lợi ích, rủi ro và ảnh hưởng có thể xảy ra." },
      { key: "D", text: "Chọn phương án đầu tiên AI gợi ý." },
    ],
    correctAnswer: "c",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "Gợi ý : “Tự chủ không có nghĩa là bỏ qua người khác; điều quan trọng là quyết định cuối cùng có căn cứ của chính bạn.” ",
      secs: 4,
      afterCostume: "Normal",
    },
  },
  16: {
    stationId: 16,
    islandBackdrop: "ĐẢO CHỌN",
    landLabel: "ĐẢO CHỌN",
    type: "MCQ",
    rawQuestion:
      "Trạm 16: Bạn nhận được một thông tin “khẩn” trong nhóm lớp nhưng chưa biết có chính xác không. Một số bạn đề nghị chia sẻ ngay để cảnh báo mọi người. Bạn nên làm gì? A. Chia sẻ ngay vì mục đích tốt. B. Không bao giờ chia sẻ. C. Kiểm chứng thông tin và cân nhắc hậu quả trước khi quyết định chia sẻ. D. Chia sẻ nếu nhiều bạn khác đã chia sẻ. ",
    stem: "Trạm 16: Bạn nhận được một thông tin “khẩn” trong nhóm lớp nhưng chưa biết có chính xác không. Một số bạn đề nghị chia sẻ ngay để cảnh báo mọi người. Bạn nên làm gì?",
    options: [
      { key: "A", text: "Chia sẻ ngay vì mục đích tốt." },
      { key: "B", text: "Không bao giờ chia sẻ." },
      { key: "C", text: "Kiểm chứng thông tin và cân nhắc hậu quả trước khi quyết định chia sẻ." },
      { key: "D", text: "Chia sẻ nếu nhiều bạn khác đã chia sẻ." },
    ],
    correctAnswer: "c",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "“Ý định tốt chưa đủ. Quyết định có trách nhiệm còn cần căn cứ và xem xét hậu quả đối với người khác.”",
      secs: 10,
      afterCostume: null,
    },
  },
  17: {
    stationId: 17,
    islandBackdrop: "ĐẢO CHỌN",
    landLabel: "ĐẢO CHỌN",
    type: "MCQ",
    rawQuestion:
      "Trạm 17: Bạn bè hỏi: “Tại sao cậu chọn cách này?”. Câu trả lời nào thể hiện một quyết định có trách nhiệm? A. Vì tớ thích. B. Vì nhiều người làm vậy. C. Vì tớ đã kiểm tra thông tin, cân nhắc lợi ích, rủi ro và hậu quả trước khi chọn. D. Vì AI khuyên vậy. ",
    stem: "Trạm 17: Bạn bè hỏi: “Tại sao cậu chọn cách này?”. Câu trả lời nào thể hiện một quyết định có trách nhiệm?",
    options: [
      { key: "A", text: "Vì tớ thích." },
      { key: "B", text: "Vì nhiều người làm vậy." },
      { key: "C", text: "Vì tớ đã kiểm tra thông tin, cân nhắc lợi ích, rủi ro và hậu quả trước khi chọn." },
      { key: "D", text: "Vì AI khuyên vậy." },
    ],
    correctAnswer: "c",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "“Một quyết định có căn cứ phải giải thích được vì sao mình chọn, thay vì chỉ dựa vào cảm giác hoặc người khác.”",
      secs: 6,
      afterCostume: null,
    },
  },
  18: {
    stationId: 18,
    islandBackdrop: "Đảo nhìn lại",
    landLabel: "ĐẢO NHÌN LẠI",
    type: "MCQ",
    rawQuestion:
      "Trạm 18: Sau một quyết định, việc nào giúp bạn nhìn lại một cách có trách nhiệm? A. Quên đi. B. Xem kết quả, hậu quả và nguyên nhân để rút kinh nghiệm. C. Chỉ xem mình đúng hay sai. D. Đổ lỗi cho hoàn cảnh. ",
    stem: "Trạm 18: Sau một quyết định, việc nào giúp bạn nhìn lại một cách có trách nhiệm?",
    options: [
      { key: "A", text: "Quên đi." },
      { key: "B", text: "Xem kết quả, hậu quả và nguyên nhân để rút kinh nghiệm." },
      { key: "C", text: "Chỉ xem mình đúng hay sai." },
      { key: "D", text: "Đổ lỗi cho hoàn cảnh." },
    ],
    correctAnswer: "b",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "“Nhìn lại không chỉ để biết đúng hay sai, mà để hiểu vì sao có kết quả đó.”",
      secs: 4,
      afterCostume: "Normal",
    },
  },
  19: {
    stationId: 19,
    islandBackdrop: "Đảo nhìn lại",
    landLabel: "ĐẢO NHÌN LẠI",
    type: "MCQ",
    rawQuestion:
      "Trạm 19: Sau 3 tuần dùng ứng dụng học từ vựng, kết quả chưa cải thiện. Bạn nên làm gì trước? A. Đổi ứng dụng ngay. B. Xem kết quả so với mục tiêu và tìm nguyên nhân. C. Học gấp đôi thời gian. D. Bỏ mục tiêu.",
    stem: "Trạm 19: Sau 3 tuần dùng ứng dụng học từ vựng, kết quả chưa cải thiện. Bạn nên làm gì trước?",
    options: [
      { key: "A", text: "Đổi ứng dụng ngay." },
      { key: "B", text: "Xem kết quả so với mục tiêu và tìm nguyên nhân." },
      { key: "C", text: "Học gấp đôi thời gian." },
      { key: "D", text: "Bỏ mục tiêu." },
    ],
    correctAnswer: "b",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "“Đừng vội đổi hoặc cố gắng nhiều hơn khi chưa biết nguyên nhân. Hãy nhìn lại bằng chứng trước khi điều chỉnh.”",
      secs: 4,
      afterCostume: "Normal",
    },
  },
  20: {
    stationId: 20,
    islandBackdrop: "Đảo nhìn lại",
    landLabel: "ĐẢO NHÌN LẠI",
    type: "MCQ",
    rawQuestion:
      "Trạm 20 : Trước đây bạn từ chối một khóa học vì giá cao. Nay trường hỗ trợ 70% học phí và có thêm bằng chứng cho thấy khóa học phù hợp mục tiêu. Bạn làm gì? A. Giữ quyết định cũ để chứng tỏ mình kiên định. B. Đăng kí ngay vì được giảm giá. C. Xem xét lại quyết định dựa trên mục tiêu, thông tin và điều kiện mới. D. Làm theo số đông.",
    stem: "Trạm 20 : Trước đây bạn từ chối một khóa học vì giá cao. Nay trường hỗ trợ 70% học phí và có thêm bằng chứng cho thấy khóa học phù hợp mục tiêu. Bạn làm gì?",
    options: [
      { key: "A", text: "Giữ quyết định cũ để chứng tỏ mình kiên định." },
      { key: "B", text: "Đăng kí ngay vì được giảm giá." },
      { key: "C", text: "Xem xét lại quyết định dựa trên mục tiêu, thông tin và điều kiện mới." },
      { key: "D", text: "Làm theo số đông." },
    ],
    correctAnswer: "c",
    onCorrect: {
      points: 10,
      costume: "Cheer",
      say: "Chính xác ! Quyết định thật trách nhiệm",
      secs: 3,
      afterCostume: "Normal",
      scoreBeforeSay: false,
    },
    onWrong: {
      costume: "Think",
      say: "A: “Kiên định không đồng nghĩa với giữ nguyên quyết định khi căn cứ đã thay đổi.” B/D: “Thông tin mới cần được cân nhắc, không phải tự động làm theo.”",
      secs: 8,
      afterCostume: null,
    },
  },
});

/**
 * Kịch bản Script 1 của Sprite Normal (bắt đầu khi nhấn Cờ xanh).
 * Dừng ở bước chuyển backdrop sang 'đảo kiếm' — lúc đó EventBus kích hoạt SCRIPT_DAO_KIEM.
 */
export const SCRIPT_GREEN_FLAG = Object.freeze([
  { type: "SHOW_HUD", visible: true },
  { type: "HERO_VISIBLE", visible: true },
  { type: "CHEST_VISIBLE", visible: false },

  { type: "SWITCH_BACKDROP", backdrop: "Đảo bắt đầu" },
  { type: "HERO_TRANSFORM", x: -117, y: -5, size: 40 },
  { type: "SET_VAR", key: VARIABLE_KEYS.score, value: 0 },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 1 },
  { type: "SET_VAR", key: VARIABLE_KEYS.powerKeys, value: 0 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO BẮT ĐẦU " },
  { type: "CLEAR_LIST" },
  { type: "HERO_COSTUME", costume: "Normal" },
  { type: "SAY", speaker: "hero", text: "Xin chào , mình là thợ săn kho báu RA QUYẾT ĐỊNH CÓ TRÁCH NHIỆM ", secs: 8 },
  { type: "SAY", speaker: "hero", text: "Các bạn hãy giúp mình vượt qua các thử thách", secs: 3 },
  { type: "SAY", speaker: "hero", text: "Để chúng ta cùng nhau tìm ra kho báu RA QUYẾT ĐỊNH CÓ TRÁCH NHIỆM nhé", secs: 7 },

  // ĐẢO DỪNG
  { type: "SWITCH_BACKDROP", backdrop: "Đảo DỪNG" },
  { type: "HERO_TRANSFORM", x: -109, y: -11, size: 40 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 1 },
  { type: "HERO_COSTUME", costume: "Think" },
  {
    type: "SAY",
    speaker: "hero",
    text: "Bí kíp DỪNG : Trước một quyết định, hãy tự hỏi: Tôi đang cần quyết định điều gì? Vấn đề thực sự là gì? Điều gì đang ảnh hưởng đến tôi? Tôi muốn đạt điều gì?",
    secs: 10,
  },
  { type: "ASK_STATION", stationId: 1 },
  { type: "ADD_ITEM", item: "Chìa khoá DỪNG ", rewardId: "key_dung" },
  { type: "CHANGE_VAR", key: VARIABLE_KEYS.powerKeys, delta: 1 },
  { type: "HERO_COSTUME", costume: "Cheer" },
  { type: "SAY", speaker: "hero", text: "Chúng ta đã nhận được bảo vật : Chìa khóa DỪNG", secs: 5 },
  { type: "HERO_COSTUME", costume: "Normal" },

  { type: "SWITCH_BACKDROP", backdrop: "Đảo DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 2 },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 2 },

  { type: "SWITCH_BACKDROP", backdrop: "Đảo DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 3 },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 3 },

  { type: "SWITCH_BACKDROP", backdrop: "Đảo DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO DỪNG" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 4 },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 4 },

  // ĐẢO TÌM
  { type: "SWITCH_BACKDROP", backdrop: "Đảo tìm" },
  { type: "HERO_TRANSFORM", x: -147, y: -53, size: 40 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO TÌM" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 5 },
  { type: "SET_VAR", key: VARIABLE_KEYS.powerKeys, value: 1 },
  {
    type: "SAY",
    speaker: "hero",
    text: "Bí kíp TÌM: Đừng chỉ hỏi 'Tôi đã biết gì?'. Hãy hỏi: Tôi còn thiếu thông tin gì? Cần tìm ở đâu? Thông tin nào thực sự liên quan?",
    secs: 8,
  },
  { type: "ASK_STATION", stationId: 5 },
  { type: "ADD_ITEM", item: "Kính lúp tìm thông tin", rewardId: "item_kinh_lup" },
  { type: "HERO_COSTUME", costume: "Cheer" },
  {
    type: "SAY",
    speaker: "hero",
    text: "Chúng ta đã nhận được bảo vật kính lúp . Cùng nhau khám phá tiếp để tìm ra chìa khoá THÔNG TIN nào",
    secs: 4.5,
  },
  { type: "HERO_COSTUME", costume: "Normal" },

  { type: "SWITCH_BACKDROP", backdrop: "Đảo tìm" },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO TÌM" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 6 },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 6 },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 7 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO TÌM" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 7 },

  { type: "SWITCH_BACKDROP", backdrop: "Đảo tìm" },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO TÌM" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 8 },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 8 },

  { type: "HERO_COSTUME", costume: "Cheer" },
  { type: "SAY", speaker: "hero", text: "Chúc mừng ! Bạn nhận được thêm chiếc chìa khoá TÌM", secs: 3 },
  { type: "ADD_ITEM", item: "CHÌA KHOÁ TÌM", rewardId: "key_tim" },
  { type: "CHANGE_VAR", key: VARIABLE_KEYS.powerKeys, delta: 1 },
  { type: "SWITCH_BACKDROP", backdrop: "đảo kiếm" },
]);

/**
 * Kịch bản Script 2 của Sprite Normal (kích hoạt khi backdrop chuyển thành 'đảo kiếm').
 */
export const SCRIPT_DAO_KIEM = Object.freeze([
  { type: "HERO_TRANSFORM", x: -132, y: 31, size: 20 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO KIỂM" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 9 },
  { type: "HERO_COSTUME", costume: "Normal" },
  {
    type: "SAY",
    speaker: "hero",
    text: "Bí kíp KIỂM: Thông tin phổ biến chưa chắc đáng tin. Hãy kiểm tra NGUỒN – BẰNG CHỨNG – ĐỐI CHIẾU trước khi dùng thông tin quan trọng để quyết định.",
    secs: 5,
  },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 9 },

  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO KIỂM" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 10 },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 10 },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 11 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO KIỂM" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 11 },

  { type: "HERO_COSTUME", costume: "Cheer" },
  { type: "SAY", speaker: "hero", text: "Chúc mừng ! Bạn đã nhận được chìa khoá KIỂM", secs: 2 },
  { type: "ADD_ITEM", item: "CHÌA KHOÁ KIỂM ", rewardId: "key_kiem" },
  { type: "SET_VAR", key: VARIABLE_KEYS.powerKeys, value: 3 },
  { type: "HERO_COSTUME", costume: "Normal" },

  // ĐẢO CÂN
  { type: "SWITCH_BACKDROP", backdrop: "ĐẢo cân" },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 12 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO CÂN" },
  { type: "HERO_COSTUME", costume: "Normal" },
  { type: "HERO_TRANSFORM", x: -15, y: -60, size: 40 },
  {
    type: "SAY",
    speaker: "hero",
    text: "Bí kíp CÂN: Đừng vội chọn phương án đầu tiên. Hãy xác định các phương án → đặt tiêu chí → so sánh → cân nhắc lợi ích, rủi ro, an toàn, hậu quả và ảnh hưởng đến người khác.",
    secs: 7,
  },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 12 },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 13 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO CÂN" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 13 },
  { type: "HERO_COSTUME", costume: "Normal" },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 14 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO CÂN" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 14 },

  { type: "HERO_COSTUME", costume: "Cheer" },
  { type: "SAY", speaker: "hero", text: "Chúng ta đã nhận thêm chìa khoá CÂN", secs: 4 },
  { type: "ADD_ITEM", item: "CHÌA KHOÁ CÂN ", rewardId: "key_can" },
  { type: "CHANGE_VAR", key: VARIABLE_KEYS.powerKeys, delta: 1 },

  // ĐẢO CHỌN
  { type: "SWITCH_BACKDROP", backdrop: "ĐẢO CHỌN" },
  { type: "HERO_COSTUME", costume: "Normal" },
  { type: "HERO_TRANSFORM", x: -106, y: -82, size: 40 },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 15 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO CHỌN" },
  { type: "HERO_COSTUME", costume: "Normal" },
  {
    type: "SAY",
    speaker: "hero",
    text: "Bí kíp CHỌN: Một quyết định có trách nhiệm cần có căn cứ, phù hợp, an toàn và xem xét hậu quả của lựa chọn. Bạn cần giải thích được vì sao mình chọn và chịu trách nhiệm với lựa chọn đó.",
    secs: 6,
  },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 15 },
  { type: "HERO_COSTUME", costume: "Normal" },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 16 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO CHỌN" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 16 },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 17 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO CHỌN" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 17 },

  { type: "HERO_COSTUME", costume: "Cheer" },
  { type: "SAY", speaker: "hero", text: "Bạn đã nhận thêm chiếc chìa khoá CHỌN", secs: 2 },
  { type: "ADD_ITEM", item: "CHÌA KHOÁ CHỌN", rewardId: "key_chon" },
  { type: "CHANGE_VAR", key: VARIABLE_KEYS.powerKeys, delta: 1 },

  // ĐẢO NHÌN LẠI
  { type: "SWITCH_BACKDROP", backdrop: "Đảo nhìn lại" },
  { type: "HERO_TRANSFORM", x: -117, y: -49, size: 40 },
  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 18 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO NHÌN LẠI" },
  { type: "HERO_COSTUME", costume: "Normal" },
  {
    type: "SAY",
    speaker: "hero",
    text: "Bí kíp NHÌN LẠI: Sau khi quyết định, hãy xem kết quả thế nào – có đạt mục tiêu không – có hậu quả hoặc ảnh hưởng nào phát sinh – mình cần chịu trách nhiệm và điều chỉnh điều gì? ",
    secs: 8,
  },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 18 },
  { type: "HERO_COSTUME", costume: "Normal" },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 19 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO NHÌN LẠI" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 19 },
  { type: "HERO_COSTUME", costume: "Normal" },

  { type: "SET_VAR", key: VARIABLE_KEYS.challenge, value: 20 },
  { type: "SET_VAR", key: VARIABLE_KEYS.currentLand, value: "ĐẢO NHÌN LẠI" },
  { type: "HERO_COSTUME", costume: "Think" },
  { type: "ASK_STATION", stationId: 20 },

  { type: "HERO_COSTUME", costume: "Cheer" },
  { type: "SAY", speaker: "hero", text: "Bạn đã thu thập đủ các chìa khoá rồi", secs: 4 },
  { type: "ADD_ITEM", item: "CHÌA KHOÁ NHÌN LẠI", rewardId: "key_nhin_lai" },
  { type: "CHANGE_VAR", key: VARIABLE_KEYS.powerKeys, delta: 1 },
  { type: "HERO_VISIBLE", visible: false },
  { type: "BROADCAST", event: BROADCASTS.ALL_KEYS },
]);

/**
 * Kịch bản Sprite Rương kho báu khi nhận broadcast 'Đủ chìa khoá'.
 */
export const SCRIPT_CHEST = Object.freeze([
  { type: "CHEST_VISIBLE", visible: true },
  { type: "CHEST_TRANSFORM", x: -64, y: -43, size: 60 },
  { type: "CHEST_COSTUME", costume: "Rương mở" },
  {
    type: "SAY",
    speaker: "chest",
    text: "KHO BÁU QUYẾT ĐỊNH CÓ TRÁCH NHIỆM ĐÃ ĐƯỢC MỞ ! CHÚC MỪNG",
    secs: 10,
  },
  { type: "SWITCH_BACKDROP", backdrop: "CHỨNG CHỈ" },
  { type: "BROADCAST", event: BROADCASTS.CERTIFICATE },
]);
